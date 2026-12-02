# Renz Gorre Information Technology Services — Portfolio Website

A modern, responsive company portfolio and interactive website mockup showcase built with **Next.js (App Router)**, **TypeScript**, and **Tailwind CSS**, ready for zero-config deployment on **Vercel**.

## Quick Customization

All business information, services, portfolio projects, metrics, testimonials, and FAQs live in one centralized file:

- **`src/data/site-config.ts`**
  - Update `SITE_CONFIG` with your real email, phone number, location, and social links.
  - Edit `SERVICES` to adjust offerings and turnaround times.
  - Edit `PROJECTS` to customize project descriptions, live URLs, and tech stacks.
  - **Using Real Screenshots:** Drop images into `public/projects/` and set `screenshotDesktop` and/or `screenshotMobile` on any project in `src/data/site-config.ts` to replace the built-in interactive mockup screen inside the browser and phone frames.

## Contact Form Webhook (Optional)

The inquiry form posts to `src/app/api/contact/route.ts`. To forward submissions to Formspree, Zapier, Make, Discord, or a custom endpoint on Vercel, add an environment variable in your Vercel project settings:

```bash
CONTACT_WEBHOOK_URL=https://your-webhook-endpoint
```

## Local Development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Deploying to Vercel

### Option 1: GitHub Integration (Recommended)
1. Push this repository to GitHub (`git init`, `git add .`, `git commit -m "Initial portfolio"`, push to your GitHub repo).
2. Import the repository in the Vercel dashboard — Next.js is auto-detected.

### Option 2: Vercel CLI
```bash
vercel
# or for production:
vercel --prod
```
