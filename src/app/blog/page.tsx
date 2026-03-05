import { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { blogPosts } from "@/lib/blog-data";

export const metadata: Metadata = {
  title: "Blog | AutoBody AI - Collision Repair Industry Insights",
  description:
    "Expert insights on auto body estimating, collision repair technology, and shop management. Learn how AI is transforming the industry.",
};

export default function BlogPage() {
  return (
    <section className="pt-24 pb-20 sm:pt-32">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">Blog</h1>
        <p className="mt-4 text-lg text-muted-foreground">
          Industry insights, estimating tips, and the latest in collision repair
          technology.
        </p>

        <div className="mt-12 space-y-8">
          {blogPosts.map((post) => (
            <article
              key={post.slug}
              className="group rounded-xl border border-border/50 bg-card p-6 transition-colors hover:border-primary/30"
            >
              <div className="flex items-center gap-3 text-sm text-muted-foreground">
                <time dateTime={post.date}>{post.dateFormatted}</time>
                <span>&middot;</span>
                <span>{post.readTime}</span>
              </div>
              <h2 className="mt-3 text-xl font-semibold group-hover:text-primary transition-colors">
                <Link href={`/blog/${post.slug}`}>{post.title}</Link>
              </h2>
              <p className="mt-2 text-muted-foreground">{post.excerpt}</p>
              <Link
                href={`/blog/${post.slug}`}
                className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-primary hover:underline"
              >
                Read more
                <ArrowRight className="h-3 w-3" />
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
