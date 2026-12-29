import { formatDate, type PostMeta } from "@/lib/posts";
import { Cover } from "./covers";

import { newTab } from "@/lib/site";
import { Icon } from "./Icon";
import { css } from "@/lib/css";
import Link from "next/link";

export function PostCard({ post, n, heading: Heading = "h3" }: { post: PostMeta; n: number; heading?: "h2" | "h3" }) {
  return (
    <article className="post casc" style={css({ "--d": n % 4 })}>
      <Cover name={post.cover} />
      <p style={{ margin: "20px 0 0", fontSize: "clamp(18px, 1.45vw, 21px)", color: "var(--muted)" }}>
        <time dateTime={post.date}>{formatDate(post.date, "short")}</time> by Debopriyo
      </p>
      <Heading
        style={{
          margin: "8px 0 0",
          fontSize: "clamp(28px, 2.3vw, 36px)",
          lineHeight: 1.1,
          fontWeight: 400,
          letterSpacing: "-.02em",
        }}
      >
        <Link href={`/blog/${post.slug}`} {...newTab}>
          {post.title}
        </Link>
      </Heading>
      <p style={{ margin: "12px 0 0", fontSize: "clamp(19px, 1.5vw, 22px)", color: "var(--muted)" }}>
        {post.description}
      </p>
      <span
        className="more"
        aria-hidden="true"
        style={{
          marginTop: "auto",
          padding: "18px 0 4px",
          display: "inline-flex",
          alignItems: "center",
          gap: "12px",
          fontWeight: 600,
          textDecoration: "none",
        }}
      >
        Read more
        <Icon name="arrow" size={22} />
      </span>
    </article>
  );
}
