import Image from "next/image";
import Link from "next/link";
import { Pill } from "@/components/ui/Pill";
import { Tags } from "@/components/ui/Tags";
import type { BlogPost } from "@/types";

/** Home-page teaser: the latest three posts, each linking to /blog/[slug]. */
export function Blog({ posts }: { posts: BlogPost[] }) {
  return (
    <section id="blog" className="blog alt">
      <div className="wrap c">
        <Pill>Blog</Pill>
        <h2>
          <span className="cyan">Smarter Hiring Insights</span>
          <br /> for engineering-led teams
        </h2>
        <p>
          Practical guides on AI-assisted screening, structured evaluation and building faster, fairer hiring processes.
        </p>
        <div className="posts">
          {posts.slice(0, 3).map((post) => (
            <PostCard key={post.slug} post={post} />
          ))}
        </div>
        <Link className="btn w" href="/blog">
          View all articles
        </Link>
      </div>
    </section>
  );
}

export function PostCard({ post }: { post: BlogPost }) {
  return (
    <Link href={`/blog/${post.slug}`} className="post">
      {/* SVG illustrations are served as-is: the optimizer does not process vector images. */}
      <Image src={post.image} alt={post.imageAlt} width={560} height={350} unoptimized={post.image.endsWith(".svg")} />
      <Tags items={[post.tag]} />
      <h3>{post.title}</h3>
      <p>{post.excerpt}</p>
      <div className="meta">
        <span className="mono">
          <time dateTime={post.date}>{post.dateLabel}</time> · {post.readTime}
        </span>
        <span className="more">Read article →</span>
      </div>
    </Link>
  );
}
