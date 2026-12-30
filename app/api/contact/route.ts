import { NextResponse } from "next/server";
import {
  CONTACT,
  CONTACT_METHOD_OPTIONS,
  INDUSTRY_OPTIONS,
  INQUIRY_LIMITS,
  PROJECT_DETAILS_MIN,
} from "@/lib/contact";
import {
  approachLabel,
  findPlan,
  isValidCustomGrowth,
  type CustomGrowthSelection,
  type MarketingPlan,
} from "@/lib/marketing-plans";

export const runtime = "nodejs";

const RESEND_ENDPOINT = "https://api.resend.com/emails";
const RATE_LIMIT_MAX = 5;
const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;
const MAX_BODY_BYTES = 32_000;
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

const FIELD_ORDER = [
  "fullName",
  "email",
  "phone",
  "brandName",
  "websiteProfile",
  "industry",
  "preferredContact",
  "projectDetails",
  "selection",
] as const;

/**
 * Optional website or Instagram profile. Accepts an http(s) link, a bare
 * domain with a path, or an Instagram @handle.
 */
const PROFILE_URL_RE = /^(https?:\/\/)?([a-z0-9-]+\.)+[a-z]{2,}([/?#]\S*)?$/i;
const INSTAGRAM_HANDLE_RE = /^@[a-z0-9._]{1,30}$/i;

type ValidatedSelection =
  | { type: "plan"; plan: MarketingPlan }
  | { type: "custom"; selection: CustomGrowthSelection }
  | null;

/**
 * Validate a client selection and derive canonical plan details from
 * lib/marketing-plans. Client-supplied names and prices are ignored.
 */
function parseSelection(raw: unknown): {
  selection: ValidatedSelection;
  invalid: boolean;
} {
  if (raw === undefined || raw === null) {
    return { selection: null, invalid: false };
  }
  if (typeof raw !== "object" || Array.isArray(raw)) {
    return { selection: null, invalid: true };
  }
  const data = raw as Record<string, unknown>;
  if (data.type === "plan") {
    const plan = findPlan(data.category, data.id);
    return plan
      ? { selection: { type: "plan", plan }, invalid: false }
      : { selection: null, invalid: true };
  }
  if (data.type === "custom") {
    const custom = data.selection;
    return isValidCustomGrowth(custom)
      ? { selection: { type: "custom", selection: custom }, invalid: false }
      : { selection: null, invalid: true };
  }
  return { selection: null, invalid: true };
}

type ValidField = (typeof FIELD_ORDER)[number];

type RateStore = Map<string, number[]>;
const globalRate = globalThis as typeof globalThis & {
  __skilldiaContactRate?: RateStore;
};
const rateStore: RateStore =
  globalRate.__skilldiaContactRate ??
  (globalRate.__skilldiaContactRate = new Map());

function json(
  data: Record<string, unknown>,
  init?: { status?: number; headers?: Record<string, string> },
) {
  return NextResponse.json(data, init);
}

function stripControls(value: string, multiline: boolean): string {
  let result = "";
  for (const char of value) {
    const code = char.charCodeAt(0);
    if (code === 127) continue;
    if (code < 32) {
      const allowed =
        multiline && (code === 9 || code === 10 || code === 13);
      if (!allowed) continue;
    }
    result += char;
  }
  return result;
}

/** Remove control characters and trim. Single-line by default. */
function cleanText(value: unknown, multiline = false): string {
  if (typeof value !== "string") return "";
  return stripControls(value, multiline).trim();
}

function getClientIp(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) {
    const first = forwarded.split(",")[0]?.trim();
    if (first) return first;
  }
  return request.headers.get("x-real-ip")?.trim() || "unknown";
}

function checkRateLimit(ip: string): {
  allowed: boolean;
  retryAfterSeconds?: number;
} {
  const now = Date.now();
  const recent = (rateStore.get(ip) ?? []).filter(
    (time) => now - time < RATE_LIMIT_WINDOW_MS,
  );
  if (recent.length >= RATE_LIMIT_MAX) {
    rateStore.set(ip, recent);
    const oldest = recent[0] ?? now;
    return {
      allowed: false,
      retryAfterSeconds: Math.max(
        1,
        Math.ceil((oldest + RATE_LIMIT_WINDOW_MS - now) / 1000),
      ),
    };
  }
  recent.push(now);
  rateStore.set(ip, recent);

  // Keep memory bounded if many addresses hit the endpoint.
  if (rateStore.size > 2000) {
    for (const [key, times] of rateStore) {
      const active = times.filter((time) => now - time < RATE_LIMIT_WINDOW_MS);
      if (active.length === 0) rateStore.delete(key);
      else rateStore.set(key, active);
    }
  }

  return { allowed: true };
}

export async function POST(request: Request) {
  const limit = checkRateLimit(getClientIp(request));
  if (!limit.allowed) {
    return json(
      {
        ok: false,
        code: "RATE_LIMITED",
        message:
          "Too many inquiries have been sent from this connection. Please wait a few minutes and try again.",
      },
      {
        status: 429,
        headers: { "Retry-After": String(limit.retryAfterSeconds ?? 60) },
      },
    );
  }

  const contentType = request.headers.get("content-type") ?? "";
  if (!contentType.toLowerCase().includes("application/json")) {
    return json(
      { ok: false, code: "INVALID_REQUEST", message: "Invalid request." },
      { status: 415 },
    );
  }

  const contentLength = Number(request.headers.get("content-length") ?? "0");
  if (Number.isFinite(contentLength) && contentLength > MAX_BODY_BYTES) {
    return json(
      { ok: false, code: "INVALID_REQUEST", message: "Invalid request." },
      { status: 413 },
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return json(
      { ok: false, code: "INVALID_REQUEST", message: "Invalid request." },
      { status: 400 },
    );
  }

  if (typeof body !== "object" || body === null || Array.isArray(body)) {
    return json(
      { ok: false, code: "INVALID_REQUEST", message: "Invalid request." },
      { status: 400 },
    );
  }

  const data = body as Record<string, unknown>;

  // Spam protection: hidden honeypot field must stay empty.
  if (cleanText(data.hpWebsite).length > 0) {
    return json(
      { ok: false, code: "REJECTED", message: "Submission rejected." },
      { status: 400 },
    );
  }

  const errors: Partial<Record<ValidField, string>> = {};

  const fullName = cleanText(data.fullName);
  if (!fullName) {
    errors.fullName = "Please enter your full name.";
  } else if (fullName.length > INQUIRY_LIMITS.fullName) {
    errors.fullName = `Please keep your name under ${INQUIRY_LIMITS.fullName} characters.`;
  }

  const email = cleanText(data.email);
  if (!email) {
    errors.email = "Please enter your email address.";
  } else if (email.length > INQUIRY_LIMITS.email || !EMAIL_RE.test(email)) {
    errors.email = "Please enter a valid email address.";
  }

  const phone = cleanText(data.phone);
  if (!phone) {
    errors.phone = "Please enter your phone number.";
  } else {
    const digits = phone.replace(/\D/g, "");
    if (
      !/^[+0-9][0-9\s().-]*$/.test(phone) ||
      digits.length < 7 ||
      digits.length > 15 ||
      phone.length > INQUIRY_LIMITS.phone
    ) {
      errors.phone = "Please enter a valid phone number.";
    }
  }

  const brandName = cleanText(data.brandName);
  if (!brandName) {
    errors.brandName = "Please enter your business or brand name.";
  } else if (brandName.length > INQUIRY_LIMITS.brandName) {
    errors.brandName = `Please keep the business name under ${INQUIRY_LIMITS.brandName} characters.`;
  }

  const websiteProfile = cleanText(data.websiteProfile);
  if (websiteProfile) {
    if (websiteProfile.length > INQUIRY_LIMITS.websiteProfile) {
      errors.websiteProfile = `Please keep the website or profile link under ${INQUIRY_LIMITS.websiteProfile} characters.`;
    } else if (
      !PROFILE_URL_RE.test(websiteProfile) &&
      !INSTAGRAM_HANDLE_RE.test(websiteProfile)
    ) {
      errors.websiteProfile =
        "Please enter a valid website or Instagram profile link.";
    }
  }

  const industry = cleanText(data.industry);
  if (
    industry &&
    !(INDUSTRY_OPTIONS as readonly string[]).includes(industry)
  ) {
    errors.industry = "Please choose an industry from the list.";
  }

  const preferredContact = cleanText(data.preferredContact);
  if (
    preferredContact &&
    !(CONTACT_METHOD_OPTIONS as readonly string[]).includes(preferredContact)
  ) {
    errors.preferredContact =
      "Please choose a preferred contact method from the list.";
  }

  const projectDetails = cleanText(data.projectDetails, true);
  if (!projectDetails) {
    errors.projectDetails = "Please tell us about your project.";
  } else if (projectDetails.length < PROJECT_DETAILS_MIN) {
    errors.projectDetails = `Please share at least ${PROJECT_DETAILS_MIN} characters about your project.`;
  } else if (projectDetails.length > INQUIRY_LIMITS.projectDetails) {
    errors.projectDetails = `Please keep project details under ${INQUIRY_LIMITS.projectDetails} characters.`;
  }

  const parsedSelection = parseSelection(data.selection);
  if (parsedSelection.invalid) {
    errors.selection =
      "Your saved plan selection is not valid. Please choose a plan again.";
  }

  if (Object.keys(errors).length > 0) {
    const onlySelectionError =
      parsedSelection.invalid && Object.keys(errors).length === 1;
    return json(
      {
        ok: false,
        code: onlySelectionError ? "SELECTION_INVALID" : "VALIDATION",
        message: onlySelectionError
          ? "Your saved plan selection is not valid. Please go back to Services and choose a plan again."
          : "Please check the highlighted fields and try again.",
        errors,
      },
      { status: 400 },
    );
  }

  const apiKey = process.env.RESEND_API_KEY?.trim();
  const from = process.env.CONTACT_FROM_EMAIL?.trim();
  const to = process.env.CONTACT_TO_EMAIL?.trim() || CONTACT.email;

  if (!apiKey || !from) {
    console.error(
      "Contact form: email delivery is not configured (set RESEND_API_KEY and CONTACT_FROM_EMAIL).",
    );
    return json(
      {
        ok: false,
        code: "NOT_CONFIGURED",
        message: "The inquiry form is not connected to email yet.",
      },
      { status: 503 },
    );
  }

  const selection = parsedSelection.selection;
  const plan = selection?.type === "plan" ? selection.plan : null;
  const custom = selection?.type === "custom" ? selection.selection : null;

  const subject = (
    plan
      ? `New ${plan.name} inquiry from ${brandName} (${fullName})`
      : custom
        ? `New Custom Growth inquiry from ${brandName} (${fullName})`
        : `New project inquiry from ${brandName} (${fullName})`
  )
    .replace(/\s+/g, " ")
    .slice(0, 180);

  const selectionLines: string[] = [];
  if (plan) {
    selectionLines.push(
      `Selected plan: ${plan.name}`,
      `Marketing category: ${plan.categoryLabel}`,
      `Monthly agency management fee: ${plan.price} ${plan.period}`,
      `Plan description: ${plan.description}`,
    );
    if (plan.category === "performance") {
      selectionLines.push(
        "Note: This is the monthly agency management fee. Meta advertising spend is excluded and is paid directly to Meta through the client's own ad account.",
      );
    }
  } else if (custom) {
    selectionLines.push(
      "Selected plan: Custom Growth",
      "Marketing category: Custom Growth",
      `Marketing approach: ${approachLabel(custom.approach)}`,
      `Selected services: ${custom.services.join(", ")}`,
      `Business goals: ${custom.goals.join(", ")}`,
      `Indicative monthly budget: ${custom.budget}`,
      "Note: The budget is an indicative preference only, not a fixed price or quotation.",
    );
  } else {
    selectionLines.push("Selected plan: Not selected");
  }

  const message = [
    "New inquiry from the SKILLDIA contact page.",
    "",
    `Name: ${fullName}`,
    `Email: ${email}`,
    `Phone: ${phone}`,
    `Business / Brand: ${brandName}`,
    `Website / Instagram profile: ${websiteProfile || "Not provided"}`,
    `Industry: ${industry || "Not provided"}`,
    `Preferred contact method: ${preferredContact || "Not provided"}`,
    ...selectionLines,
    "",
    "Project description:",
    projectDetails,
    "",
    `Submitted: ${new Date().toISOString()}`,
  ].join("\n");

  let providerResponse: Response;
  try {
    providerResponse = await fetch(RESEND_ENDPOINT, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from,
        to: [to],
        reply_to: [email],
        subject,
        text: message,
      }),
      signal: AbortSignal.timeout(12_000),
      cache: "no-store",
    });
  } catch {
    console.error("Contact form: email provider request failed.");
    return json(
      {
        ok: false,
        code: "DELIVERY_FAILED",
        message: "We could not send your inquiry right now.",
      },
      { status: 502 },
    );
  }

  if (!providerResponse.ok) {
    // Log only the provider status, never the form contents or provider body.
    console.error(
      "Contact form: email provider returned HTTP",
      providerResponse.status,
    );
    return json(
      {
        ok: false,
        code: "DELIVERY_FAILED",
        message: "We could not send your inquiry right now.",
      },
      { status: 502 },
    );
  }

  let providerResult: unknown = null;
  try {
    providerResult = await providerResponse.json();
  } catch {
    providerResult = null;
  }

  const providerId =
    typeof providerResult === "object" &&
    providerResult !== null &&
    "id" in providerResult &&
    typeof (providerResult as { id?: unknown }).id === "string"
      ? (providerResult as { id: string }).id
      : "";

  if (!providerId) {
    console.error(
      "Contact form: email provider response did not confirm an email id.",
    );
    return json(
      {
        ok: false,
        code: "DELIVERY_FAILED",
        message: "We could not send your inquiry right now.",
      },
      { status: 502 },
    );
  }

  return json({ ok: true });
}
