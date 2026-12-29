import { getPosts } from "@/lib/posts";
import { PostCard } from "./PostCard";

import { newTab } from "@/lib/site";
import { Icon } from "./Icon";
import { Orb } from "./Orb";
import Link from "next/link";

export function Blogs() {
  const posts = getPosts();
  if (posts.length === 0) return null;

  return (
    <section
      id="blogs"
      style={{
        position: "relative",
        isolation: "isolate",
        overflow: "clip",
        background: "var(--soft)",
        padding: "clamp(64px, 7vw, 108px) 0 clamp(72px, 7vw, 108px)",
      }}
    >
      <div className="lt" aria-hidden="true" style={{ position: "absolute", zIndex: -1, inset: 0 }}>
        <Orb x="-8%" y="30%" size="min(480px, 90vw)" color="var(--glow)" opacity={0.7} />
        <Orb x="66%" y="44%" size="min(460px, 90vw)" color="#8CCBA6" opacity={0.5} reverse />
      </div>
      <div style={{ padding: "0 clamp(20px, 4vw, 56px)" }}>
        <p style={{ margin: 0, fontSize: "clamp(26px, 2.3vw, 34px)", color: "var(--muted)" }}>Blogs</p>
        <h2
          className="up"
          style={{
            margin: "10px 0 0",
            maxWidth: "15em",
            fontSize: "clamp(42px, 5.6vw, 84px)",
            lineHeight: 1,
            fontWeight: 300,
            letterSpacing: "-.035em",
            textWrap: "balance",
          }}
        >
          What I learned building AI agents and security tools
        </h2>
      </div>
      <div className="shelf">
        {posts.slice(0, 4).map((post, n) => (
          <PostCard key={post.slug} post={post} n={n} />
        ))}
      </div>
      <div style={{ padding: "0 clamp(20px, 4vw, 56px)" }}>
        <Link
          className="more"
          href="/blog"
          {...newTab}
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "16px",
            minHeight: "58px",
            boxSizing: "border-box",
            padding: "12px 30px",
            border: "2px solid var(--ink)",
            borderRadius: "40px",
            fontWeight: 600,
            textDecoration: "none",
          }}
        >
          See all blog posts
          <Icon name="arrow" size={26} />
        </Link>
      </div>
    </section>
  );
}
