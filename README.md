# Debopriyo's portfolio

A personal portfolio built with Next.js and TypeScript. It has light and dark themes, a blog, a contact form that sends email, and small working demos of three projects.

## Run it on your computer

You need Node.js 20.9 or newer.

```
npm install
npm run dev
```

Open http://localhost:3000.

## Put it online

### 1. Send it to GitHub

Create an empty repository on GitHub called `portfolio`. Then run this in the project folder:

```
git init
git add .
git commit -m "Portfolio"
git branch -M main
git remote add origin https://github.com/Debopriyo2002/portfolio.git
git push -u origin main
```

### 2. Get a key for the contact form

1. Sign up at https://resend.com with **the same email address that should receive your messages**. Until you add your own domain, Resend only delivers to the address on your account.
2. Open https://resend.com/api-keys and create a key. Copy it, because it is only shown once.

### 3. Deploy on Vercel

1. Go to https://vercel.com/new and import the repository.
2. Before you press Deploy, open **Environment Variables** and add these:

| Name | Value |
|---|---|
| `NEXT_PUBLIC_CONTACT_EMAIL` | Your email address |
| `RESEND_API_KEY` | The key from step 2 |

3. Press **Deploy**.
4. Send yourself a message with the form on the live site. If it doesn't arrive, look in your spam folder first.

If you change a variable later, redeploy so the site picks it up. Your address is visible to visitors, because the "Email me" button uses it. The Resend key stays on the server.

### 4. Tell Google about it

1. Open https://search.google.com/search-console and add your site's address as a **URL prefix** property.
2. Choose the **HTML tag** method. Copy only the code inside `content="..."`, add it in Vercel as `GOOGLE_SITE_VERIFICATION`, and redeploy.
3. Press **Verify**. Then open **Sitemaps** and submit `sitemap.xml`.

## Change things

| To change | Edit |
|---|---|
| Resume | Replace `public/Debopriyo-Paul-Chowdhury-Resume.pdf` with your own PDF, keeping that exact name |
| Social links, page title, description | `src/lib/site.ts` |
| Testimonials | `src/lib/testimonials.ts` |
| Career timeline | `src/lib/career.ts` |
| Tools and what used them | `src/lib/tools.ts` |
| Client projects | `src/components/ClientProjects.tsx` |
| Your photo | Replace `src/assets/debopriyo.webp` (keep the transparent background) |
| Share picture | Replace `public/share.jpg` (1200 by 630) |
| Colours | The variables near the top of `src/app/globals.css` |

### Write a blog post

Add a file to `content/blog`. Its name becomes the address, so `my-new-post.md` is served at `/blog/my-new-post`.

```
---
title: "My new post"
description: "One sentence for the card and for Google."
date: "2027-01-15"
cover: "praise"
---

Write here in Markdown.
```

`cover` picks a drawing: `copied-agent`, `praise`, `risk-score` or `wrong-mark`. Add `draft: true` to keep a post off the live site while you work on it.

## Where things are

| Folder | Contents |
|---|---|
| `src/app` | Pages, styles, sitemap and the contact form's server code |
| `src/components` | One file for each section of the page |
| `src/lib` | Text, links and settings |
| `content/blog` | Blog posts |

## Credits

Tool logos are from [Devicon](https://devicon.dev) (MIT). Social icons are from [Font Awesome Free](https://fontawesome.com) (CC BY 4.0). Fonts are Anek, Martian Mono and Corinthia (SIL Open Font License).
