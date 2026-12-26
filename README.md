# Renz Gorre Information Technology Services — Portfolio Website

A modern, responsive company portfolio and interactive website mockup showcase built with **Next.js (App Router)**, **TypeScript**, and **Tailwind CSS**, hosted on **Cloudflare Workers**.

## Quick Customization

All business information, services, portfolio projects, metrics, testimonials, and FAQs live in one centralized file:

- **`src/data/site-config.ts`**
  - Update `SITE_CONFIG` with your real email, phone number, location, and social links.
  - Edit `SERVICES` to adjust offerings and turnaround times.
  - Edit `PROJECTS` to customize project descriptions, live URLs, and tech stacks.
  - **Using Real Screenshots:** Drop images into `public/projects/` and set `screenshotDesktop` and/or `screenshotMobile` on any project in `src/data/site-config.ts` to show the desktop view with the phone view beside it.

## Contact Form

`worker/index.ts` receives the form and emails it to the address in `wrangler.jsonc`, using Cloudflare Email Routing. If the email cannot be sent, the visitor is told so and given the address to write to.

## Search Engines

`url`, `searchTitle` and `searchDescription` in `SITE_CONFIG` control the address and the text shown in search results.

After launch, add the site to Google Search Console and submit `https://renzgorre.com/sitemap.xml`.

## Local Development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

The contact form needs the Worker, so it does not send from `npm run dev`. To try the whole site, stop the dev server and run `npm run preview`. Emails are written to a local file instead of being sent.

## Deploying to Cloudflare

One-time setup:

1. In Cloudflare, add `renzgorre.com` as a site, then set the two nameservers it gives you at Porkbun, where the domain is registered.
2. In the site's DNS records, delete everything copied from Porkbun: the A records for `renzgorre.com`, the `*` and `www` records, the two `fwd` MX records, and the `v=spf1` TXT record. Then add a proxied A record for `www` pointing to `192.0.2.1`, a placeholder the redirect in step 4 needs.
3. Under Email Routing, enable routing and verify `the.renzgorre@gmail.com` as a destination address.
4. Under Rules, use the "Redirect from WWW to root" template. Under SSL/TLS, Edge Certificates, turn on "Always Use HTTPS".
5. Run `npx wrangler login`.

Then, for every release:

```bash
npm run deploy
```
