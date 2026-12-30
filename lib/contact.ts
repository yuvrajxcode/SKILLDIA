/**
 * Shared contact details and inquiry-form options.
 * This is the single source of truth for verified contact information.
 * Only verified details live here: contact person Neeraj, the SKILLDIA
 * brand name, the official email address and the business location.
 * Do not add phone numbers, street addresses, business hours or social
 * profiles unless SKILLDIA confirms them.
 */

export const CONTACT = {
  person: "Neeraj",
  brand: "SKILLDIA",
  email: "neerajsinghshekhawat08@gmail.com",
  location: "Jaipur, Rajasthan, India",
} as const;

/**
 * Verified WhatsApp number for Click-to-Chat enquiries.
 * `number` is the international format with digits only, as wa.me needs.
 * `display` is the readable format for people.
 */
export const WHATSAPP = {
  number: "917976325375",
  display: "+91 7976325375",
} as const;

/** Business types offered in the optional Industry dropdown. */
export const INDUSTRY_OPTIONS = [
  "Cafes & Restaurants",
  "Real Estate",
  "Fashion & Clothing",
  "Automobiles",
  "Hotels & Hospitality",
  "Fitness & Wellness",
  "Jewellery",
  "Education",
  "Other",
] as const;

/** Contact channels offered in the optional Preferred Contact Method field. */
export const CONTACT_METHOD_OPTIONS = ["Phone Call", "WhatsApp", "Email"] as const;

export const INQUIRY_LIMITS = {
  fullName: 100,
  email: 254,
  phone: 30,
  brandName: 120,
  websiteProfile: 300,
  projectDetails: 5000,
} as const;

export const PROJECT_DETAILS_MIN = 10;
