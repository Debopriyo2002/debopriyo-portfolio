/** Your details, in one place. Change them here and the whole site follows. */
export const site = {
  name: "Debopriyo Paul Chowdhury",
  shortName: "Debopriyo",
  title: "Debopriyo Paul Chowdhury | Full Stack Developer, Bangalore",
  description:
    "Full stack developer and MCA student at PES University, Bangalore. I build web apps with React, Next.js and Python. See AgentLink, Argus and Roomies.",
  /** Set NEXT_PUBLIC_CONTACT_EMAIL in Vercel. It is never written in the code. */
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL?.trim() || null,
  linkedin: "https://linkedin.com/in/debopriyo2002",
  github: "https://github.com/Debopriyo2002",
  instagram: "https://instagram.com/debopriyo.pc",
  x: "https://x.com/debopriyopaul02",
};

/** Where "Email me" goes. Without an address it opens the contact form instead. */
export const emailHref = site.email ? `mailto:${site.email}` : "/#contact";

/** Spread onto any link that leaves the page, so it opens in a new tab. */
export const newTab = { target: "_blank", rel: "noopener" };
export const emailLink = { href: emailHref, ...(site.email ? newTab : {}) };

/** Your resume, in the public folder. Save a new PDF there under the same name to replace it. */
export const resumePath = "/Debopriyo-Paul-Chowdhury-Resume.pdf";

/** The public address. Vercel fills in its own domain; set NEXT_PUBLIC_SITE_URL if you add a custom one. */
export const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL && `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`) ||
  "http://localhost:3000"
).replace(/\/$/, "");

/** The picture shown when someone shares a link to the site. */
export const shareImage = {
  url: "/share.jpg",
  width: 1200,
  height: 630,
  alt: "Debopriyo Paul Chowdhury, full stack developer in Bangalore, India",
};

export const sections = [
  { name: "About", id: "about" },
  { name: "Blogs", id: "blogs" },
  { name: "Work", id: "work" },
  { name: "Background", id: "background" },
  { name: "Contact", id: "contact" },
];
