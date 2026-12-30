/**
 * Industry Growth Blueprints.
 *
 * These are SKILLDIA's recommended strategic frameworks, not guarantees of
 * business outcomes. Roadmaps, challenges and creative formats are tailored
 * to each industry. Client work is never invented here: blueprint pages pull
 * real client projects from lib/portfolio.ts.
 */

import { clientProjects, type PortfolioProject } from "./portfolio";

export type ApproachItem = {
  title: string;
  text: string;
};

export type IndustryBusiness = {
  /** Stable identifier for future use. */
  id: string;
  /** Business name exactly as supplied by SKILLDIA. */
  name: string;
  /** Industry this business belongs to. */
  industry: string;
  /** Optional logo path inside /public. Empty until supplied. */
  logo: string | null;
  /** Optional cover image path inside /public. Empty until supplied. */
  coverImage: string | null;
  /** Optional link to a verified project page. Empty until supplied. */
  projectUrl: string | null;
  /** Optional verified description. Empty until supplied. */
  description: string | null;
};

export type BlueprintChallenge = {
  title: string;
  text: string;
};

export type BlueprintPhase = {
  title: string;
  explanation: string;
  activities: string[];
  deliverables: string[];
  contribution: string;
};

export type CreativeFormat = {
  title: string;
  text: string;
};

export type IndustryBlueprint = {
  slug: string;
  industryName: string;
  blueprintName: string;
  motifWord: string;
  homeText: string;
  connectText: string;
  heroLines: string[];
  heroIntro: string;
  posterWord: string;
  approachTitleLines: string[];
  approachIntro: string;
  approachItems: ApproachItem[];
  promoHeadlineLines: string[];
  promoText: string;
  /** Set only when genuine client projects exist in this industry. */
  relatedClientIndustry?: string;
  /** Verified business names for this industry. Empty until supplied. */
  businesses?: IndustryBusiness[];
  workIntro: string;
  blueprintIntro: string;
  challengesIntro: string;
  challenges: BlueprintChallenge[];
  roadmapIntro: string;
  roadmap: BlueprintPhase[];
  creativeIntro: string;
  creative: CreativeFormat[];
  finalCtaText: string;
};

export const blueprints: IndustryBlueprint[] = [
  {
    slug: "cafes-restaurants",
    industryName: "Cafés & Restaurants",
    blueprintName: "Restaurant Growth Blueprint",
    motifWord: "CAFÉ",
    homeText:
      "Food photography, reels, social creatives and brand campaigns for cafés and restaurants.",
    connectText:
      "Have a café, restaurant or food business? Tell us what you need: identity, content, Reels, photography or a campaign.",
    heroLines: ["Made for", "cafés, restaurants", "and food brands."],
    heroIntro:
      "Cafés and restaurants are a major part of SKILLDIA's client experience. We work with food businesses in Jaipur and other cities on identity, content and campaigns.",
    posterWord: "CAFÉ",
    approachTitleLines: ["Content made", "to be craved."],
    approachIntro:
      "We support cafés and restaurants across the content that matters to a food brand. Every engagement is scoped to the business, so the services and deliverables differ by client.",
    approachItems: [
      {
        title: "Food photography & video production",
        text: "Food photography and video production for menus, launches and campaigns.",
      },
      {
        title: "Instagram Reels & short-form video",
        text: "Short-form reels and video content planned for Instagram and social platforms.",
      },
      {
        title: "Social media creatives & campaign design",
        text: "Posts, promotional creatives and campaign design for social media.",
      },
      {
        title: "Brand identity & promotional campaigns",
        text: "Brand identity and promotional campaign design where it applies to the business.",
      },
    ],
    promoHeadlineLines: [
      "Make Your Restaurant",
      "the Place Everyone",
      "Talks About.",
    ],
    promoText:
      "Discover how a thoughtful combination of brand positioning, visual storytelling, content and digital marketing can help your restaurant build a stronger presence.",
    relatedClientIndustry: "Cafés & Restaurants",
    workIntro:
      "Genuine SKILLDIA client projects in cafés, restaurants and food businesses. Every entry links to its own project page.",
    blueprintIntro:
      "A seven-phase approach to building a restaurant brand people notice, remember and talk about. It connects positioning, food visuals, Reels, social distribution and local engagement into one plan.",
    challengesIntro:
      "Cafés and restaurants compete for attention in a crowded market. These are the common gaps we look at before recommending a direction.",
    challenges: [
      {
        title: "Standing out in a crowded market",
        text: "Many restaurants offer good food but look and sound like every other option nearby.",
      },
      {
        title: "Inconsistent visual content",
        text: "Photos, reels and posts are made without a shared look, which weakens recognition.",
      },
      {
        title: "Food content that does not travel",
        text: "Menu photos may look fine in the restaurant but fail to create desire on a phone screen.",
      },
      {
        title: "Attention without action",
        text: "Reach alone does not create visits. The content and the next step need to work together.",
      },
    ],
    roadmapIntro:
      "Our recommended sequence for cafés and restaurants: seven phases that move from discovery to a consistent content operation. It is a guide for the work, not a promise of results.",
    roadmap: [
      {
        title: "Brand & Audience Discovery",
        explanation:
          "Understand the food, the space, the guests and what makes the business worth choosing.",
        activities: [
          "Brand and menu review",
          "Guest and local market research",
          "Competitor and location audit",
        ],
        deliverables: [
          "Discovery notes",
          "Audience profile",
          "Brand audit summary",
        ],
        contribution:
          "Creates the factual base for every positioning and content decision that follows.",
      },
      {
        title: "Restaurant Positioning",
        explanation:
          "Define a clear place for the restaurant in the minds of the right guests.",
        activities: [
          "Define the brand idea",
          "Shape the menu story and tone",
          "Set the visual and verbal direction",
        ],
        deliverables: [
          "Positioning statement",
          "Brand messaging guide",
          "Visual direction",
        ],
        contribution:
          "Gives every channel one clear idea to repeat and reinforces recognition.",
      },
      {
        title: "Food Photography & Visual Identity",
        explanation:
          "Build a recognisable look for the food, the space and the brand.",
        activities: [
          "Plan menu and dish shots",
          "Photograph food, interiors and team",
          "Apply the visual system across touchpoints",
        ],
        deliverables: [
          "Food and space photo set",
          "Social media templates",
          "Menu and packaging direction",
        ],
        contribution:
          "Turns the brand into something guests can see and recognise before they visit.",
      },
      {
        title: "Reels & Content Production",
        explanation:
          "Produce short-form video that makes the food and experience feel immediate.",
        activities: [
          "Plan a reel series",
          "Shoot dishes, chefs and behind the scenes",
          "Edit for Instagram and social formats",
        ],
        deliverables: [
          "Reel batch",
          "Photo and video content bank",
          "Content calendar",
        ],
        contribution:
          "Gives the restaurant a steady stream of content that is ready to publish.",
      },
      {
        title: "Social Media Distribution",
        explanation:
          "Publish with consistency and purpose across the right channels.",
        activities: [
          "Build a posting rhythm",
          "Write captions and post copy",
          "Schedule and publish content",
        ],
        deliverables: [
          "Monthly content plan",
          "Post and story creatives",
          "Caption library",
        ],
        contribution:
          "Keeps the brand present and consistent while recognition builds.",
      },
      {
        title: "Community & Local Engagement",
        explanation:
          "Connect with guests, neighbours and local communities around the restaurant.",
        activities: [
          "Plan collaborations and local tie-ins",
          "Respond to comments and messages",
          "Create guest and neighbourhood content",
        ],
        deliverables: [
          "Local campaign ideas",
          "Community content series",
          "Engagement guidelines",
        ],
        contribution:
          "Strengthens the relationships that lead to repeat visits and word of mouth.",
      },
      {
        title: "Campaign Review & Optimization",
        explanation:
          "Review what was published and refine the next cycle of work.",
        activities: [
          "Review content and channel performance",
          "Collect guest feedback",
          "Adjust the plan for the next cycle",
        ],
        deliverables: [
          "Monthly review notes",
          "Revised content plan",
          "Next-cycle recommendations",
        ],
        contribution:
          "Keeps the roadmap learning from real activity instead of repeating the same plan.",
      },
    ],
    creativeIntro:
      "Creative formats we can produce for cafés and restaurants. The exact deliverables are agreed for each project, and we only show real client work in the portfolio.",
    creative: [
      {
        title: "Reels & short-form videos",
        text: "Food, chef and behind-the-counter reels planned for Instagram and social feeds.",
      },
      {
        title: "Food photography",
        text: "Menu, dish and space photography with a consistent visual style.",
      },
      {
        title: "Campaign creatives",
        text: "Launch, festival and offer creatives for social media and in-store screens.",
      },
      {
        title: "Social media content",
        text: "Post ideas, captions and visual systems built around the brand.",
      },
      {
        title: "Brand storytelling",
        text: "The story of the food, the people and the place, told across channels.",
      },
      {
        title: "Digital & menu experiences",
        text: "Landing pages and digital menus that keep the brand experience consistent.",
      },
    ],
    finalCtaText:
      "Tell us about your café, restaurant or food brand, your goals and where you want to grow. We will show you how the Restaurant Growth Blueprint can apply to your business.",
  },
  {
    slug: "real-estate",
    industryName: "Real Estate",
    blueprintName: "Real Estate Growth Blueprint",
    motifWord: "SPACE",
    homeText:
      "Project positioning, property films, lifestyle storytelling and lead-focused digital marketing.",
    connectText:
      "Have a project, development or property brand? Tell us what you are selling and who you need to reach.",
    heroLines: ["Spaces that", "sell the", "lifestyle."],
    heroIntro:
      "Property buyers choose a lifestyle before they choose a floor plan. We help real estate brands shape the story, the visuals and the campaigns that make a project worth a closer look.",
    posterWord: "SPACE",
    approachTitleLines: ["Positioning", "people can feel."],
    approachIntro:
      "Real estate marketing needs to make a location, a space and a future feel real. We connect project positioning, property visuals and lead-focused campaigns around one clear story.",
    approachItems: [
      {
        title: "Project positioning & identity",
        text: "Clear positioning and visual identity for projects, developers and property brands.",
      },
      {
        title: "Property photography & walkthrough films",
        text: "Photography and walkthrough films that show spaces, light and detail.",
      },
      {
        title: "Location & lifestyle storytelling",
        text: "Content that places the property in the context of the neighbourhood and the life it offers.",
      },
      {
        title: "Lead-focused digital campaigns",
        text: "Landing pages, social campaigns and advertising built around enquiries.",
      },
    ],
    promoHeadlineLines: [
      "Make Your Next Project",
      "the Address",
      "Buyers Remember.",
    ],
    promoText:
      "Discover how project positioning, property films, lifestyle storytelling and lead-focused digital campaigns can help buyers see the value of your project.",
    workIntro:
      "Genuine SKILLDIA client projects in real estate are added here when they are ready to share. We do not present concept work as client work.",
    businesses: [
      { id: "chordia-builders", name: "Chordia Builders", industry: "Real Estate", logo: null, coverImage: null, projectUrl: null, description: null },
      { id: "upasna-group", name: "Upasna Group", industry: "Real Estate", logo: null, coverImage: null, projectUrl: null, description: null },
      { id: "chart-group", name: "Chart Group", industry: "Real Estate", logo: null, coverImage: null, projectUrl: null, description: null },
    ],
    blueprintIntro:
      "A seven-phase framework for presenting property with clarity and following through to the enquiry. It connects project positioning, property visuals, location storytelling and lead generation.",
    challengesIntro:
      "Real estate buyers compare many projects before they visit one. These are the common gaps that make a project easier to scroll past.",
    challenges: [
      {
        title: "Projects that look alike",
        text: "Similar renders, similar language and similar offers make it hard for buyers to tell projects apart.",
      },
      {
        title: "An incomplete project story",
        text: "Location, lifestyle and long-term value are often reduced to a floor plan and a price.",
      },
      {
        title: "Weak visual assets",
        text: "Poor light, limited angles and static images do not help buyers picture the space.",
      },
      {
        title: "Leads that go cold",
        text: "Enquiries arrive without a clear follow-up path, so interest fades before a site visit.",
      },
    ],
    roadmapIntro:
      "Our recommended sequence for real estate: seven phases that move from project understanding to a more useful enquiry pipeline. It is a guide, not a promise of sales results.",
    roadmap: [
      {
        title: "Project & Market Discovery",
        explanation:
          "Understand the project, location, buyer profiles and competing supply.",
        activities: [
          "Site and location review",
          "Buyer and competitor research",
          "Pricing and market context review",
        ],
        deliverables: [
          "Discovery brief",
          "Buyer persona notes",
          "Project audit",
        ],
        contribution:
          "Sets a factual base for positioning and campaign decisions.",
      },
      {
        title: "Property Positioning",
        explanation:
          "Define the project's distinctive place and the buyer it is speaking to.",
        activities: [
          "Define the core proposition",
          "Shape the project story",
          "Set the visual direction",
        ],
        deliverables: [
          "Positioning statement",
          "Project narrative",
          "Visual direction board",
        ],
        contribution:
          "Gives sales, design and marketing one shared story.",
      },
      {
        title: "Property Photography & Walkthrough Films",
        explanation:
          "Show the space, light, finishes and lifestyle in their best form.",
        activities: [
          "Plan shots around key spaces",
          "Photograph interiors, exteriors and amenities",
          "Film walkthrough and amenity footage",
        ],
        deliverables: [
          "Property photo set",
          "Walkthrough film",
          "Amenity and lifestyle visuals",
        ],
        contribution:
          "Turns plans and spaces into something buyers can picture.",
      },
      {
        title: "Location & Lifestyle Storytelling",
        explanation:
          "Connect the property to its neighbourhood and the life it offers.",
        activities: [
          "Map nearby landmarks and amenities",
          "Develop lifestyle content themes",
          "Create location-based stories",
        ],
        deliverables: [
          "Neighbourhood guide content",
          "Lifestyle campaign creatives",
          "Location reels",
        ],
        contribution:
          "Helps buyers understand the value of the location, not only the unit.",
      },
      {
        title: "Digital Campaigns & Lead Generation",
        explanation:
          "Reach the right buyers with coordinated digital campaigns.",
        activities: [
          "Plan channel-specific campaigns",
          "Build lead forms and landing pages",
          "Run targeted social and search ads",
        ],
        deliverables: [
          "Campaign creatives",
          "Landing page",
          "Lead capture plan",
        ],
        contribution:
          "Connects the project story to measurable buyer enquiries.",
      },
      {
        title: "Lead Nurturing",
        explanation:
          "Follow up with interested buyers through useful, consistent communication.",
        activities: [
          "Build email and message follow-up flows",
          "Share project updates and visit reminders",
          "Create remarketing audiences",
        ],
        deliverables: [
          "Follow-up copy",
          "Email and message templates",
          "Remarketing creatives",
        ],
        contribution:
          "Keeps warm leads engaged until they are ready for a sales conversation.",
      },
      {
        title: "Campaign Optimization",
        explanation:
          "Review results, learn, and improve the next campaign cycle.",
        activities: [
          "Review campaign and lead data",
          "Test new creatives and audiences",
          "Refine the media and content plan",
        ],
        deliverables: [
          "Performance review",
          "Optimised creative set",
          "Next-cycle plan",
        ],
        contribution:
          "Improves efficiency by focusing spend on what performs.",
      },
    ],
    creativeIntro:
      "Creative formats we can produce for real estate projects. Deliverables are scoped per project, and real client work is added only when available.",
    creative: [
      {
        title: "Property photography",
        text: "Interiors, exteriors, amenities and detail photography for listings and campaigns.",
      },
      {
        title: "Walkthrough & cinematic films",
        text: "Films that guide buyers through the space and the experience of living there.",
      },
      {
        title: "Location & lifestyle content",
        text: "Neighbourhood guides, reels and social content around the life the project offers.",
      },
      {
        title: "Campaign creatives",
        text: "Launch and lead-generation creatives for social, search and digital placements.",
      },
      {
        title: "Landing pages",
        text: "Project pages built to present the story clearly and capture enquiries.",
      },
      {
        title: "Brand storytelling",
        text: "Developer and project narratives that connect the space, place and buyer.",
      },
    ],
    finalCtaText:
      "Tell us about your project, the buyers you need to reach and the next milestone. We will show you how the Real Estate Growth Blueprint can apply to your work.",
  },
  {
    slug: "fashion",
    industryName: "Fashion",
    blueprintName: "Fashion Growth Blueprint",
    motifWord: "STYLE",
    homeText:
      "Collection positioning, fashion photography, campaign films and social content for labels.",
    connectText:
      "Have a label, collection or fashion brand? Tell us about the next drop and the audience you want to reach.",
    heroLines: ["Collections", "with something", "to say."],
    heroIntro:
      "Fashion moves fast, and attention is earned by more than a product photo. We help labels build a clear visual point of view across collections, campaigns and social content.",
    posterWord: "STYLE",
    approachTitleLines: ["A point of view,", "not just looks."],
    approachIntro:
      "We connect collection thinking, fashion imagery and social storytelling so a label feels consistent from the first campaign image to the last post.",
    approachItems: [
      {
        title: "Collection positioning",
        text: "A clear idea and visual direction for each collection or label.",
      },
      {
        title: "Fashion photography & model shoots",
        text: "Editorial photography and model shoots that set the tone.",
      },
      {
        title: "Collection films & reels",
        text: "Short films and reels for launches, drops and social feeds.",
      },
      {
        title: "Social campaigns & lookbooks",
        text: "Campaign creatives and lookbook content for digital channels.",
      },
    ],
    promoHeadlineLines: [
      "Make Your Collection",
      "the One Everyone",
      "Wants to Wear.",
    ],
    promoText:
      "Discover how collection positioning, fashion photography, campaign films and social storytelling can help your label build a distinct point of view.",
    workIntro:
      "Genuine SKILLDIA client projects in fashion are added here when they are ready to share. Concept directions are never presented as client work.",
    businesses: [
      { id: "jaipur-pink", name: "Jaipur Pink", industry: "Fashion", logo: null, coverImage: null, projectUrl: null, description: null },
      { id: "house-of-armuse", name: "House of Armuse", industry: "Fashion", logo: null, coverImage: null, projectUrl: null, description: null },
      { id: "the-raghu-villa-jaipur", name: "The Raghu Villa Jaipur", industry: "Fashion", logo: null, coverImage: null, projectUrl: null, description: null },
    ],
    blueprintIntro:
      "A seven-phase framework for turning a collection into a clear campaign. It connects brand discovery, collection positioning, image-making, film and social distribution.",
    challengesIntro:
      "Fashion audiences scroll quickly and remember what looks distinct. These are the common gaps that make a collection harder to notice.",
    challenges: [
      {
        title: "Collections without a clear idea",
        text: "Beautiful garments can get lost when the campaign has no strong point of view behind them.",
      },
      {
        title: "Inconsistent visual language",
        text: "Each shoot or post follows a different look, so the label is harder to recognise.",
      },
      {
        title: "Product images without desire",
        text: "Flat product shots show the item but do not show how it feels to wear or own.",
      },
      {
        title: "A launch without momentum",
        text: "A drop gets a single post instead of a planned run of content and campaign touchpoints.",
      },
    ],
    roadmapIntro:
      "Our recommended sequence for fashion: seven phases from brand discovery to campaign review. It is a guide for building a collection narrative, not a guarantee of sales.",
    roadmap: [
      {
        title: "Brand Discovery",
        explanation:
          "Understand the label, its audience, its collection rhythm and its visual codes.",
        activities: [
          "Brand and collection audit",
          "Audience and competitor research",
          "Review past campaign content",
        ],
        deliverables: [
          "Discovery brief",
          "Audience profile",
          "Brand audit summary",
        ],
        contribution:
          "Creates the reference point for every collection and campaign decision.",
      },
      {
        title: "Collection Positioning",
        explanation:
          "Define the idea, mood and audience for the collection.",
        activities: [
          "Define the collection story",
          "Set the mood and visual direction",
          "Agree the key campaign messages",
        ],
        deliverables: [
          "Positioning note",
          "Moodboard",
          "Collection messaging",
        ],
        contribution:
          "Aligns the shoot, film and social plan around one clear idea.",
      },
      {
        title: "Fashion Photography & Model Shoots",
        explanation:
          "Produce editorial images that set the tone for the label.",
        activities: [
          "Plan shot list and styling",
          "Shoot models, garments and details",
          "Select and edit the final images",
        ],
        deliverables: [
          "Editorial photo set",
          "Lookbook images",
          "Detail and flat-lay imagery",
        ],
        contribution:
          "Creates the hero assets for campaigns, social and product pages.",
      },
      {
        title: "Collection Films & Reels",
        explanation:
          "Bring the collection to life through motion.",
        activities: [
          "Plan reel and film concepts",
          "Shoot studio and location footage",
          "Edit for multiple social formats",
        ],
        deliverables: [
          "Campaign film",
          "Reel batch",
          "Behind-the-scenes content",
        ],
        contribution:
          "Extends the life of the shoot across launches and social feeds.",
      },
      {
        title: "Social Media Campaigns",
        explanation:
          "Launch the collection across channels with a consistent plan.",
        activities: [
          "Build the launch calendar",
          "Create campaign creatives and captions",
          "Coordinate the content rollout",
        ],
        deliverables: [
          "Campaign creatives",
          "Launch calendar",
          "Post and story content",
        ],
        contribution:
          "Gives the collection a coordinated launch moment instead of scattered posts.",
      },
      {
        title: "Audience Engagement",
        explanation:
          "Build conversation and connection with followers and customers.",
        activities: [
          "Plan interactive content",
          "Create community and UGC prompts",
          "Respond to comments and messages",
        ],
        deliverables: [
          "Engagement content series",
          "Community guidelines",
          "Creator collaboration briefs",
        ],
        contribution:
          "Turns audience attention into a stronger ongoing relationship.",
      },
      {
        title: "Performance Review",
        explanation:
          "Review the campaign and refine the next collection plan.",
        activities: [
          "Review content and campaign performance",
          "Gather audience and team feedback",
          "Refine the next collection plan",
        ],
        deliverables: [
          "Review notes",
          "Revised content calendar",
          "Next-collection recommendations",
        ],
        contribution:
          "Makes each collection launch more informed than the last.",
      },
    ],
    creativeIntro:
      "Creative formats we can produce for fashion labels. Exact deliverables are scoped per project, and only real client work appears in the portfolio.",
    creative: [
      {
        title: "Fashion photography & model shoots",
        text: "Editorial, lookbook and model photography with a defined visual direction.",
      },
      {
        title: "Collection films & reels",
        text: "Short films and reels for launches, drops and social channels.",
      },
      {
        title: "Campaign creatives",
        text: "Launch and seasonal campaign visuals built around the collection idea.",
      },
      {
        title: "Social media content",
        text: "Posts, stories and short-form content planned around the label's voice.",
      },
      {
        title: "Brand storytelling",
        text: "The story behind the label, the collection and the people who make it.",
      },
      {
        title: "Digital lookbooks",
        text: "Lookbook layouts and web visuals that carry the campaign onto digital channels.",
      },
    ],
    finalCtaText:
      "Tell us about your label, your next collection and the audience you want to reach. We will show you how the Fashion Growth Blueprint can apply to your brand.",
  },
  {
    slug: "automobiles",
    industryName: "Automobiles",
    blueprintName: "Automobile Growth Blueprint",
    motifWord: "DRIVE",
    homeText:
      "Vehicle photography, cinematic films, launch campaigns and enquiry-focused marketing.",
    connectText:
      "Have a dealership, vehicle brand or launch coming up? Tell us about the models and buyers you need to reach.",
    heroLines: ["Machines", "that move", "people."],
    heroIntro:
      "A vehicle is bought with the eyes before it is driven. We help dealerships and automotive brands present design, detail and performance through strong visuals and focused campaigns.",
    posterWord: "DRIVE",
    approachTitleLines: ["Attention", "that moves."],
    approachIntro:
      "We connect vehicle positioning, automotive visuals and enquiry-focused marketing so a model or dealership has a clear reason to be noticed.",
    approachItems: [
      {
        title: "Dealership & vehicle positioning",
        text: "Clear positioning for dealerships, models and current offers.",
      },
      {
        title: "Vehicle photography & cinematic films",
        text: "Photography and films that show design, detail and performance.",
      },
      {
        title: "Feature reels & launch campaigns",
        text: "Reels and launch creatives for new arrivals and offers.",
      },
      {
        title: "Enquiry campaigns",
        text: "Social campaigns and landing pages focused on test drives and enquiries.",
      },
    ],
    promoHeadlineLines: [
      "Make Every Vehicle",
      "Impossible",
      "to Ignore.",
    ],
    promoText:
      "Explore how vehicle positioning, cinematic films, launch campaigns and enquiry-focused marketing can help your dealership reach the right buyers.",
    workIntro:
      "Genuine SKILLDIA client projects in automobiles are added here when they are ready to share. We do not invent dealership work or results.",
    blueprintIntro:
      "A seven-phase framework for presenting vehicles with clarity and turning interest into enquiries. It connects dealership discovery, model positioning, vehicle visuals and launch campaigns.",
    challengesIntro:
      "Vehicle buyers compare models, offers and showrooms online before they visit. These are the common gaps that make a dealership easier to skip.",
    challenges: [
      {
        title: "Showrooms that look the same",
        text: "Shared manufacturer assets and similar offers make it hard for one dealership to stand apart.",
      },
      {
        title: "Specs without a story",
        text: "Feature lists explain the vehicle but do not show how it looks, feels or fits a life.",
      },
      {
        title: "Weak vehicle visuals",
        text: "Poor light, cluttered backgrounds and limited angles do not do justice to the vehicle.",
      },
      {
        title: "Enquiries without follow-through",
        text: "Interest arrives without a clear path to a test drive or a useful conversation.",
      },
    ],
    roadmapIntro:
      "Our recommended sequence for automobiles: seven phases from dealership discovery to campaign review. It is a guide, not a promise of sales figures.",
    roadmap: [
      {
        title: "Dealership & Audience Discovery",
        explanation:
          "Understand the dealership, its models, buyers and local competition.",
        activities: [
          "Review models and current offers",
          "Research local buyers and competitors",
          "Audit existing content and channels",
        ],
        deliverables: [
          "Discovery brief",
          "Buyer profiles",
          "Dealership audit",
        ],
        contribution:
          "Creates the base for positioning the dealership and its vehicles.",
      },
      {
        title: "Vehicle Positioning",
        explanation:
          "Define a clear place for the dealership, models and offers.",
        activities: [
          "Define the model and offer proposition",
          "Shape the key messages",
          "Set the visual direction",
        ],
        deliverables: [
          "Positioning note",
          "Model messaging",
          "Visual direction",
        ],
        contribution:
          "Aligns sales, content and campaigns around one clear promise.",
      },
      {
        title: "Vehicle Photography & Cinematic Films",
        explanation:
          "Show design, detail and performance in their best light.",
        activities: [
          "Plan shot lists for each model",
          "Photograph exterior, interior and details",
          "Film cinematic and driving footage",
        ],
        deliverables: [
          "Vehicle photo set",
          "Cinematic film",
          "Detail and feature assets",
        ],
        contribution:
          "Turns specifications into something a buyer can desire.",
      },
      {
        title: "Feature Reels & Launch Campaigns",
        explanation:
          "Create short content around features, arrivals and launches.",
        activities: [
          "Plan feature-led reel ideas",
          "Shoot and edit short-form video",
          "Create launch campaign assets",
        ],
        deliverables: [
          "Feature reels",
          "Launch creatives",
          "Launch content plan",
        ],
        contribution:
          "Gives every new arrival or offer a focused moment of attention.",
      },
      {
        title: "Social Media Distribution",
        explanation:
          "Publish vehicle and offer content with a consistent rhythm.",
        activities: [
          "Build a monthly content plan",
          "Write captions and offer copy",
          "Schedule posts and stories",
        ],
        deliverables: [
          "Content calendar",
          "Social creatives",
          "Caption library",
        ],
        contribution:
          "Keeps the dealership visible between major launches.",
      },
      {
        title: "Enquiry Campaigns",
        explanation:
          "Turn attention into test-drive and enquiry actions.",
        activities: [
          "Plan enquiry-focused ads",
          "Build landing pages and forms",
          "Create remarketing audiences",
        ],
        deliverables: [
          "Lead-gen creatives",
          "Landing page",
          "Follow-up message templates",
        ],
        contribution:
          "Connects the campaign to a clear next step for the buyer.",
      },
      {
        title: "Performance Review",
        explanation:
          "Review campaign and enquiry performance and refine the plan.",
        activities: [
          "Review campaign and lead data",
          "Test new creatives and audiences",
          "Refine the media plan",
        ],
        deliverables: [
          "Performance review",
          "Revised creative set",
          "Next-cycle recommendations",
        ],
        contribution:
          "Improves the next campaign using what the last one taught us.",
      },
    ],
    creativeIntro:
      "Creative formats we can produce for automotive brands. Deliverables are scoped per dealership or launch, and only real work is shown as client work.",
    creative: [
      {
        title: "Vehicle photography",
        text: "Exterior, interior and detail photography for models, offers and listings.",
      },
      {
        title: "Cinematic films",
        text: "Films that show design, movement and the feeling of the drive.",
      },
      {
        title: "Feature reels & launch campaigns",
        text: "Short-form content for new arrivals, features and seasonal offers.",
      },
      {
        title: "Social media creatives",
        text: "Offer-led posts, stories and campaign visuals for social channels.",
      },
      {
        title: "Enquiry landing pages",
        text: "Pages built to present the vehicle and capture test-drive enquiries.",
      },
      {
        title: "Brand storytelling",
        text: "The story of the dealership, its people and its relationship with drivers.",
      },
    ],
    finalCtaText:
      "Tell us about your dealership, the models you want to move and the buyers you need to reach. We will show you how the Automobile Growth Blueprint can apply.",
  },
  {
    slug: "hospitality",
    industryName: "Hotels & Hospitality",
    blueprintName: "Hospitality Growth Blueprint",
    motifWord: "STAY",
    homeText:
      "Hospitality branding, experience films, social content and booking-focused campaigns.",
    connectText:
      "Have a hotel, resort or hospitality brand? Tell us about the property, the guest and the next season.",
    heroLines: ["Stays", "people want", "to return to."],
    heroIntro:
      "Guests book a feeling as much as a room. We help hotels and hospitality brands show the experience, the place and the care that make a stay worth choosing.",
    posterWord: "STAY",
    approachTitleLines: ["Stays", "worth sharing."],
    approachIntro:
      "We connect hospitality positioning, property visuals, experience storytelling and booking-focused campaigns so the guest journey starts long before arrival.",
    approachItems: [
      {
        title: "Hospitality brand positioning",
        text: "A clear identity and story for hotels, resorts and stay brands.",
      },
      {
        title: "Property & experience photography",
        text: "Photography of rooms, food, spaces and guest experiences.",
      },
      {
        title: "Cinematic experience films",
        text: "Films and reels that show what a stay feels like.",
      },
      {
        title: "Booking-focused campaigns",
        text: "Social and digital campaigns built around direct bookings.",
      },
    ],
    promoHeadlineLines: [
      "Make Your Property",
      "the Stay Guests",
      "Return To.",
    ],
    promoText:
      "Learn how hospitality branding, experience films, social content and booking-focused marketing can help your property stand out to the right guests.",
    workIntro:
      "Genuine SKILLDIA client projects in hotels and hospitality are added here when they are ready to share. Concept work is kept separate.",
    blueprintIntro:
      "A seven-phase framework for presenting a property and turning interest into bookings. It connects guest experience discovery, positioning, property visuals and booking-focused marketing.",
    challengesIntro:
      "Guests compare stays across many platforms before they book. These are the common gaps that make a property harder to choose.",
    challenges: [
      {
        title: "A property that looks like a listing",
        text: "Standard room photos show the space but not the experience, service or sense of place.",
      },
      {
        title: "Scattered guest storytelling",
        text: "Dining, rooms, activities and local experiences are promoted separately instead of as one stay.",
      },
      {
        title: "Content that stops after the shoot",
        text: "A single photo or film library is reused without a plan for social and seasonal content.",
      },
      {
        title: "Interest without direct bookings",
        text: "Guests discover the property on social but are not guided to a clear booking action.",
      },
    ],
    roadmapIntro:
      "Our recommended sequence for hotels and hospitality: seven phases from guest experience discovery to performance review. It is a guide, not a guarantee of occupancy.",
    roadmap: [
      {
        title: "Property & Guest Experience Discovery",
        explanation:
          "Understand the property, the guest journey and what makes a stay distinctive.",
        activities: [
          "Property and experience review",
          "Guest and competitor research",
          "Audit current content and booking touchpoints",
        ],
        deliverables: [
          "Discovery brief",
          "Guest profile notes",
          "Experience audit",
        ],
        contribution:
          "Creates a shared understanding of the experience worth selling.",
      },
      {
        title: "Hospitality Brand Positioning",
        explanation:
          "Define the property's place, guest and reason to choose it.",
        activities: [
          "Define the brand and guest promise",
          "Shape the property story",
          "Set the visual and verbal direction",
        ],
        deliverables: [
          "Positioning statement",
          "Brand story guide",
          "Visual direction",
        ],
        contribution:
          "Gives every channel one clear story about the stay.",
      },
      {
        title: "Property & Experience Photography",
        explanation:
          "Show rooms, food, spaces and details with a consistent visual style.",
        activities: [
          "Plan the property shot list",
          "Photograph rooms, dining and amenities",
          "Capture guest-experience details",
        ],
        deliverables: [
          "Property photo set",
          "Dining and amenity images",
          "Social image library",
        ],
        contribution:
          "Turns the property into a visual experience guests can imagine.",
      },
      {
        title: "Cinematic Experience Films",
        explanation:
          "Bring the feeling of a stay to life through motion.",
        activities: [
          "Plan the experience film",
          "Shoot rooms, dining and surroundings",
          "Edit films and vertical reels",
        ],
        deliverables: [
          "Experience film",
          "Reel batch",
          "Behind-the-scenes content",
        ],
        contribution:
          "Shows what a stay feels like, not only what it includes.",
      },
      {
        title: "Social Media & Campaign Distribution",
        explanation:
          "Publish the property story with a steady, coordinated rhythm.",
        activities: [
          "Build a seasonal content calendar",
          "Create campaign creatives and captions",
          "Schedule posts and stories",
        ],
        deliverables: [
          "Content calendar",
          "Campaign creatives",
          "Caption library",
        ],
        contribution:
          "Keeps the property visible across seasons and booking windows.",
      },
      {
        title: "Booking-Focused Marketing",
        explanation:
          "Guide interested guests toward a clear booking action.",
        activities: [
          "Plan booking-focused campaigns",
          "Build landing pages and offers",
          "Create remarketing audiences",
        ],
        deliverables: [
          "Booking campaign creatives",
          "Landing page",
          "Offer messaging",
        ],
        contribution:
          "Connects the property story to direct booking interest.",
      },
      {
        title: "Performance Review",
        explanation:
          "Review campaign and channel performance and refine the next season.",
        activities: [
          "Review content and campaign data",
          "Gather guest and team feedback",
          "Refine the next season's plan",
        ],
        deliverables: [
          "Performance review",
          "Revised content plan",
          "Next-season recommendations",
        ],
        contribution:
          "Helps the property improve with each campaign cycle.",
      },
    ],
    creativeIntro:
      "Creative formats we can produce for hotels and hospitality brands. Deliverables are scoped per property, and only real client work is published.",
    creative: [
      {
        title: "Property photography",
        text: "Rooms, dining, amenities and details photographed with a consistent look.",
      },
      {
        title: "Experience films",
        text: "Cinematic films and reels that show the feeling of a stay.",
      },
      {
        title: "Social media content",
        text: "Seasonal posts, stories and short-form content for social channels.",
      },
      {
        title: "Campaign creatives",
        text: "Seasonal and offer-led visuals built around the property's story.",
      },
      {
        title: "Brand storytelling",
        text: "The story of the place, the people and the experience guests remember.",
      },
      {
        title: "Booking landing pages",
        text: "Pages that present the stay clearly and guide guests to book.",
      },
    ],
    finalCtaText:
      "Tell us about your property, the guests you want to attract and the season ahead. We will show you how the Hospitality Growth Blueprint can apply to your business.",
  },
  {
    slug: "fitness-wellness",
    industryName: "Fitness & Wellness",
    blueprintName: "Fitness & Wellness Growth Blueprint",
    motifWord: "MOVE",
    homeText:
      "Brand positioning, trainer content, educational reels and membership campaigns.",
    connectText:
      "Have a gym, studio or wellness brand? Tell us about your members and the next programme you want to grow.",
    heroLines: ["Strong brands.", "Stronger", "communities."],
    heroIntro:
      "Fitness and wellness brands grow on trust and consistency. We help gyms, studios and wellness businesses show their people, their space and their point of view.",
    posterWord: "MOVE",
    approachTitleLines: ["Brands people", "trust."],
    approachIntro:
      "We connect clear positioning, facility and trainer content, useful short-form video and membership campaigns so a fitness business feels credible before the first visit.",
    approachItems: [
      {
        title: "Business & audience positioning",
        text: "A clear identity for gyms, studios and wellness brands.",
      },
      {
        title: "Facility & trainer content",
        text: "Photography and video that show the space, equipment and people.",
      },
      {
        title: "Educational reels & social content",
        text: "Useful short-form content around training, wellness and routines.",
      },
      {
        title: "Membership campaigns",
        text: "Campaign creatives for memberships, challenges and launches.",
      },
    ],
    promoHeadlineLines: [
      "Make Your Studio",
      "the Place People",
      "Commit To.",
    ],
    promoText:
      "See how clear positioning, trainer content, educational reels and membership campaigns can help your fitness business build a stronger community.",
    workIntro:
      "Genuine SKILLDIA client projects in fitness and wellness are added here when they are ready to share. We do not invent memberships or results.",
    businesses: [
      { id: "anytime-fitness", name: "Anytime Fitness", industry: "Fitness & Wellness", logo: null, coverImage: null, projectUrl: null, description: null },
      { id: "alltime-healthclub-gym", name: "Alltime Healthclub Gym", industry: "Fitness & Wellness", logo: null, coverImage: null, projectUrl: null, description: null },
      { id: "yoga-peace", name: "Yoga Peace", industry: "Fitness & Wellness", logo: null, coverImage: null, projectUrl: null, description: null },
    ],
    blueprintIntro:
      "A seven-phase framework for building trust and membership interest. It connects business discovery, positioning, trainer content, education and community building.",
    challengesIntro:
      "Fitness and wellness audiences want proof of expertise and a place that feels right. These are the common gaps that make a business harder to trust.",
    challenges: [
      {
        title: "A gym that looks like any gym",
        text: "Equipment photos alone do not explain the coaching, community or approach.",
      },
      {
        title: "Expertise that stays offline",
        text: "Knowledge in the studio is not turned into useful content people can find online.",
      },
      {
        title: "Inconsistent content",
        text: "Posts switch between offers, workouts and motivation without a clear brand thread.",
      },
      {
        title: "Offers without a clear next step",
        text: "Membership campaigns attract interest but do not guide people to a trial or enquiry.",
      },
    ],
    roadmapIntro:
      "Our recommended sequence for fitness and wellness: seven phases from discovery to performance review. It is a guide for building a clearer brand, not a guarantee of sign-ups.",
    roadmap: [
      {
        title: "Business & Audience Discovery",
        explanation:
          "Understand the business, the members and the local fitness market.",
        activities: [
          "Review programmes and facilities",
          "Research members and competitors",
          "Audit current content and offers",
        ],
        deliverables: [
          "Discovery brief",
          "Member profile notes",
          "Brand audit",
        ],
        contribution:
          "Creates the base for a clearer position and content plan.",
      },
      {
        title: "Brand Positioning",
        explanation:
          "Define who the business is for and why it is the right choice.",
        activities: [
          "Define the brand promise",
          "Shape the tone and messages",
          "Set the visual direction",
        ],
        deliverables: [
          "Positioning statement",
          "Messaging guide",
          "Visual direction",
        ],
        contribution:
          "Gives every channel a consistent reason to trust the business.",
      },
      {
        title: "Facility & Trainer Content",
        explanation:
          "Show the space, equipment and people who make the experience.",
        activities: [
          "Plan facility and trainer shots",
          "Photograph spaces and sessions",
          "Film trainer introductions",
        ],
        deliverables: [
          "Facility photo set",
          "Trainer profiles",
          "Session photography",
        ],
        contribution:
          "Helps people picture the space and the people they will meet.",
      },
      {
        title: "Educational Reels",
        explanation:
          "Turn expertise into useful short-form content.",
        activities: [
          "Plan an educational reel series",
          "Film trainers and routines",
          "Edit for social formats",
        ],
        deliverables: [
          "Educational reel batch",
          "Exercise and routine clips",
          "Content calendar",
        ],
        contribution:
          "Builds credibility by showing knowledge instead of only promoting offers.",
      },
      {
        title: "Community Building",
        explanation:
          "Strengthen the relationship between the brand and its members.",
        activities: [
          "Plan member stories and challenges",
          "Create community content series",
          "Encourage useful conversations online",
        ],
        deliverables: [
          "Member story content",
          "Challenge concepts",
          "Community guidelines",
        ],
        contribution:
          "Turns a fitness business into a community people want to belong to.",
      },
      {
        title: "Membership Campaigns",
        explanation:
          "Create focused campaigns for memberships, trials and launches.",
        activities: [
          "Plan membership offers",
          "Create campaign creatives",
          "Build trial and enquiry landing pages",
        ],
        deliverables: [
          "Membership creatives",
          "Trial landing page",
          "Offer messaging",
        ],
        contribution:
          "Connects the brand story to a clear membership action.",
      },
      {
        title: "Performance Review",
        explanation:
          "Review content and campaigns and refine the next cycle.",
        activities: [
          "Review channel and campaign data",
          "Gather member and team feedback",
          "Refine the content and offer plan",
        ],
        deliverables: [
          "Performance review",
          "Revised content plan",
          "Next-cycle recommendations",
        ],
        contribution:
          "Keeps the marketing plan aligned with the community it serves.",
      },
    ],
    creativeIntro:
      "Creative formats we can produce for fitness and wellness brands. Deliverables are scoped per business, and only real client work is shown.",
    creative: [
      {
        title: "Facility & trainer content",
        text: "Photography and video of the space, equipment and coaching team.",
      },
      {
        title: "Educational reels",
        text: "Short-form videos around training, recovery and everyday wellness.",
      },
      {
        title: "Campaign creatives",
        text: "Membership, challenge and launch visuals for social channels.",
      },
      {
        title: "Social media content",
        text: "Posts, stories and member-focused content planned around the brand.",
      },
      {
        title: "Brand storytelling",
        text: "The story of the people, the place and the progress members make.",
      },
      {
        title: "Membership landing pages",
        text: "Pages that explain the offer and guide people to a trial or enquiry.",
      },
    ],
    finalCtaText:
      "Tell us about your gym, studio or wellness business, your members and your next goal. We will show you how the Fitness & Wellness Growth Blueprint can apply.",
  },
  {
    slug: "jewellery",
    industryName: "Jewellery",
    blueprintName: "Jewellery Growth Blueprint",
    motifWord: "SHINE",
    homeText:
      "Jewellery photography, product films, occasion campaigns and digital content for brands.",
    connectText:
      "Have a jewellery brand, collection or boutique? Tell us about your craft, your customer and the season ahead.",
    heroLines: ["Craft that", "deserves", "a closer look."],
    heroIntro:
      "Jewellery is bought on detail, trust and emotion. We help jewellery brands show the craft, the occasion and the feeling behind every piece.",
    posterWord: "SHINE",
    approachTitleLines: ["Craft", "made visible."],
    approachIntro:
      "We connect product positioning, fine jewellery imagery, product films and occasion-led campaigns so a brand's craft gets the attention it deserves.",
    approachItems: [
      {
        title: "Brand & product positioning",
        text: "Clear positioning for jewellery brands, collections and signature pieces.",
      },
      {
        title: "Jewellery photography",
        text: "Product photography that shows craft, detail and finish.",
      },
      {
        title: "Product films & reels",
        text: "Short films and reels that bring pieces and the making process to life.",
      },
      {
        title: "Seasonal & occasion campaigns",
        text: "Campaign creatives for weddings, festivals and gifting.",
      },
    ],
    promoHeadlineLines: [
      "Make Your Craft",
      "the Piece People",
      "Treasure.",
    ],
    promoText:
      "Discover how product positioning, fine jewellery photography, product films and occasion campaigns can help your brand's craft get the attention it deserves.",
    workIntro:
      "Genuine SKILLDIA client projects in jewellery are added here when they are ready to share. We do not invent product work or results.",
    businesses: [
      { id: "jkj-sons-jewellers", name: "JKJ & Sons Jewellers", industry: "Jewellery", logo: null, coverImage: null, projectUrl: null, description: null },
      { id: "caratlane-jewellery", name: "Caratlane Jewellery", industry: "Jewellery", logo: null, coverImage: null, projectUrl: null, description: null },
    ],
    blueprintIntro:
      "A seven-phase framework for presenting jewellery with the detail and trust it needs. It connects brand discovery, product positioning, jewellery imagery and occasion-led campaigns.",
    challengesIntro:
      "Jewellery buyers look closely before they trust a brand. These are the common gaps that make beautiful pieces harder to choose online.",
    challenges: [
      {
        title: "Detail that gets lost online",
        text: "Small-scale images and poor light hide the craft that makes a piece worth its price.",
      },
      {
        title: "Product without context",
        text: "A piece is shown alone without the occasion, styling or emotion that helps a buyer imagine wearing it.",
      },
      {
        title: "Seasonal campaigns that start late",
        text: "Festival and wedding campaigns begin too close to the occasion to build interest.",
      },
      {
        title: "Trust gaps",
        text: "Buyers want to understand the brand, the materials and the people behind the craft.",
      },
    ],
    roadmapIntro:
      "Our recommended sequence for jewellery: seven phases from brand discovery to campaign review. It is a guide, not a promise of sales.",
    roadmap: [
      {
        title: "Brand & Audience Discovery",
        explanation:
          "Understand the brand, the craft, the collections and the buyers.",
        activities: [
          "Brand and collection review",
          "Buyer and competitor research",
          "Audit current product content",
        ],
        deliverables: [
          "Discovery brief",
          "Buyer profile notes",
          "Brand audit",
        ],
        contribution:
          "Creates a clear base for positioning pieces and planning campaigns.",
      },
      {
        title: "Product Positioning",
        explanation:
          "Define what each collection or signature piece stands for.",
        activities: [
          "Define collection and product stories",
          "Shape key messages",
          "Set the visual direction",
        ],
        deliverables: [
          "Positioning notes",
          "Collection messaging",
          "Visual direction",
        ],
        contribution:
          "Gives every piece a clear reason to be chosen.",
      },
      {
        title: "Jewellery Photography",
        explanation:
          "Show craft, detail, finish and scale with clarity.",
        activities: [
          "Plan product and styled shots",
          "Photograph pieces, details and packaging",
          "Create a consistent editing style",
        ],
        deliverables: [
          "Product photo set",
          "Detail and macro imagery",
          "Styled and model images",
        ],
        contribution:
          "Gives buyers the visual proof of quality they need before they consider a purchase.",
      },
      {
        title: "Product Films & Campaigns",
        explanation:
          "Bring the jewellery and the making process to life in motion.",
        activities: [
          "Plan product film and reel ideas",
          "Shoot product, model and behind-the-scenes footage",
          "Edit for social and campaign use",
        ],
        deliverables: [
          "Product films",
          "Reel batch",
          "Behind-the-scenes content",
        ],
        contribution:
          "Adds emotion and movement to the product story.",
      },
      {
        title: "Seasonal & Occasion-Based Campaigns",
        explanation:
          "Plan campaigns around the occasions when buyers are most receptive.",
        activities: [
          "Map wedding, festival and gifting moments",
          "Create occasion-led campaign ideas",
          "Prepare campaign visuals in advance",
        ],
        deliverables: [
          "Occasion campaign creatives",
          "Festival and wedding content",
          "Gifting content ideas",
        ],
        contribution:
          "Connects the collection to the moments when people are ready to buy.",
      },
      {
        title: "Digital Distribution",
        explanation:
          "Share product and campaign content across the right digital channels.",
        activities: [
          "Build a content and campaign calendar",
          "Publish social and product content",
          "Plan remarketing and enquiry campaigns",
        ],
        deliverables: [
          "Content calendar",
          "Social creatives",
          "Campaign landing page",
        ],
        contribution:
          "Gives every piece a consistent presence across digital touchpoints.",
      },
      {
        title: "Performance Review",
        explanation:
          "Review campaign and content performance and refine the next cycle.",
        activities: [
          "Review campaign and channel data",
          "Gather customer and team feedback",
          "Refine the next seasonal plan",
        ],
        deliverables: [
          "Performance review",
          "Revised seasonal calendar",
          "Next-campaign recommendations",
        ],
        contribution:
          "Helps each occasion campaign improve on the one before it.",
      },
    ],
    creativeIntro:
      "Creative formats we can produce for jewellery brands. Deliverables are scoped per collection, and only real client work is published.",
    creative: [
      {
        title: "Jewellery photography",
        text: "Product, detail and styled photography that shows craft and finish.",
      },
      {
        title: "Product films & reels",
        text: "Short films and reels that show pieces in motion and on people.",
      },
      {
        title: "Occasion campaign creatives",
        text: "Visuals for weddings, festivals, gifting and collection launches.",
      },
      {
        title: "Social media content",
        text: "Posts, stories and short-form content built around the collections.",
      },
      {
        title: "Brand storytelling",
        text: "The story of the craft, the makers and the meaning behind the pieces.",
      },
      {
        title: "Digital lookbooks",
        text: "Lookbook and product page visuals that keep the brand experience consistent.",
      },
    ],
    finalCtaText:
      "Tell us about your jewellery brand, your collections and the occasions you want to own. We will show you how the Jewellery Growth Blueprint can apply to your business.",
  },
  {
    slug: "education",
    industryName: "Education",
    blueprintName: "Education Growth Blueprint",
    motifWord: "LEARN",
    homeText:
      "Institutional positioning, campus storytelling, student content and admission campaigns.",
    connectText:
      "Have a school, college or learning brand? Tell us about your students, programmes and next admission cycle.",
    heroLines: ["Institutions", "students", "choose first."],
    heroIntro:
      "Students and parents choose a place to learn with both head and heart. We help education brands communicate trust, campus life and opportunity with clarity.",
    posterWord: "LEARN",
    approachTitleLines: ["Clarity students", "can trust."],
    approachIntro:
      "We connect institutional positioning, campus and faculty storytelling, student experience content and admission campaigns so the right students understand what the institution offers.",
    approachItems: [
      {
        title: "Institutional positioning",
        text: "A clear identity and story for schools, colleges and learning brands.",
      },
      {
        title: "Campus & faculty storytelling",
        text: "Content that introduces the campus, faculty and facilities.",
      },
      {
        title: "Student experience content",
        text: "Stories, reels and posts that show student life and outcomes.",
      },
      {
        title: "Admission campaigns",
        text: "Campaign creatives and digital content built around admissions and enquiries.",
      },
    ],
    promoHeadlineLines: [
      "Make Your Institution",
      "the First Choice",
      "for Students.",
    ],
    promoText:
      "Explore how institutional positioning, campus storytelling, student content and admission campaigns can help your institution connect with the right students.",
    workIntro:
      "Genuine SKILLDIA client projects in education are added here when they are ready to share. Concept projects remain clearly separate.",
    blueprintIntro:
      "A seven-phase framework for helping education brands earn attention and trust through admissions. It connects institutional discovery, positioning, campus storytelling and admission campaigns.",
    challengesIntro:
      "Students and parents compare many institutions before they apply. These are the common gaps that make a good institution harder to choose.",
    challenges: [
      {
        title: "Institutions that sound alike",
        text: "Similar claims about quality and care make it hard to tell what makes one campus different.",
      },
      {
        title: "A campus that is hard to picture",
        text: "Prospectuses and websites list facilities but rarely show what student life feels like.",
      },
      {
        title: "Admission content arrives too late",
        text: "Campaigns start close to the deadline, leaving little time for students to understand the institution.",
      },
      {
        title: "Enquiries without guidance",
        text: "Interested students and parents are not given a clear next step or useful follow-up.",
      },
    ],
    roadmapIntro:
      "Our recommended sequence for education: seven phases from institutional discovery to performance review. It is a guide, not a guarantee of admissions.",
    roadmap: [
      {
        title: "Institution & Audience Discovery",
        explanation:
          "Understand the institution, its programmes, students and competitive context.",
        activities: [
          "Review programmes and facilities",
          "Research prospective students and parents",
          "Audit current communication and content",
        ],
        deliverables: [
          "Discovery brief",
          "Audience profile notes",
          "Communication audit",
        ],
        contribution:
          "Creates a shared base for positioning and admission communication.",
      },
      {
        title: "Institutional Positioning",
        explanation:
          "Define the institution's distinctive place and promise.",
        activities: [
          "Define the institutional position",
          "Shape key messages for students and parents",
          "Set the visual and verbal direction",
        ],
        deliverables: [
          "Positioning statement",
          "Messaging guide",
          "Visual direction",
        ],
        contribution:
          "Gives every department and channel one clear story to tell.",
      },
      {
        title: "Campus & Faculty Storytelling",
        explanation:
          "Introduce the campus, faculty, facilities and learning culture.",
        activities: [
          "Plan campus and faculty content",
          "Photograph and film facilities and teaching spaces",
          "Create faculty and programme stories",
        ],
        deliverables: [
          "Campus photo set",
          "Faculty profile content",
          "Facility and programme visuals",
        ],
        contribution:
          "Helps students and parents picture the place and the people they will learn from.",
      },
      {
        title: "Student Experience Content",
        explanation:
          "Show what student life, learning and outcomes look like.",
        activities: [
          "Plan student story series",
          "Film day-in-the-life and activity reels",
          "Create student and alumni features",
        ],
        deliverables: [
          "Student story content",
          "Campus reels",
          "Alumni and activity features",
        ],
        contribution:
          "Builds credibility through real student experience instead of generic claims.",
      },
      {
        title: "Admission Campaigns",
        explanation:
          "Plan and run campaigns around the admission cycle.",
        activities: [
          "Build an admission campaign calendar",
          "Create programme and deadline creatives",
          "Coordinate social and digital rollout",
        ],
        deliverables: [
          "Admission campaign creatives",
          "Programme posts and stories",
          "Campaign calendar",
        ],
        contribution:
          "Gives the admission season a clear, coordinated voice across channels.",
      },
      {
        title: "Enquiry Generation",
        explanation:
          "Guide interested students and parents to a clear next step.",
        activities: [
          "Build course and enquiry landing pages",
          "Create lead forms and follow-up messages",
          "Plan targeted admission ads",
        ],
        deliverables: [
          "Landing pages",
          "Enquiry creative set",
          "Follow-up message templates",
        ],
        contribution:
          "Connects the institution's story to useful enquiries for the admissions team.",
      },
      {
        title: "Performance Review",
        explanation:
          "Review campaign and channel performance and refine the next cycle.",
        activities: [
          "Review campaign and enquiry data",
          "Gather student and parent feedback",
          "Refine the next admission plan",
        ],
        deliverables: [
          "Performance review",
          "Revised campaign plan",
          "Next-cycle recommendations",
        ],
        contribution:
          "Helps the next admission cycle start with better information.",
      },
    ],
    creativeIntro:
      "Creative formats we can produce for schools, colleges and learning brands. Deliverables are scoped per institution, and only real client work is shown.",
    creative: [
      {
        title: "Campus & faculty content",
        text: "Photography and films that introduce the campus, facilities and teaching team.",
      },
      {
        title: "Student stories & reels",
        text: "Short-form content covering student life, activities and outcomes.",
      },
      {
        title: "Admission campaign creatives",
        text: "Programme, deadline and admission visuals for social and digital channels.",
      },
      {
        title: "Social media content",
        text: "Posts, stories and campus updates planned around the academic calendar.",
      },
      {
        title: "Brand storytelling",
        text: "The institution's mission, people and culture, told with clarity.",
      },
      {
        title: "Enquiry landing pages",
        text: "Course and admission pages that explain the next step and capture enquiries.",
      },
    ],
    finalCtaText:
      "Tell us about your institution, your programmes and the students you want to reach. We will show you how the Education Growth Blueprint can apply to your admissions.",
  },
];

export function getBlueprint(slug: string) {
  return blueprints.find((blueprint) => blueprint.slug === slug);
}

/** Real client projects related to an industry; empty when none are verified. */
export function getBlueprintClients(
  blueprint: IndustryBlueprint,
): PortfolioProject[] {
  if (!blueprint.relatedClientIndustry) return [];
  return clientProjects.filter(
    (project) =>
      project.status === "client" &&
      project.industry === blueprint.relatedClientIndustry,
  );
}

export function getBlueprintBusinesses(
  blueprint: IndustryBlueprint,
): IndustryBusiness[] {
  const fromBlueprint = (blueprint.businesses ?? []).filter(
    (business) => business.industry === blueprint.industryName,
  );
  if (!blueprint.relatedClientIndustry) return fromBlueprint;
  const fromClients = clientProjects
    .filter(
      (project) =>
        project.status === "client" &&
        project.industry === blueprint.relatedClientIndustry,
    )
    .map((project) => ({
      id: project.slug,
      name: project.name,
      industry: blueprint.industryName,
      logo: null,
      coverImage: project.coverImage,
      projectUrl: `/work/${project.slug}`,
      description: project.description,
    }));
  return [...fromClients, ...fromBlueprint];
}
