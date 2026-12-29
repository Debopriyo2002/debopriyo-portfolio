import type { Metadata } from "next";
import portrait from "@/assets/debopriyo.webp";
import { About } from "@/components/About";
import { AgentLink } from "@/components/AgentLink";
import { Argus } from "@/components/Argus";
import { Background } from "@/components/Background";
import { Blogs } from "@/components/Blogs";
import { ClientProjects } from "@/components/ClientProjects";
import { Contact } from "@/components/Contact";
import { Hero } from "@/components/Hero";
import { JsonLd } from "@/components/JsonLd";
import { Roomies } from "@/components/Roomies";
import { Testimonials } from "@/components/Testimonials";
import { Work } from "@/components/Work";
import { site, siteUrl } from "@/lib/site";

export const metadata: Metadata = { alternates: { canonical: "/" } };

const personId = `${siteUrl}/#person`;

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "ProfilePage",
      "@id": `${siteUrl}/#page`,
      url: siteUrl,
      name: site.title,
      description: site.description,
      inLanguage: "en",
      mainEntity: { "@id": personId },
    },
    {
      "@type": "Person",
      "@id": personId,
      name: site.name,
      url: siteUrl,
      image: `${siteUrl}${portrait.src}`,
      jobTitle: "Full Stack Developer",
      address: {
        "@type": "PostalAddress",
        addressLocality: "Bangalore",
        addressRegion: "Karnataka",
        addressCountry: "IN",
      },
      alumniOf: { "@type": "CollegeOrUniversity", name: "Christ (Deemed to be University), Delhi NCR" },
      affiliation: { "@type": "CollegeOrUniversity", name: "PES University, Bangalore" },
      knowsAbout: [
        "Full stack web development",
        "React",
        "Next.js",
        "Node.js",
        "TypeScript",
        "Python",
        "Machine learning",
        "SEO",
      ],
      knowsLanguage: ["bn", "en", "hi", "fr"],
      sameAs: [site.linkedin, site.github, site.instagram, site.x],
    },
    { "@type": "WebSite", "@id": `${siteUrl}/#website`, url: siteUrl, name: site.name, publisher: { "@id": personId } },
  ],
};

export default function Home() {
  return (
    <main id="content">
      <JsonLd data={structuredData} />
      <Hero />
      <About />
      <Blogs />
      <Work />
      <AgentLink />
      <Argus />
      <Roomies />
      <ClientProjects />
      <Background />
      <Testimonials />
      <Contact />
    </main>
  );
}
