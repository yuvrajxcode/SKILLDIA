/**
 * SKILLDIA marketing plans and custom-growth options.
 *
 * Confirmed plan names, prices, inclusions and goals live here so the
 * Services pages and the future contact integration read one source.
 * Selection state is kept in the browser under the storage keys below
 * until the contact form reads it in the next development task.
 */

export type PlanCategory = "organic" | "performance";

export type MarketingPlan = {
  /** Display number within its category, for example "01". */
  id: string;
  category: PlanCategory;
  categoryLabel: string;
  name: string;
  /** Display price without the period, for example "₹10,000". */
  price: string;
  /** Billing period shown next to the price. */
  period: string;
  description: string;
  included: string[];
  goal: string;
};

export const STORAGE_KEYS = {
  selectedPlan: "skilldia:selected-plan",
  customGrowth: "skilldia:custom-growth",
  /** Form draft kept in sessionStorage while the visitor changes plan. */
  contactDraft: "skilldia:contact-draft",
} as const;

export type SelectedPlan = {
  id: string;
  name: string;
  category: PlanCategory;
  categoryLabel: string;
  price: string;
  period: string;
};

export const organicPlans: MarketingPlan[] = [
  {
    id: "01",
    category: "organic",
    categoryLabel: "Organic Marketing",
    name: "Starter Boost",
    price: "₹10,000",
    period: "/ Month",
    description:
      "Perfect for small businesses looking to establish their social media presence.",
    included: [
      "6 Professional Instagram Reels",
      "Professional Video Shooting",
      "Creative Video Editing",
      "Trending Audio & Transitions",
      "Captions & Hashtag Research",
      "Content Ideas & Planning",
      "Basic Content Strategy",
    ],
    goal: "Build a consistent online presence and introduce your brand to a wider audience.",
  },
  {
    id: "02",
    category: "organic",
    categoryLabel: "Organic Marketing",
    name: "Growth Accelerator",
    price: "₹18,000",
    period: "/ Month",
    description:
      "For businesses ready to grow their reach, strengthen their brand identity and connect with more potential customers.",
    included: [
      "12 Professional Instagram Reels",
      "Professional Video Shooting",
      "High-Quality Video Editing",
      "Creative Hooks & Storytelling",
      "Trending Audio & Transitions",
      "Captions & Hashtag Research",
      "Monthly Content Calendar",
      "Content Strategy & Planning",
      "Basic Performance Analysis",
    ],
    goal: "Increase brand visibility, improve audience engagement and build a stronger digital identity.",
  },
  {
    id: "03",
    category: "organic",
    categoryLabel: "Organic Marketing",
    name: "Brand Dominance",
    price: "₹30,000",
    period: "/ Month",
    description:
      "Our comprehensive content creation package for brands that want to build a strong and consistent social media presence.",
    included: [
      "20 Professional Instagram Reels",
      "Professional Video Shooting",
      "Premium Video Editing",
      "Creative Concepts & Storytelling",
      "Trend Research & Content Ideas",
      "Captions & Hashtag Research",
      "Monthly Content Calendar",
      "Strategic Content Planning",
      "Performance Tracking & Analysis",
      "Content Optimization Recommendations",
    ],
    goal: "Establish a powerful brand identity, maximize organic reach opportunities and build a loyal audience.",
  },
];

export const performancePlans: MarketingPlan[] = [
  {
    id: "01",
    category: "performance",
    categoryLabel: "Performance Marketing",
    name: "Ads Starter",
    price: "₹5,000",
    period: "/ Month",
    description: "For small businesses starting with paid advertising.",
    included: [
      "Meta Ads Account Setup",
      "Facebook & Instagram Campaign Setup",
      "1–2 Advertising Campaigns",
      "Audience Targeting",
      "Ad Copywriting",
      "Creative Selection",
      "Budget Optimization",
      "Weekly Performance Monitoring",
      "Monthly Performance Report",
    ],
    goal: "Generate initial leads, enquiries and brand awareness.",
  },
  {
    id: "02",
    category: "performance",
    categoryLabel: "Performance Marketing",
    name: "Ads Growth",
    price: "₹8,000",
    period: "/ Month",
    description: "For businesses looking to generate consistent leads.",
    included: [
      "Everything in Ads Starter",
      "3–4 Campaigns / Ad Sets as Needed",
      "Multiple Audience Testing",
      "Retargeting Campaigns",
      "A/B Creative Testing",
      "Lead Generation Campaigns",
      "Conversion Optimization",
      "Weekly Campaign Optimization",
      "Detailed Monthly Reporting",
    ],
    goal: "Improve lead generation and optimize advertising costs.",
  },
  {
    id: "03",
    category: "performance",
    categoryLabel: "Performance Marketing",
    name: "Ads Performance Pro",
    price: "₹12,000",
    period: "/ Month",
    description: "For established businesses looking to scale.",
    included: [
      "Everything in Ads Growth",
      "Advanced Audience Segmentation",
      "Multiple Campaign Testing",
      "Advanced Retargeting Funnel",
      "Custom & Lookalike Audiences",
      "Pixel & Conversion Tracking (Where Applicable)",
      "Creative Performance Analysis",
      "Campaign Scaling",
      "Weekly Performance Reporting",
      "Monthly Strategy Meeting",
    ],
    goal: "Scale profitable campaigns and improve conversion opportunities.",
  },
];

/** Confirmed terms shown on the Performance Marketing page. */
export const performanceTerms = [
  "All prices are monthly agency management fees.",
  "Meta advertising budget is not included in the package.",
  "Client pays the advertising budget directly to Meta through their own ad account.",
  "Additional creative production and landing page development are charged separately.",
  "Advertising results, leads and sales are not guaranteed.",
  "GST, where applicable, is charged extra.",
];

/* ------------------------------------------------------------------
   Custom growth
------------------------------------------------------------------- */

export type GrowthApproach = "organic" | "performance" | "both";

export const GROWTH_APPROACHES: {
  value: GrowthApproach;
  label: string;
}[] = [
  { value: "organic", label: "Organic Marketing" },
  { value: "performance", label: "Performance Marketing" },
  { value: "both", label: "Both" },
];

export const ORGANIC_SERVICES = [
  "Instagram Reels Production",
  "Professional Video Shooting",
  "Video Editing",
  "Content Strategy & Planning",
  "Social Media Management",
  "Creative Content & Design",
];

export const PERFORMANCE_SERVICES = [
  "Meta Ads Management",
  "Campaign Setup & Management",
  "Audience Targeting",
  "Retargeting",
  "Campaign Optimisation",
  "Conversion Tracking",
];

export const GROWTH_GOALS = [
  "Brand Awareness",
  "Increase Social Media Reach",
  "Generate Leads & Enquiries",
  "Increase Sales & Conversions",
  "Build a Strong Brand Identity",
  "Other",
];

export const GROWTH_BUDGETS = [
  "₹10,000–₹20,000",
  "₹20,000–₹40,000",
  "₹40,000–₹75,000",
  "₹75,000+",
  "Let's Discuss",
];

export type CustomGrowthSelection = {
  approach: GrowthApproach | "";
  services: string[];
  goals: string[];
  budget: string;
};

/** All predefined plans across both categories. */
export const allPlans: MarketingPlan[] = [...organicPlans, ...performancePlans];

/** Find a canonical plan by its category and display id. */
export function findPlan(
  category: unknown,
  id: unknown,
): MarketingPlan | null {
  if (typeof category !== "string" || typeof id !== "string") return null;
  return (
    allPlans.find(
      (plan) => plan.category === category && plan.id === id,
    ) ?? null
  );
}

export function approachLabel(approach: GrowthApproach | ""): string {
  return (
    GROWTH_APPROACHES.find((item) => item.value === approach)?.label ?? ""
  );
}

/**
 * Check the shape and allowed values of a custom-growth selection.
 * A complete selection needs an approach, at least one service from that
 * approach, at least one goal and a budget option.
 */
export function isValidCustomGrowth(
  value: unknown,
): value is CustomGrowthSelection {
  if (typeof value !== "object" || value === null || Array.isArray(value)) {
    return false;
  }
  const data = value as Record<string, unknown>;
  const approach = data.approach;
  if (
    typeof approach !== "string" ||
    !GROWTH_APPROACHES.some((item) => item.value === approach)
  ) {
    return false;
  }
  const allowedServices = servicesForApproach(approach as GrowthApproach);
  const services = data.services;
  if (!Array.isArray(services) || services.length === 0) return false;
  const seenServices = new Set<string>();
  for (const service of services) {
    if (
      typeof service !== "string" ||
      !allowedServices.includes(service) ||
      seenServices.has(service)
    ) {
      return false;
    }
    seenServices.add(service);
  }
  const goals = data.goals;
  if (!Array.isArray(goals) || goals.length === 0) return false;
  const seenGoals = new Set<string>();
  for (const goal of goals) {
    if (
      typeof goal !== "string" ||
      !GROWTH_GOALS.includes(goal) ||
      seenGoals.has(goal)
    ) {
      return false;
    }
    seenGoals.add(goal);
  }
  const budget = data.budget;
  if (typeof budget !== "string" || !GROWTH_BUDGETS.includes(budget)) {
    return false;
  }
  return true;
}

/** Services shown for the selected marketing approach. */
export function servicesForApproach(
  approach: GrowthApproach | "",
): string[] {
  if (approach === "organic") return ORGANIC_SERVICES;
  if (approach === "performance") return PERFORMANCE_SERVICES;
  if (approach === "both") {
    return [...ORGANIC_SERVICES, ...PERFORMANCE_SERVICES];
  }
  return [];
}
