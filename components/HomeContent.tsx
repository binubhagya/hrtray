import { Blog } from "@/components/sections/Blog";
import { CtaBanner } from "@/components/sections/CtaBanner";
import { Faq } from "@/components/sections/Faq";
import { Features } from "@/components/sections/Features";
import { Hero } from "@/components/sections/Hero";
import { HowItWorks } from "@/components/sections/HowItWorks";
import { Impact } from "@/components/sections/Impact";
import { Pricing } from "@/components/sections/Pricing";
import { JsonLd } from "@/components/ui/JsonLd";
import { site } from "@/lib/site";
import type { BlogPost, FaqItem, Feature, Step } from "@/types";

export interface HomeData {
  features: Feature[];
  steps: Step[];
  posts: BlogPost[];
  faqs: FaqItem[];
}

/** The whole home page, as a synchronous component fed with content (from Strapi or the built-in fallback). */
export function HomeContent({ features, steps, posts, faqs }: HomeData) {
  const organization = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: site.name,
    url: site.url,
    logo: `${site.url}/images/logo-light.png`,
    sameAs: Object.values(site.social),
  };
  const faqPage = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: { "@type": "Answer", text: f.answer },
    })),
  };

  return (
    <main id="top">
      <JsonLd data={organization} />
      <JsonLd data={faqPage} />
      <Hero />
      <Features features={features} />
      <HowItWorks steps={steps} />
      <Impact />
      <Pricing />
      <Blog posts={posts} />
      <Faq faqs={faqs} />
      <CtaBanner />
    </main>
  );
}
