"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import type { ChangeEvent, FormEvent } from "react";
import {
  CONTACT,
  CONTACT_METHOD_OPTIONS,
  INDUSTRY_OPTIONS,
  INQUIRY_LIMITS,
  PROJECT_DETAILS_MIN,
} from "@/lib/contact";
import {
  STORAGE_KEYS,
  approachLabel,
  findPlan,
  isValidCustomGrowth,
  type CustomGrowthSelection,
  type MarketingPlan,
} from "@/lib/marketing-plans";
import { buildWhatsAppUrl, type EnquirySelection } from "@/lib/whatsapp";
import { Arrow, Sparkle } from "./ui";

type FormValues = {
  fullName: string;
  email: string;
  phone: string;
  brandName: string;
  websiteProfile: string;
  industry: string;
  preferredContact: string;
  projectDetails: string;
  /** Honeypot field. Real visitors never see or fill this. */
  hpWebsite: string;
};

type DraftValues = Omit<FormValues, "hpWebsite">;

type FieldName = keyof DraftValues;
type FieldErrors = Partial<Record<FieldName, string>>;
type Status = "idle" | "ready";

type Selection = EnquirySelection;

const INITIAL_VALUES: FormValues = {
  fullName: "",
  email: "",
  phone: "",
  brandName: "",
  websiteProfile: "",
  industry: "",
  preferredContact: "",
  projectDetails: "",
  hpWebsite: "",
};

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PROFILE_URL_RE = /^(https?:\/\/)?([a-z0-9-]+\.)+[a-z]{2,}([/?#]\S*)?$/i;
const INSTAGRAM_HANDLE_RE = /^@[a-z0-9._]{1,30}$/i;

/** Ignore a second launch of the exact same message within this window. */
const DUPLICATE_LAUNCH_WINDOW_MS = 2000;

const FIELD_ORDER: FieldName[] = [
  "fullName",
  "email",
  "phone",
  "brandName",
  "websiteProfile",
  "industry",
  "preferredContact",
  "projectDetails",
];

const FIELD_IDS: Record<FieldName, string> = {
  fullName: "inquiry-fullName",
  email: "inquiry-email",
  phone: "inquiry-phone",
  brandName: "inquiry-brandName",
  websiteProfile: "inquiry-websiteProfile",
  industry: "inquiry-industry",
  preferredContact: "inquiry-preferredContact",
  projectDetails: "inquiry-projectDetails",
};

function validate(values: FormValues): FieldErrors {
  const errors: FieldErrors = {};

  const fullName = values.fullName.trim();
  if (!fullName) {
    errors.fullName = "Please enter your full name.";
  } else if (fullName.length > INQUIRY_LIMITS.fullName) {
    errors.fullName = `Please keep your name under ${INQUIRY_LIMITS.fullName} characters.`;
  }

  const email = values.email.trim();
  if (!email) {
    errors.email = "Please enter your email address.";
  } else if (email.length > INQUIRY_LIMITS.email || !EMAIL_RE.test(email)) {
    errors.email = "Please enter a valid email address.";
  }

  const phone = values.phone.trim();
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

  const brandName = values.brandName.trim();
  if (!brandName) {
    errors.brandName = "Please enter your business or brand name.";
  } else if (brandName.length > INQUIRY_LIMITS.brandName) {
    errors.brandName = `Please keep the business name under ${INQUIRY_LIMITS.brandName} characters.`;
  }

  const websiteProfile = values.websiteProfile.trim();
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

  const details = values.projectDetails.trim();
  if (!details) {
    errors.projectDetails = "Please tell us about your project.";
  } else if (details.length < PROJECT_DETAILS_MIN) {
    errors.projectDetails = `Please share at least ${PROJECT_DETAILS_MIN} characters about your project.`;
  } else if (details.length > INQUIRY_LIMITS.projectDetails) {
    errors.projectDetails = `Please keep project details under ${INQUIRY_LIMITS.projectDetails} characters.`;
  }

  return errors;
}

function focusField(name: FieldName) {
  const container = document.getElementById(FIELD_IDS[name]);
  if (!container) return;
  const target = container;
  target.focus({ preventScroll: true });
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  container.scrollIntoView({
    block: "center",
    behavior: reduce ? "auto" : "smooth",
  });
}

function readSelection(): Selection {
  try {
    const rawPlan = window.localStorage.getItem(STORAGE_KEYS.selectedPlan);
    if (rawPlan) {
      const saved: unknown = JSON.parse(rawPlan);
      if (typeof saved === "object" && saved !== null) {
        const record = saved as Record<string, unknown>;
        const plan = findPlan(record.category, record.id);
        if (plan) return { type: "plan", plan };
      }
    }
    const rawCustom = window.localStorage.getItem(STORAGE_KEYS.customGrowth);
    if (rawCustom) {
      const saved: unknown = JSON.parse(rawCustom);
      if (isValidCustomGrowth(saved)) {
        return { type: "custom", selection: saved };
      }
    }
  } catch {
    // Blocked storage or invalid JSON. Treat it as a general enquiry.
  }
  return null;
}

function readDraft(): DraftValues | null {
  try {
    const raw = window.sessionStorage.getItem(STORAGE_KEYS.contactDraft);
    if (!raw) return null;
    const saved: unknown = JSON.parse(raw);
    if (typeof saved !== "object" || saved === null) return null;
    const record = saved as Record<string, unknown>;
    const draft: DraftValues = {
      fullName: "",
      email: "",
      phone: "",
      brandName: "",
      websiteProfile: "",
      industry: "",
      preferredContact: "",
      projectDetails: "",
    };
    for (const key of Object.keys(draft) as FieldName[]) {
      const value = record[key];
      if (typeof value === "string") draft[key] = value;
    }
    return draft;
  } catch {
    return null;
  }
}

function writeDraft(values: FormValues) {
  try {
    const draft: DraftValues = {
      fullName: values.fullName,
      email: values.email,
      phone: values.phone,
      brandName: values.brandName,
      websiteProfile: values.websiteProfile,
      industry: values.industry,
      preferredContact: values.preferredContact,
      projectDetails: values.projectDetails,
    };
    window.sessionStorage.setItem(
      STORAGE_KEYS.contactDraft,
      JSON.stringify(draft),
    );
  } catch {
    // Without storage the form still works on this page.
  }
}

export default function InquiryForm() {
  const [values, setValues] = useState<FormValues>(INITIAL_VALUES);
  const [selection, setSelection] = useState<Selection>(null);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [status, setStatus] = useState<Status>("idle");
  const [handoffUrl, setHandoffUrl] = useState("");
  const [handoffBlocked, setHandoffBlocked] = useState(false);
  const lastLaunch = useRef<{ url: string; time: number } | null>(null);
  const handoffRef = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    setSelection(readSelection());
    const draft = readDraft();
    if (draft) setValues({ ...INITIAL_VALUES, ...draft });
  }, []);

  useEffect(() => {
    if (status === "ready") {
      handoffRef.current?.focus({ preventScroll: true });
    }
  }, [status, handoffUrl]);

  const handleChange = (
    event: ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >,
  ) => {
    const target = event.target;
    const fieldName = target.name;
    if (fieldName === "hpWebsite") {
      setValues((current) => ({ ...current, hpWebsite: target.value }));
      return;
    }
    const name = fieldName as FieldName;
    setValues((current) => {
      const next = { ...current, [name]: target.value };
      writeDraft(next);
      return next;
    });

    if (errors[name]) {
      setErrors((current) => {
        const next = { ...current };
        delete next[name];
        return next;
      });
    }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    // Honeypot hit: behave like a normal submit without opening WhatsApp.
    if (values.hpWebsite.trim().length > 0) return;

    const nextErrors = validate(values);
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      const first = FIELD_ORDER.find((field) => nextErrors[field]);
      if (first) focusField(first);
      return;
    }

    setErrors({});
    writeDraft(values);

    // Always use the latest saved selection. Invalid or missing data means a
    // general enquiry.
    const liveSelection = readSelection();
    setSelection(liveSelection);

    const url = buildWhatsAppUrl(liveSelection, values);

    // Stop an accidental second launch from a quick double click.
    const now = Date.now();
    const previous = lastLaunch.current;
    if (
      previous &&
      previous.url === url &&
      now - previous.time < DUPLICATE_LAUNCH_WINDOW_MS
    ) {
      return;
    }
    lastLaunch.current = { url, time: now };

    // Open directly from the click event so the browser treats it as a real
    // user action. A blocked popup returns null, and the fallback link shows.
    let opened: Window | null = null;
    try {
      opened = window.open(url, "_blank");
      if (opened) {
        try {
          opened.opener = null;
        } catch {
          // Cross-origin window handles can refuse this assignment.
        }
      }
    } catch {
      opened = null;
    }

    setHandoffUrl(url);
    setHandoffBlocked(!opened);
    setStatus("ready");
  };

  const errorProps = (field: FieldName) => ({
    "aria-invalid": errors[field] ? true : undefined,
    "aria-describedby": errors[field] ? `${FIELD_IDS[field]}-error` : undefined,
  });

  return (
    <form className="inquiry-form" onSubmit={handleSubmit} noValidate>
      {/* Honeypot: hidden from people and assistive tech, visible to bots. */}
      <div className="inquiry__hp" aria-hidden="true">
        <label htmlFor="inquiry-hpWebsite">Website</label>
        <input
          id="inquiry-hpWebsite"
          name="hpWebsite"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={values.hpWebsite}
          onChange={handleChange}
        />
      </div>

      {/* Selected plan or custom growth summary */}
      <section
        className="inquiry-selected"
        aria-labelledby="inquiry-selected-title"
      >
        <div className="inquiry-selected__head">
          <span className="inquiry-selected__eyebrow" id="inquiry-selected-title">
            {selection?.type === "custom"
              ? "Custom Growth selection"
              : "Selected plan"}
          </span>
          <Link
            href="/services"
            className="inquiry-selected__change"
            onClick={() => writeDraft(values)}
          >
            Change Plan
          </Link>
        </div>

        {selection?.type === "plan" ? (
          <>
            <div className="inquiry-selected__top">
              <h3 className="inquiry-selected__name">
                {selection.plan.name}
              </h3>
              <div className="inquiry-selected__fee">
                <span className="inquiry-selected__price">
                  {selection.plan.price}
                </span>
                <span className="inquiry-selected__period">
                  {selection.plan.period}
                </span>
              </div>
            </div>
            <p className="inquiry-selected__meta">
              {selection.plan.categoryLabel}
              <span aria-hidden="true"> &middot; </span>
              {selection.plan.period === "/ Month"
                ? "Billed monthly"
                : `Billed ${selection.plan.period}`}
            </p>
            <p className="inquiry-selected__desc">
              {selection.plan.description}
            </p>
            {selection.plan.category === "performance" ? (
              <p className="inquiry-selected__note">
                This is the monthly agency management fee. Meta advertising
                spend is excluded and is paid directly to Meta through your own
                ad account.
              </p>
            ) : null}
          </>
        ) : selection?.type === "custom" ? (
          <>
            <h3 className="inquiry-selected__name">Custom Growth</h3>
            <p className="inquiry-selected__meta">
              Custom Growth Plan
              <span aria-hidden="true"> &middot; </span>
              No fixed package price
            </p>
            <dl className="inquiry-selected__list">
              <div className="inquiry-selected__row">
                <dt>Marketing approach</dt>
                <dd>{approachLabel(selection.selection.approach)}</dd>
              </div>
              <div className="inquiry-selected__row">
                <dt>Selected services</dt>
                <dd>
                  <ul className="inquiry-selected__picks">
                    {selection.selection.services.map((service) => (
                      <li key={service}>{service}</li>
                    ))}
                  </ul>
                </dd>
              </div>
              <div className="inquiry-selected__row">
                <dt>Business goals</dt>
                <dd>
                  <ul className="inquiry-selected__picks">
                    {selection.selection.goals.map((goal) => (
                      <li key={goal}>{goal}</li>
                    ))}
                  </ul>
                </dd>
              </div>
              <div className="inquiry-selected__row">
                <dt>Indicative monthly budget</dt>
                <dd>{selection.selection.budget}</dd>
              </div>
            </dl>
            <p className="inquiry-selected__note">
              The budget is an indicative preference only. It is not a fixed
              package price or a confirmed quotation.
            </p>
          </>
        ) : (
          <div className="inquiry-selected__fallback">
            <h3 className="inquiry-selected__name">No plan selected</h3>
            <p className="inquiry-selected__desc">
              You can send a general enquiry below, or explore the Services
              page to choose a plan.
            </p>
            <Link href="/services" className="inquiry-selected__explore">
              Explore Services <Arrow />
            </Link>
          </div>
        )}
      </section>

      <fieldset className="inquiry-form__fields">
        <legend className="inquiry__sr">Project enquiry</legend>

        <div className="inquiry__row inquiry__row--two">
          <div className="field">
            <label className="field__label" htmlFor="inquiry-fullName">
              Full Name <span className="field__req" aria-hidden="true">*</span>
            </label>
            <input
              id="inquiry-fullName"
              name="fullName"
              type="text"
              className="field__control"
              autoComplete="name"
              placeholder="Your full name"
              required
              maxLength={INQUIRY_LIMITS.fullName}
              value={values.fullName}
              onChange={handleChange}
              {...errorProps("fullName")}
            />
            {errors.fullName ? (
              <p className="field__error" id="inquiry-fullName-error">
                {errors.fullName}
              </p>
            ) : null}
          </div>

          <div className="field">
            <label className="field__label" htmlFor="inquiry-email">
              Email Address <span className="field__req" aria-hidden="true">*</span>
            </label>
            <input
              id="inquiry-email"
              name="email"
              type="email"
              inputMode="email"
              className="field__control"
              autoComplete="email"
              placeholder="you@yourbusiness.com"
              required
              maxLength={INQUIRY_LIMITS.email}
              value={values.email}
              onChange={handleChange}
              {...errorProps("email")}
            />
            {errors.email ? (
              <p className="field__error" id="inquiry-email-error">
                {errors.email}
              </p>
            ) : null}
          </div>
        </div>

        <div className="inquiry__row inquiry__row--two">
          <div className="field">
            <label className="field__label" htmlFor="inquiry-phone">
              Phone Number <span className="field__req" aria-hidden="true">*</span>
            </label>
            <input
              id="inquiry-phone"
              name="phone"
              type="tel"
              inputMode="tel"
              className="field__control"
              autoComplete="tel"
              placeholder="+91 00000 00000"
              required
              maxLength={INQUIRY_LIMITS.phone}
              value={values.phone}
              onChange={handleChange}
              {...errorProps("phone")}
            />
            {errors.phone ? (
              <p className="field__error" id="inquiry-phone-error">
                {errors.phone}
              </p>
            ) : null}
          </div>

          <div className="field">
            <label className="field__label" htmlFor="inquiry-brandName">
              Business / Brand Name{" "}
              <span className="field__req" aria-hidden="true">*</span>
            </label>
            <input
              id="inquiry-brandName"
              name="brandName"
              type="text"
              className="field__control"
              autoComplete="organization"
              placeholder="Your business or brand"
              required
              maxLength={INQUIRY_LIMITS.brandName}
              value={values.brandName}
              onChange={handleChange}
              {...errorProps("brandName")}
            />
            {errors.brandName ? (
              <p className="field__error" id="inquiry-brandName-error">
                {errors.brandName}
              </p>
            ) : null}
          </div>
        </div>

        <div className="field">
          <label className="field__label" htmlFor="inquiry-websiteProfile">
            Website / Instagram Profile{" "}
            <span className="field__optional">Optional</span>
          </label>
          <input
            id="inquiry-websiteProfile"
            name="websiteProfile"
            type="text"
            inputMode="url"
            className="field__control"
            autoComplete="url"
            placeholder="https://yourwebsite.com or Instagram profile"
            maxLength={INQUIRY_LIMITS.websiteProfile}
            value={values.websiteProfile}
            onChange={handleChange}
            {...errorProps("websiteProfile")}
          />
          {errors.websiteProfile ? (
            <p className="field__error" id="inquiry-websiteProfile-error">
              {errors.websiteProfile}
            </p>
          ) : null}
        </div>

        <div className="inquiry__row inquiry__row--two">
          <div className="field">
            <label className="field__label" htmlFor="inquiry-industry">
              Industry <span className="field__optional">Optional</span>
            </label>
            <select
              id="inquiry-industry"
              name="industry"
              className="field__control"
              value={values.industry}
              onChange={handleChange}
              {...errorProps("industry")}
            >
              <option value="">Select your industry</option>
              {INDUSTRY_OPTIONS.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
            {errors.industry ? (
              <p className="field__error" id="inquiry-industry-error">
                {errors.industry}
              </p>
            ) : null}
          </div>

          <div className="field">
            <label className="field__label" htmlFor="inquiry-preferredContact">
              Preferred Contact Method{" "}
              <span className="field__optional">Optional</span>
            </label>
            <select
              id="inquiry-preferredContact"
              name="preferredContact"
              className="field__control"
              value={values.preferredContact}
              onChange={handleChange}
              {...errorProps("preferredContact")}
            >
              <option value="">Select contact method</option>
              {CONTACT_METHOD_OPTIONS.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
            {errors.preferredContact ? (
              <p className="field__error" id="inquiry-preferredContact-error">
                {errors.preferredContact}
              </p>
            ) : null}
          </div>
        </div>

        <div className="field">
          <label className="field__label" htmlFor="inquiry-projectDetails">
            Project Description{" "}
            <span className="field__req" aria-hidden="true">*</span>
          </label>
          <textarea
            id="inquiry-projectDetails"
            name="projectDetails"
            className="field__control"
            rows={7}
            placeholder="Tell us about your business, your project and what you would like to achieve..."
            required
            maxLength={INQUIRY_LIMITS.projectDetails}
            value={values.projectDetails}
            onChange={handleChange}
            {...errorProps("projectDetails")}
          />
          {errors.projectDetails ? (
            <p className="field__error" id="inquiry-projectDetails-error">
              {errors.projectDetails}
            </p>
          ) : null}
        </div>
      </fieldset>

      {status === "ready" ? (
        <div className="inquiry-handoff" role="status" aria-live="polite">
          <span className="inquiry-handoff__icon" aria-hidden="true">
            <Sparkle />
          </span>
          <p className="inquiry-handoff__eyebrow">
            {handoffBlocked ? "WhatsApp needs one tap" : "Next step — WhatsApp"}
          </p>
          <p
            className="inquiry-handoff__text"
            ref={handoffRef}
            tabIndex={-1}
          >
            {handoffBlocked
              ? "Your browser blocked the WhatsApp tab. Tap the button below to open WhatsApp with your details."
              : "Your enquiry is ready. WhatsApp is opening with your details. Please review the message and tap Send to submit your enquiry."}
          </p>
          <p className="inquiry-handoff__note">
            Your enquiry is not sent until you tap Send in WhatsApp. Your
            details and plan stay on this page if you come back.
          </p>
          <a
            className="btn btn--crimson inquiry-handoff__open"
            href={handoffUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            Open WhatsApp <Arrow />
          </a>
          <p className="inquiry-handoff__fallback">
            If WhatsApp does not open, email us at{" "}
            <a className="inquiry-handoff__link" href={`mailto:${CONTACT.email}`}>
              {CONTACT.email}
            </a>
            .
          </p>
        </div>
      ) : null}

      <div className="inquiry-form__foot">
        <p className="inquiry__req-note">
          <span aria-hidden="true">*</span> Required fields
        </p>
        <button type="submit" className="btn btn--crimson inquiry__submit">
          Send Enquiry <Arrow />
        </button>
      </div>
    </form>
  );
}
