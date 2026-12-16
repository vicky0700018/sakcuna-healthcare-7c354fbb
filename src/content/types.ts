export const moduleKeys = [
  "stats",
  "company",
  "about",
  "vision",
  "expertise",
  "manufacturing",
  "quality",
  "leadership",
  "hero",
  "gallery",
  "contact",
  "social",
  "enquiries",
  "testimonials",
  "seo",
  "settings",
] as const;

export type ModuleKey = (typeof moduleKeys)[number];
export type ContentStatus = "Published" | "Draft" | "New" | "In progress" | "Closed";

export interface ContentItem {
  id: string;
  title: string;
  category: string;
  summary: string;
  description: string;
  image: string;
  status: ContentStatus;
  order: number;
  fields: Record<string, string>;
  createdAt: string;
}

export type ContentState = Record<ModuleKey, ContentItem[]>;

export interface FieldConfig {
  key: string;
  label: string;
  type?: "text" | "textarea" | "url" | "email" | "number";
  placeholder?: string;
}

export interface ModuleConfig {
  key: ModuleKey;
  label: string;
  singular: string;
  description: string;
  fields: FieldConfig[];
}
