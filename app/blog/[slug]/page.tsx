import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import ReactMarkdown from "react-markdown";
import { Tags } from "@/components/ui/Tags";
import { JsonLd } from "@/components/ui/JsonLd";
import { getBlogPost, getBlogPosts } from "@/lib/cms";
import { site } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return (await getBlogPosts()).map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const post = await getBlogPost((await params).slug);
  if (!post) return {};
  return {
    title: post.title,
    description: post.excerpt,
    alternates: { canonical: `/blog/${post.slug}` },
    openGraph: { type: "article", title: post.title, description: post.excerpt, publishedTime: post.date, images: [{ url: post.image, alt: post.imageAlt }] },
  };
}

export default async function BlogPostPage({ params }: Props) {
  const post = await getBlogPost((await params).slug);
  if (!post) notFound();

  return (
    <main className="article wrap">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BlogPosting",
          headline: post.title,
          description: post.excerpt,
          datePublished: post.date,
          image: post.image.startsWith("http") ? post.image : `${site.url}${post.image}`,
          author: { "@type": "Organization", name: site.name },
          publisher: { "@type": "Organization", name: site.name },
        }}
      />
      <Link className="back" href="/blog">
        ← All articles
      </Link>
      <Tags items={[post.tag]} />
      <h1>{post.title}</h1>
      <p className="meta mono">
        <time dateTime={post.date}>{post.dateLabel}</time> · {post.readTime}
      </p>
      <Image src={post.image} alt={post.imageAlt} width={960} height={600} priority unoptimized={post.image.endsWith(".svg")} />
      <div className="prose">
        <ReactMarkdown>{post.body}</ReactMarkdown>
      </div>
    </main>
  );
}
