/**
 * SKILLDIA WhatsApp Click-to-Chat enquiry messages.
 *
 * Builds the pre-filled message text and the wa.me link for the contact form.
 * Plan details always come from the canonical data in lib/marketing-plans.
 */

import { WHATSAPP } from "./contact";
import {
  approachLabel,
  type CustomGrowthSelection,
  type MarketingPlan,
} from "./marketing-plans";

export type EnquirySelection =
  | { type: "plan"; plan: MarketingPlan }
  | { type: "custom"; selection: CustomGrowthSelection }
  | null;

export type EnquiryFields = {
  fullName: string;
  email: string;
  phone: string;
  brandName: string;
  websiteProfile: string;
  industry: string;
  preferredContact: string;
  projectDetails: string;
};

/** Dynamic first heading, based on the current enquiry type. */
export function enquiryHeading(selection: EnquirySelection): string {
  if (selection?.type === "plan") {
    return selection.plan.category === "organic"
      ? "New Organic Marketing Enquiry"
      : "New Performance Marketing Enquiry";
  }
  if (selection?.type === "custom") return "New Custom Growth Enquiry";
  return "New Business Enquiry";
}

function brandLine(selection: EnquirySelection): string {
  if (selection?.type === "plan") return "SKILLDIA — MARKETING ENQUIRY";
  if (selection?.type === "custom") return "SKILLDIA — CUSTOM GROWTH ENQUIRY";
  return "SKILLDIA — GENERAL ENQUIRY";
}

function greeting(selection: EnquirySelection): string {
  if (selection?.type === "plan") {
    return "You have received a new enquiry through your website.";
  }
  if (selection?.type === "custom") {
    return "A customer has submitted a custom marketing enquiry.";
  }
  return "You have received a general enquiry through your website.";
}

/** Build the complete, un-encoded WhatsApp message text. */
export function buildEnquiryMessage(
  selection: EnquirySelection,
  fields: EnquiryFields,
): string {
  const text = (value: string) => value.trim();
  const orNotProvided = (value: string) => text(value) || "Not Provided";

  const lines: string[] = [
    `*${enquiryHeading(selection)}*`,
    "",
    `*${brandLine(selection)}*`,
    "",
    "Hello SKILLDIA Team,",
    "",
    greeting(selection),
    "",
    "*CUSTOMER DETAILS*",
    "",
    `Name: ${text(fields.fullName)}`,
    `Phone: ${text(fields.phone)}`,
    `Email: ${text(fields.email)}`,
    `Business / Brand: ${text(fields.brandName)}`,
    `Website / Instagram: ${orNotProvided(fields.websiteProfile)}`,
    `Industry: ${orNotProvided(fields.industry)}`,
    `Preferred Contact Method: ${orNotProvided(fields.preferredContact)}`,
    "",
  ];

  if (selection?.type === "plan") {
    const plan = selection.plan;
    lines.push(
      "*SELECTED MARKETING PLAN*",
      "",
      `Category: ${plan.categoryLabel}`,
      `Plan: ${plan.name}`,
      `Agency Fee: ${plan.price} ${plan.period}`,
      `Plan Description: ${plan.description}`,
    );
    if (plan.category === "performance") {
      lines.push(
        "Note: This is the monthly agency management fee. Meta advertising spend is not included and is paid directly to Meta through your own ad account.",
      );
    }
    lines.push("");
  } else if (selection?.type === "custom") {
    const custom = selection.selection;
    lines.push(
      "*CUSTOM GROWTH REQUIREMENTS*",
      "",
      `Marketing Approach: ${approachLabel(custom.approach)}`,
      "",
      "Selected Services:",
      ...custom.services.map((service) => `- ${service}`),
      "",
      "Business Goals:",
      ...custom.goals.map((goal) => `- ${goal}`),
      "",
      "Indicative Monthly Budget:",
      custom.budget,
      "",
    );
  }

  lines.push(
    "*PROJECT DESCRIPTION*",
    "",
    text(fields.projectDetails),
    "",
    "---",
    "",
    "SKILLDIA",
    "We make brands impossible to ignore.",
  );

  return lines.join("\n");
}

/** wa.me Click-to-Chat link with a fully URL-encoded message. */
export function buildWhatsAppUrl(
  selection: EnquirySelection,
  fields: EnquiryFields,
): string {
  const message = buildEnquiryMessage(selection, fields);
  return `https://wa.me/${WHATSAPP.number}?text=${encodeURIComponent(message)}`;
}
