import type { Metadata } from "next";
import { PostCard } from "@/components/PostCard";
import { getPosts } from "@/lib/posts";
import { shareImage, site } from "@/lib/site";

const description =
  "Notes by Debopriyo Paul Chowdhury on building AI agents, trust scores and identity security tools, with what worked and what still fails.";

export const metadata: Metadata = {
  title: "Blog",
  description,
  alternates: { canonical: "/blog" },
  openGraph: { title: `Blog | ${site.name}`, description, url: "/blog", images: [shareImage] },
};

export default function BlogIndex() {
  return (
    <main id="content" className="blog-page">
      <p className="blog-kicker">Blogs</p>
      <h1 className="blog-title">What I learned building AI agents and security tools</h1>
      <div className="blog-grid">
        {getPosts().map((post, n) => (
          <PostCard key={post.slug} post={post} n={n} heading="h2" />
        ))}
      </div>
    </main>
  );
}
