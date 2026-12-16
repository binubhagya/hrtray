import { HomeContent } from "@/components/HomeContent";
import { getBlogPosts, getFaqs, getFeatures, getSteps } from "@/lib/cms";

export default async function HomePage() {
  const [features, steps, posts, faqs] = await Promise.all([getFeatures(), getSteps(), getBlogPosts(), getFaqs()]);
  return <HomeContent features={features} steps={steps} posts={posts} faqs={faqs} />;
}
