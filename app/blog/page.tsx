import type { Metadata } from "next";
import { PostCard } from "@/components/sections/Blog";
import { Pill } from "@/components/ui/Pill";
import { getBlogPosts } from "@/lib/cms";

export const metadata: Metadata = {
  title: "Blog",
  description: "Practical guides on AI-assisted screening, structured evaluation and building faster, fairer hiring processes.",
  alternates: { canonical: "/blog" },
};

export default async function BlogIndexPage() {
  const posts = await getBlogPosts();
  return (
    <main className="blog alt pt-24">
      <section>
        <div className="wrap c">
          <Pill>Blog</Pill>
          <h1 className="blog-title">
            <span className="cyan">Smarter Hiring Insights</span>
          </h1>
          <p>Practical guides on AI-assisted screening, structured evaluation and building faster, fairer hiring processes.</p>
          <div className="posts">
            {posts.map((post) => (
              <PostCard key={post.slug} post={post} />
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
