import { blogPosts as fallbackPosts, faqs as fallbackFaqs, features as fallbackFeatures, steps as fallbackSteps } from "@/lib/content";
import { isStrapiConfigured, mediaUrl, strapiGet, type StrapiList } from "@/lib/strapi";
import type { BlogPost, FaqItem, Feature, Step } from "@/types";

/**
 * Content loaders. Each returns CMS content when Strapi is configured and has published entries,
 * otherwise the copy that ships with the site (lib/content.ts), so the site never renders empty.
 */

interface PostEntry {
  slug: string;
  title: string;
  excerpt: string;
  tag: string;
  readTime: string | null;
  publishedOn: string;
  body: string;
  coverAlt: string | null;
  cover: { url: string; alternativeText: string | null } | null;
}

const dateLabel = (iso: string) =>
  new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric", timeZone: "UTC" });

const FALLBACK_COVER = "/images/hero-office-poster.jpg";

function toPost(e: PostEntry): BlogPost {
  const local = fallbackPosts.find((p) => p.slug === e.slug);
  return {
    slug: e.slug,
    image: mediaUrl(e.cover?.url) ?? local?.image ?? FALLBACK_COVER,
    imageAlt: e.coverAlt ?? e.cover?.alternativeText ?? local?.imageAlt ?? e.title,
    tag: e.tag,
    title: e.title,
    excerpt: e.excerpt,
    body: e.body,
    date: e.publishedOn,
    dateLabel: dateLabel(e.publishedOn),
    readTime: e.readTime ?? "5 min read",
  };
}

async function load<E, T>(path: string, query: Record<string, string>, map: (e: E) => T, fallback: T[]): Promise<T[]> {
  // Running without a CMS is a supported setup, so it is not worth a log line on every render.
  if (!isStrapiConfigured) return fallback;
  try {
    const { data } = await strapiGet<StrapiList<E>>(path, query);
    return data.length ? data.map(map) : fallback;
  } catch (err) {
    console.error(`CMS: using built-in ${path} because Strapi failed:`, err instanceof Error ? err.message : err);
    return fallback;
  }
}

export function getBlogPosts(): Promise<BlogPost[]> {
  return load<PostEntry, BlogPost>("blog-posts", { populate: "cover", "sort[0]": "publishedOn:desc", "pagination[pageSize]": "100" }, toPost, fallbackPosts);
}

export async function getBlogPost(slug: string): Promise<BlogPost | null> {
  return (await getBlogPosts()).find((p) => p.slug === slug) ?? null;
}

export function getFaqs(): Promise<FaqItem[]> {
  return load<FaqItem, FaqItem>("faqs", { "sort[0]": "order:asc" }, (e) => ({ question: e.question, answer: e.answer }), fallbackFaqs);
}

export function getFeatures(): Promise<Feature[]> {
  return load<{ iconKey: Feature["id"]; audience: string; title: string; description: string; tags: unknown }, Feature>(
    "features",
    { "sort[0]": "order:asc" },
    // `tags` is a free-form JSON field in Strapi; anything but a list of strings would crash the section at render time.
    (e) => ({
      id: e.iconKey,
      audience: e.audience,
      title: e.title,
      description: e.description,
      tags: Array.isArray(e.tags) ? e.tags.filter((t): t is string => typeof t === "string") : [],
    }),
    fallbackFeatures,
  );
}

export function getSteps(): Promise<Step[]> {
  return load<Step, Step>("steps", { "sort[0]": "order:asc" }, (e) => ({ title: e.title, description: e.description, note: e.note }), fallbackSteps);
}
