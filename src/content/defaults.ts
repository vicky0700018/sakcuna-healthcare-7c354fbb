import heroImage from "../assets/hero-manufacturing.jpg.asset.json";
import laboratoryImage from "../assets/laboratory-research.jpg.asset.json";
import chemistryImage from "../assets/medicinal-chemistry.jpg.asset.json";
import botanicalImage from "../assets/botanical-ingredients.jpg.asset.json";
import qualityImage from "../assets/quality-control.jpg.asset.json";
import productionImage from "../assets/production-line.jpg.asset.json";
import packagingImage from "../assets/packaging-handling.jpg.asset.json";
import innovationImage from "../assets/healthcare-innovation.jpg.asset.json";
import type { ContentItem, ContentState, ModuleConfig, ModuleKey } from "./types";

export const images = {
  hero: heroImage.url,
  laboratory: laboratoryImage.url,
  chemistry: chemistryImage.url,
  botanical: botanicalImage.url,
  quality: qualityImage.url,
  production: productionImage.url,
  packaging: packagingImage.url,
  innovation: innovationImage.url,
};

const base = {
  category: "Corporate",
  summary: "",
  description: "",
  image: "",
  status: "Published" as const,
  order: 1,
  fields: {},
  createdAt: "2026-08-11",
};

function item(id: string, title: string, values: Partial<ContentItem> = {}): ContentItem {
  return { ...base, id, title, ...values };
}

export const defaultContent: ContentState = {
  stats: [
    item("stat-year", "Incorporated", { category: "Verified company fact", order: 1, fields: { value: "2026", prefix: "", suffix: "" } }),
    item("stat-domains", "Core product domains", { category: "Business activity", order: 2, fields: { value: "3", prefix: "", suffix: "" } }),
    item("stat-capital", "Authorized capital", { category: "MCA registration detail", order: 3, fields: { value: "5", prefix: "₹", suffix: " lakh" } }),
    item("stat-founder", "Founder-led vision", { category: "Leadership", order: 4, fields: { value: "1", prefix: "", suffix: "" } }),
  ],
  company: [
    item("company-profile", "SAKCUNA HEALTHCARE LIMITED", {
      category: "Registered company",
      summary: "A public limited pharmaceutical manufacturing company incorporated in Thane, Maharashtra.",
      description: "SAKCUNA HEALTHCARE LIMITED is focused on the manufacture of pharmaceuticals, medicinal chemicals and botanical products. The company brings a quality-first mindset to its plans for responsible healthcare manufacturing.",
      fields: {
        cin: "U21000MR2026PLC479606",
        type: "Public Limited Company",
        industry: "Pharmaceutical Manufacturing",
        activity: "Manufacture of Pharmaceuticals, Medicinal Chemicals and Botanical Products",
        roc: "ROC Mumbai II",
        incorporation: "11 August 2026",
        capital: "₹5,00,000",
        state: "Maharashtra",
        city: "Thane",
      },
    }),
  ],
  about: [
    item("about-introduction", "A clear purpose. A responsible approach.", {
      category: "Who we are",
      order: 1,
      summary: "Building a pharmaceutical company around care, scientific discipline and long-term trust.",
      description: "SAKCUNA HEALTHCARE LIMITED was incorporated on 11 August 2026 with a focus on pharmaceuticals, medicinal chemicals and botanical products. Our corporate direction centres on thoughtful product development, structured manufacturing practices and responsible growth.",
      image: images.laboratory,
    }),
    item("about-commitment", "Our commitment to healthcare", {
      category: "Commitment",
      order: 2,
      summary: "Every decision begins with the people healthcare is meant to serve.",
      description: "We aim to build processes that prioritise consistency, careful handling, transparent communication and continual improvement. Our commitments describe the standards we work toward; they are not claims of certifications or approvals.",
      image: images.innovation,
    }),
  ],
  vision: [
    item("vision", "Our Vision", {
      category: "Purpose",
      order: 1,
      summary: "To contribute to accessible healthcare through responsible pharmaceutical manufacturing and thoughtful innovation.",
      description: "We envision a healthcare manufacturing organisation that earns confidence through consistency, scientific curiosity and an unwavering focus on quality.",
      fields: { icon: "eye" },
    }),
    item("mission", "Our Mission", {
      category: "Direction",
      order: 2,
      summary: "To develop a disciplined approach across product development, manufacturing and quality management.",
      description: "Our mission is to align people, processes and partnerships around safe handling, clear documentation, continuous learning and dependable customer relationships.",
      fields: { icon: "target" },
    }),
  ],
  expertise: [
    item("expertise-pharma", "Pharmaceutical Products", {
      category: "Product domain",
      order: 1,
      summary: "A focused approach to pharmaceutical product planning, development and manufacturing.",
      description: "Our pharmaceutical product domain is shaped around careful formulation review, process definition, documentation and product handling. Specific product portfolios can be published after internal verification.",
      image: images.production,
      fields: { icon: "pill", bullet1: "Product and process planning", bullet2: "Documentation-led workflows", bullet3: "Responsible product handling" },
    }),
    item("expertise-chemicals", "Medicinal Chemicals", {
      category: "Product domain",
      order: 2,
      summary: "Scientific discipline for medicinal chemical development and process thinking.",
      description: "Our medicinal chemistry focus covers raw material understanding, controlled process design, analytical review and traceable documentation, without asserting unverified laboratory or manufacturing credentials.",
      image: images.chemistry,
      fields: { icon: "flask", bullet1: "Material understanding", bullet2: "Process development approach", bullet3: "Analytical review planning" },
    }),
    item("expertise-botanical", "Botanical Products", {
      category: "Product domain",
      order: 3,
      summary: "Thoughtful handling of botanical ingredients with attention to identity and consistency.",
      description: "Our botanical product approach brings together ingredient evaluation, supplier review, controlled handling and documentation. It respects the variability of natural materials and the need for consistent processes.",
      image: images.botanical,
      fields: { icon: "leaf", bullet1: "Botanical ingredient evaluation", bullet2: "Supplier and material review", bullet3: "Controlled handling approach" },
    }),
    item("expertise-manufacturing", "Pharmaceutical Manufacturing", {
      category: "Capability",
      order: 4,
      summary: "Structured workflows designed around control, traceability and continual improvement.",
      description: "Our manufacturing philosophy connects material receipt, production, in-process checks, packaging and record review into one clearly defined operational flow.",
      image: images.hero,
      fields: { icon: "factory", bullet1: "Defined production stages", bullet2: "In-process review points", bullet3: "Traceable batch documentation" },
    }),
    item("expertise-development", "Product Development", {
      category: "Capability",
      order: 5,
      summary: "From early product intent to a documented, repeatable development pathway.",
      description: "We approach product development as a connected cycle of requirement definition, material review, process planning, evaluation and refinement.",
      image: images.laboratory,
      fields: { icon: "research", bullet1: "Requirement definition", bullet2: "Formulation and process review", bullet3: "Evaluation and refinement" },
    }),
    item("expertise-quality", "Quality Assurance", {
      category: "Capability",
      order: 6,
      summary: "A quality mindset embedded in each stage rather than added at the end.",
      description: "Our quality assurance philosophy emphasises clear responsibilities, documented review points, deviation awareness and continuous improvement. Certifications are displayed only when verified and entered by an administrator.",
      image: images.quality,
      fields: { icon: "shield", bullet1: "Documented quality planning", bullet2: "Review and release philosophy", bullet3: "Continuous improvement mindset" },
    }),
  ],
  manufacturing: [
    item("process-material", "Raw Material Management", { category: "01 • Material control", order: 1, summary: "A planned receiving and review workflow for ingredients and packaging materials.", description: "Define approved supplier information, receiving checks, material identification, status labelling and controlled storage requirements.", image: images.botanical, fields: { step: "01" } }),
    item("process-dispensing", "Dispensing & Preparation", { category: "02 • Preparation", order: 2, summary: "Clear instructions and verification points before production begins.", description: "Plan material issuance, quantity verification, equipment readiness and line clearance through documented checks.", image: images.chemistry, fields: { step: "02" } }),
    item("process-production", "Production Workflow", { category: "03 • Manufacturing", order: 3, summary: "A structured sequence with defined process parameters and in-process observations.", description: "Document each production stage, responsible role, critical observation and reconciliation point for a consistent operating approach.", image: images.production, fields: { step: "03" } }),
    item("process-qc", "Quality Control Review", { category: "04 • Evaluation", order: 4, summary: "Sampling and evaluation planning connected to clear acceptance criteria.", description: "Establish sample identity, test records, result review and disposition decisions within a traceable quality workflow.", image: images.quality, fields: { step: "04" } }),
    item("process-packaging", "Packaging & Product Handling", { category: "05 • Protection", order: 5, summary: "Careful packaging and handling designed to protect product identity and integrity.", description: "Plan packaging material verification, line checks, label reconciliation and final handling requirements.", image: images.packaging, fields: { step: "05" } }),
    item("process-release", "Documentation & Release", { category: "06 • Review", order: 6, summary: "A final record-review philosophy before product disposition.", description: "Bring production and quality records together for completeness review, discrepancy resolution and authorised disposition.", image: images.laboratory, fields: { step: "06" } }),
  ],
  quality: [
    item("quality-control", "Quality control at every decision point", { category: "Quality approach", order: 1, summary: "Define what to check, when to check it and who reviews the outcome.", description: "Our quality approach connects material controls, process observations, laboratory evaluation and documentation review. It is a forward-looking operating philosophy, not a claim of accredited facilities.", image: images.quality, fields: { icon: "shield" } }),
    item("quality-safety", "Safety and compliance philosophy", { category: "Responsibility", order: 2, summary: "Promote clear responsibilities, careful handling and transparent records.", description: "We intend to align operating procedures with applicable requirements as the business develops. No licence, certification or government approval is implied on this website unless separately verified and published.", image: images.innovation, fields: { icon: "check" } }),
    item("quality-credentials", "Verified credentials", { category: "Editable information", order: 3, summary: "Credential information will be published here after verification.", description: "No certifications, manufacturing licences, WHO-GMP approvals, ISO certificates, government approvals or laboratory accreditations are currently claimed.", image: "", fields: { icon: "file" } }),
  ],
  leadership: [
    item("leader-anubhav", "ANUBHAV DUBEY", {
      category: "Director & Founder",
      order: 1,
      summary: "Leading SAKCUNA Healthcare with a focus on responsible growth, scientific thinking and long-term trust.",
      description: "Anubhav Dubey is the Director and Founder of SAKCUNA HEALTHCARE LIMITED. He guides the company's founding vision across pharmaceuticals, medicinal chemicals and botanical products, with an emphasis on building clear processes and meaningful healthcare partnerships.",
      image: "",
      fields: {
        role: "Director & Founder",
        email: "ANUBHAV.DUBEY121@GMAIL.COM",
        quote: "Build with purpose. Work with discipline. Earn trust through every decision.",
        vision: "His vision is to shape a healthcare organisation that combines scientific curiosity with responsible operations and transparent relationships.",
        profile: "As founder, Anubhav sets the company's strategic direction and champions a culture of quality awareness, learning and continuous improvement.",
      },
    }),
  ],
  hero: [
    item("home-hero", "Advancing Healthcare Through Pharmaceutical Innovation", {
      category: "Homepage hero",
      summary: "Pharmaceutical manufacturing • Thane, Maharashtra",
      description: "A quality-focused corporate vision across pharmaceuticals, medicinal chemicals and botanical products—built around scientific thinking, responsible processes and trusted partnerships.",
      image: images.hero,
      fields: { eyebrow: "SAKCUNA HEALTHCARE LIMITED", primaryCta: "Explore Our Expertise", secondaryCta: "Contact Our Team", note: "Incorporated 11 August 2026 • Public Limited Company" },
    }),
  ],
  gallery: [
    item("gallery-production", "Pharmaceutical production", { category: "Manufacturing", order: 1, summary: "Representative pharmaceutical manufacturing imagery", image: images.production }),
    item("gallery-laboratory", "Laboratory research", { category: "Research", order: 2, summary: "Representative laboratory research imagery", image: images.laboratory }),
    item("gallery-botanical", "Botanical ingredients", { category: "Botanicals", order: 3, summary: "Representative botanical ingredient imagery", image: images.botanical }),
    item("gallery-quality", "Quality control", { category: "Quality", order: 4, summary: "Representative quality control imagery", image: images.quality }),
    item("gallery-chemistry", "Medicinal chemistry", { category: "Chemistry", order: 5, summary: "Representative medicinal chemistry imagery", image: images.chemistry }),
    item("gallery-packaging", "Product handling", { category: "Packaging", order: 6, summary: "Representative packaging imagery", image: images.packaging }),
    item("gallery-innovation", "Healthcare innovation", { category: "Innovation", order: 7, summary: "Representative healthcare innovation imagery", image: images.innovation }),
    item("gallery-cleanroom", "Controlled manufacturing", { category: "Manufacturing", order: 8, summary: "Representative cleanroom imagery", image: images.hero }),
  ],
  contact: [
    item("contact-details", "Contact SAKCUNA Healthcare", {
      category: "Business enquiries",
      summary: "Connect with our team to discuss pharmaceutical manufacturing, product development and business partnerships.",
      description: "We welcome professional enquiries and aim to understand every requirement with clarity and care.",
      fields: {
        company: "SAKCUNA HEALTHCARE LIMITED",
        location: "Thane, Maharashtra",
        phone: "+91 72680 18664",
        phoneRaw: "+917268018664",
        whatsapp: "917268018664",
        email: "sakcunahealthcareltd@gmail.com",
        director: "ANUBHAV DUBEY",
        directorEmail: "ANUBHAV.DUBEY121@GMAIL.COM",
        mapUrl: "https://www.google.com/maps/search/?api=1&query=Thane%2C+Maharashtra",
      },
    }),
  ],
  social: [
    item("social-links", "Social media links", {
      category: "Public channels",
      summary: "Add only verified company social profiles. Empty links are not shown in the footer.",
      fields: { instagram: "", linkedin: "", facebook: "", x: "", whatsapp: "917268018664" },
    }),
  ],
  enquiries: [],
  testimonials: [],
  seo: [
    item("seo-home", "Home", { category: "/", fields: { path: "/", metaTitle: "SAKCUNA Healthcare | Pharmaceutical Manufacturing", metaDescription: "SAKCUNA HEALTHCARE LIMITED — a pharmaceutical manufacturing company focused on pharmaceuticals, medicinal chemicals and botanical products in Thane, Maharashtra." } }),
    item("seo-about", "About Us", { category: "/about", fields: { path: "/about", metaTitle: "About SAKCUNA Healthcare | Company & Vision", metaDescription: "Learn about SAKCUNA HEALTHCARE LIMITED, our incorporation, vision, mission and commitment to responsible healthcare manufacturing." } }),
    item("seo-expertise", "Our Expertise", { category: "/expertise", fields: { path: "/expertise", metaTitle: "Our Expertise | SAKCUNA Healthcare", metaDescription: "Explore our approach to pharmaceutical products, medicinal chemicals, botanical products, manufacturing, development and quality." } }),
    item("seo-manufacturing", "Manufacturing & Quality", { category: "/manufacturing-quality", fields: { path: "/manufacturing-quality", metaTitle: "Manufacturing & Quality | SAKCUNA Healthcare", metaDescription: "Discover SAKCUNA Healthcare's manufacturing workflow, material management, quality control and safety philosophy." } }),
    item("seo-leadership", "Leadership", { category: "/leadership", fields: { path: "/leadership", metaTitle: "Leadership | SAKCUNA Healthcare", metaDescription: "Meet Anubhav Dubey, Director and Founder of SAKCUNA HEALTHCARE LIMITED, and discover the company's founding vision." } }),
    item("seo-contact", "Contact Us", { category: "/contact", fields: { path: "/contact", metaTitle: "Contact SAKCUNA Healthcare | Thane, Maharashtra", metaDescription: "Contact SAKCUNA HEALTHCARE LIMITED in Thane, Maharashtra for pharmaceutical manufacturing and business enquiries." } }),
  ],
  settings: [
    item("website-settings", "Website settings", {
      category: "Global",
      summary: "Core public website labels and display preferences.",
      fields: { siteName: "SAKCUNA HEALTHCARE LIMITED", shortName: "SAKCUNA", tagline: "Science. Quality. Care.", footerCredit: "Designed and development by SOSynch Ai Tech", instagramNotice: "Our verified Instagram link will be available soon." },
    }),
  ],
};

export const moduleConfigs: Record<ModuleKey, ModuleConfig> = {
  stats: { key: "stats", label: "Dashboard statistics", singular: "statistic", description: "Verified figures and corporate highlights shown on the home page.", fields: [{ key: "value", label: "Numeric value", type: "number" }, { key: "prefix", label: "Prefix" }, { key: "suffix", label: "Suffix" }] },
  company: { key: "company", label: "Company information", singular: "company record", description: "Registration, corporate identity and business activity.", fields: [{ key: "cin", label: "CIN" }, { key: "type", label: "Company type" }, { key: "industry", label: "Industry" }, { key: "activity", label: "Business activity", type: "textarea" }, { key: "roc", label: "ROC" }, { key: "incorporation", label: "Incorporation date" }, { key: "capital", label: "Authorized capital" }, { key: "state", label: "Registered state" }, { key: "city", label: "Registered city" }] },
  about: { key: "about", label: "About Us content", singular: "about section", description: "Company story, background and healthcare commitment.", fields: [] },
  vision: { key: "vision", label: "Vision & Mission", singular: "vision or mission", description: "Purpose, direction and corporate commitments.", fields: [{ key: "icon", label: "Icon name", placeholder: "eye, target, check" }] },
  expertise: { key: "expertise", label: "Services & Expertise", singular: "expertise area", description: "Product domains and professional capabilities.", fields: [{ key: "icon", label: "Icon name", placeholder: "pill, flask, leaf, factory, research, shield" }, { key: "bullet1", label: "Highlight 1" }, { key: "bullet2", label: "Highlight 2" }, { key: "bullet3", label: "Highlight 3" }] },
  manufacturing: { key: "manufacturing", label: "Manufacturing information", singular: "manufacturing step", description: "Production stages, material controls and product handling.", fields: [{ key: "step", label: "Step number" }] },
  quality: { key: "quality", label: "Quality & Compliance", singular: "quality section", description: "Quality approach and verified credential information.", fields: [{ key: "icon", label: "Icon name" }] },
  leadership: { key: "leadership", label: "Leadership profiles", singular: "leadership profile", description: "Founder and director profiles, vision and portrait URLs.", fields: [{ key: "role", label: "Role" }, { key: "email", label: "Email", type: "email" }, { key: "quote", label: "Leadership quote", type: "textarea" }, { key: "vision", label: "Company vision", type: "textarea" }, { key: "profile", label: "Professional profile", type: "textarea" }] },
  hero: { key: "hero", label: "Hero banner & images", singular: "hero banner", description: "Homepage headline, actions and background image.", fields: [{ key: "eyebrow", label: "Eyebrow" }, { key: "primaryCta", label: "Primary button label" }, { key: "secondaryCta", label: "Secondary button label" }, { key: "note", label: "Verified note" }] },
  gallery: { key: "gallery", label: "Gallery management", singular: "gallery image", description: "Representative imagery and captions used across the website.", fields: [] },
  contact: { key: "contact", label: "Contact information", singular: "contact record", description: "Public phone, email, location and map details.", fields: [{ key: "company", label: "Company" }, { key: "location", label: "Location" }, { key: "phone", label: "Display phone" }, { key: "phoneRaw", label: "Click-to-call number" }, { key: "whatsapp", label: "WhatsApp number" }, { key: "email", label: "Email", type: "email" }, { key: "director", label: "Director" }, { key: "directorEmail", label: "Director email", type: "email" }, { key: "mapUrl", label: "Google Maps URL", type: "url" }] },
  social: { key: "social", label: "Social media links", singular: "social link record", description: "Verified social profile URLs. Leave unknown links empty.", fields: [{ key: "instagram", label: "Instagram URL", type: "url", placeholder: "Add a verified company Instagram URL" }, { key: "linkedin", label: "LinkedIn URL", type: "url" }, { key: "facebook", label: "Facebook URL", type: "url" }, { key: "x", label: "X URL", type: "url" }, { key: "whatsapp", label: "WhatsApp number" }] },
  enquiries: { key: "enquiries", label: "Customer enquiries", singular: "enquiry", description: "Messages submitted through the public contact form.", fields: [{ key: "name", label: "Name" }, { key: "email", label: "Email", type: "email" }, { key: "phone", label: "Phone" }, { key: "subject", label: "Subject" }, { key: "message", label: "Message", type: "textarea" }] },
  testimonials: { key: "testimonials", label: "Testimonials", singular: "testimonial", description: "Verified customer feedback only; no sample testimonials are published.", fields: [{ key: "author", label: "Author" }, { key: "role", label: "Role / organisation" }, { key: "quote", label: "Verified quote", type: "textarea" }] },
  seo: { key: "seo", label: "SEO settings", singular: "SEO record", description: "Page titles and descriptions for search and sharing.", fields: [{ key: "path", label: "Page path" }, { key: "metaTitle", label: "Meta title" }, { key: "metaDescription", label: "Meta description", type: "textarea" }] },
  settings: { key: "settings", label: "Website settings", singular: "website setting", description: "Global labels, tagline and footer credit.", fields: [{ key: "siteName", label: "Site name" }, { key: "shortName", label: "Short name" }, { key: "tagline", label: "Tagline" }, { key: "footerCredit", label: "Footer credit" }, { key: "instagramNotice", label: "Instagram unavailable message" }] },
};

export function publishedItems(state: ContentState, key: ModuleKey): ContentItem[] {
  return (state[key] ?? []).filter((entry) => entry.status === "Published").sort((a, b) => a.order - b.order);
}

export function firstItem(state: ContentState, key: ModuleKey): ContentItem {
  const fallback = defaultContent[key][0];
  const selected = publishedItems(state, key)[0] ?? fallback;
  if (!selected) throw new Error(`Missing default content for ${key}`);
  return selected;
}
