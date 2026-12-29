import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "Page not found", robots: { index: false } };

export default function NotFound() {
  return (
    <main id="content" className="blog-page">
      <h1 className="blog-title">This page doesn’t exist</h1>
      <p className="big">The link may be old or mistyped.</p>
      <Link className="hop" href="/" style={{ width: "fit-content" }}>
        Go to the home page
      </Link>
    </main>
  );
}
