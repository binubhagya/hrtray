export interface NavLink {
  label: string;
  /** Id of the section on the home page. */
  id: string;
  /** Link target, always absolute so it also works from /blog pages. */
  href: string;
  /** Opens the contact dialog instead of scrolling. */
  opensContact?: boolean;
}

export interface Feature {
  id: "resume-match" | "career-plugin" | "pipeline" | "portals";
  audience: string;
  title: string;
  description: string;
  tags: string[];
}

export interface Step {
  title: string;
  description: string;
  note: string;
}

export interface Stat {
  value: number;
  suffix: string;
  label: string;
}

export type SegmentMedia =
  | { type: "photo"; src: string; label: string; width: number; height: number }
  | { type: "logo" };

export interface SegmentTile {
  media: SegmentMedia;
  /** When true the image/logo is rendered above the text card, otherwise below. */
  mediaFirst: boolean;
  title: string;
  body: string;
  tags?: string[];
}

export interface BlogPost {
  slug: string;
  /** Cover image URL (local /public path or Strapi upload). */
  image: string;
  imageAlt: string;
  /** Markdown body. */
  body: string;
  tag: string;
  title: string;
  excerpt: string;
  date: string;
  dateLabel: string;
  readTime: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface ContactFormValues {
  name: string;
  email: string;
  mobile: string;
  description: string;
}

export interface TrialFormValues {
  email: string;
  teamSize: string;
}
