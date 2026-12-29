import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import ReactMarkdown from "react-markdown";
import { Cover } from "@/components/covers";
import { Icon } from "@/components/Icon";
import { JsonLd } from "@/components/JsonLd";
import { formatDate, getPost, getPosts } from "@/lib/posts";
import { newTab, shareImage, site, siteUrl } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => getPosts().map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const post = getPost((await params).slug);
  if (!post) return {};
  const url = `/blog/${post.slug}`;
  return {
    title: { absolute: `${post.title} | ${site.shortName}` },
    description: post.description,
    alternates: { canonical: url },
    openGraph: {
      type: "article",
      title: post.title,
      description: post.description,
      url,
      publishedTime: post.date,
      authors: [siteUrl],
      images: [shareImage],
    },
  };
}

export default async function BlogPost({ params }: Props) {
  const post = getPost((await params).slug);
  if (!post) notFound();
  const others = getPosts()
    .filter((other) => other.slug !== post.slug)
    .slice(0, 3);
  const url = `${siteUrl}/blog/${post.slug}`;

  return (
    <main id="content" className="blog-page">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BlogPosting",
          headline: post.title,
          description: post.description,
          datePublished: post.date,
          url,
          mainEntityOfPage: url,
          image: `${siteUrl}${shareImage.url}`,
          author: { "@type": "Person", "@id": `${siteUrl}/#person`, name: site.name, url: siteUrl },
        }}
      />
      <article className="article">
        <Link className="back" href="/blog">
          <Icon name="arrow" size={22} style={{ transform: "rotate(180deg)" }} />
          All blog posts
        </Link>
        <header className="article-head">
          <div>
            <h1 className="blog-title">{post.title}</h1>
            <p className="blog-kicker">
              <time dateTime={post.date}>{formatDate(post.date)}</time> by {site.name}
            </p>
          </div>
          <div className="article-cover">
            <Cover name={post.cover} />
          </div>
        </header>
        <div className="prose">
          <ReactMarkdown
            components={{
              a: ({ href, children }) => (
                <a href={href} {...(href?.startsWith("#") ? {} : newTab)}>
                  {children}
                </a>
              ),
            }}
          >
            {post.body}
          </ReactMarkdown>
        </div>
      </article>
      {others.length > 0 && (
        <nav className="more-posts" aria-label="More blog posts">
          <h2>Read next</h2>
          <ul>
            {others.map((other) => (
              <li key={other.slug}>
                <Link href={`/blog/${other.slug}`} {...newTab}>
                  {other.title}
                  <Icon name="arrow" size={24} />
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </main>
  );
}
