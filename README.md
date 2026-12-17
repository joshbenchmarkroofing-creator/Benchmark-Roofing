# Benchmark Roofing website

The website for Benchmark Roofing (North Georgia), built with Next.js 16, React 19, TypeScript and Tailwind CSS 4.

This folder is ready to put on GitHub and publish. **No coding is needed** to get it live: follow Part 1 below, click by click.

---

## Part 1: Publish the site (no coding)

You will use three accounts:

| Service | What it does | Cost |
|---|---|---|
| **GitHub** (github.com) | Stores the website's files | Free |
| **Vercel** (vercel.com) | Runs the website on the internet | Free "Hobby" plan to try it out. Vercel's Hobby plan is for non-commercial use, so for the live business site use the **Pro** plan (about $20/month). |
| **Resend** (resend.com) | Sends the form leads to Josh's email | Free plan covers a roofing company's lead volume |

> **Why not GitHub Pages?** GitHub Pages can only show plain pages. This site's Free Estimate and Inspection forms need a small server to email the lead, and Vercel runs that for you. GitHub holds the files; Vercel publishes them.

### Step 1. Unzip
Double-click `benchmark.zip`. You get a folder named `benchmark`. Move it somewhere easy, like your Documents folder.

### Step 2. Put the folder on GitHub (using GitHub Desktop)
1. Make a free account at https://github.com/signup (skip if you have one).
2. Download **GitHub Desktop** from https://desktop.github.com, install it, open it and sign in.
3. In GitHub Desktop, click **File** then **Add Local Repository...**
4. Click **Choose...**, pick the `benchmark` folder, then click **Add Repository**.
5. It says the folder "does not appear to be a Git repository." Click the blue **create a repository** link in that message, leave the settings as they are, and click **Create Repository**.
6. Click **Publish repository** at the top.
7. Keep **Keep this code private** ticked (recommended), then click **Publish Repository**.

The files are now on GitHub, under your account at github.com.

> Why GitHub Desktop and not the "upload files" button on github.com? The website upload takes only 100 files at a time and skips hidden settings files like `.gitignore`. GitHub Desktop sends everything correctly in one go.

### Step 3. Publish it with Vercel
1. Go to https://vercel.com/signup and choose **Continue with GitHub**. Allow Vercel to see your repositories.
2. Click **Add New...** then **Project**.
3. Find **benchmark** in the list and click **Import**.
4. Vercel detects Next.js by itself. Don't change any build settings.
5. Click **Deploy** and wait about 2 minutes.
6. You get a link like `benchmark-xxxx.vercel.app`. That is the live site. Open it on your phone and computer and click around.

### Step 4. Turn on the lead emails
Until this step, the forms check what visitors type but then say "Online requests aren't switched on yet" and show the phone number to call. Nothing is lost and nothing is faked.

Follow **GO-LIVE-LEAD-EMAILS.md** in this folder. In short:
1. Sign up at resend.com, verify the domain `benchmarkroofingpro.com`, and create an API key.
2. In Vercel, open the project, then **Settings**, then **Environment Variables**, and add:

| Name | Value |
|---|---|
| `RESEND_API_KEY` | the key from Resend (starts with `re_`) |
| `LEAD_EMAIL_TO` | the inbox that gets leads, e.g. josh.benchmarkroofing@gmail.com |
| `NEXT_PUBLIC_SITE_URL` | `https://benchmarkroofingpro.com` |

3. Open **Deployments**, click the **...** menu on the latest one, and choose **Redeploy**.
4. Visit `your-site/api/leads`. It should say `"ready":true`. Then send yourself a test estimate request.

### Step 5. Connect the real web address
1. In Vercel, open the project, then **Settings**, then **Domains**, and add `benchmarkroofingpro.com` and `www.benchmarkroofingpro.com`.
2. Vercel shows one or two DNS records. Add them where the domain is managed (the current site is on GoDaddy, so most likely GoDaddy: **My Products**, then **DNS**).
3. Wait for Vercel to show a green check (minutes to a few hours). HTTPS is set up automatically.

> **Heads up:** this replaces the current GoDaddy website at that address. Confirm with Josh first, and confirm which domain is his: Google and the current site use benchmarkroofingpro.com, while Facebook links benchmarkroofingpros.com.

### Step 6. After launch
- Add the site to **Google Search Console** (search.google.com/search-console) and submit `https://benchmarkroofingpro.com/sitemap.xml`.
- Put the new web address on the **Google Business Profile**.
- Optional: Google Analytics. Add `NEXT_PUBLIC_GA_ID` (looks like `G-XXXXXXX`) in Vercel and redeploy.

### Making changes later
Edit a file in the `benchmark` folder, then in GitHub Desktop type a short summary (bottom left), click **Commit to main**, then **Push origin**. Vercel republishes the site by itself in about 2 minutes.

Most business details live in these files:

| What | File |
|---|---|
| Phone, email, town, hours, license, insurance, warranties, financing switch | `src/config/site.ts` |
| Reviews, gallery, FAQs | `src/config/content.ts` |
| Cost estimator prices (samples, labelled as samples on the page) | `src/config/pricing.ts` |
| Towns served | `src/config/areas.ts` |
| Services text | `src/config/services.ts` |
| Photos | `public/images/` and `src/config/images.ts` |
| About page story | `src/app/about/page.tsx` |
| Privacy policy (a template: have it reviewed) | `src/app/privacy/page.tsx` |

---

## Before launch: confirm with Josh

**VERIFIED-FACTS.md** lists where every fact on the site came from. Still to confirm:
- Photos, reviews and wording.
- Street address, ZIP and business hours (none are published, so the site shows "Clarkesville, GA" only).
- License number, certifications, workmanship warranty, year founded (none are stated on the site).
- Financing lender and terms (the payment calculator page is off; turn it on with `features.financing` in `src/config/site.ts`).
- Real prices for the cost estimator.
- Which domain he uses.

---

## Part 2: For developers

Requires Node.js 20.9 or newer.

```bash
npm install
npm run dev          # http://localhost:3000
npm run build && npm start
npm run lint
npm run typecheck
```

In development, form submissions are saved to `.leads/` (with photos), so the flow can be tested without accounts.

### Environment variables
Copy `.env.example` to `.env.local` locally, or add them in the hosting dashboard. Never commit real keys; `.gitignore` already excludes `.env*` files except the example.

- `RESEND_API_KEY`, `LEAD_EMAIL_TO`, `LEAD_EMAIL_FROM` (optional, defaults to `Benchmark Roofing <leads@benchmarkroofingpro.com>`), `LEAD_SEND_CONFIRMATION`: email delivery via Resend.
- `LEAD_WEBHOOK_URL`, `LEAD_WEBHOOK_SECRET`: optional JSON webhook (Zapier, Make, a CRM). Payload: `{ receivedAt, business, lead, photos: [{ filename, contentType, base64 }] }`.
- `NEXT_PUBLIC_GA_ID`: GA4. Events: `generate_lead`, `click_to_call`, `estimator_complete`.
- `NEXT_PUBLIC_SITE_URL`: canonical URLs, sitemap and structured data.

In production with no channel configured, the forms say so and show the phone number instead of pretending to send.

### Spam protection
Honeypot field, minimum time on form, a per-instance rate limit (6 requests per 10 minutes per visitor), shared validation in browser and server (`src/lib/lead-schema.ts`), photos resized in the browser and capped at 5 files, 3 MB each, 4 MB total.

### Hosting
Any Node.js host that runs `npm run build && npm start` works. A static-only host (GitHub Pages, plain file hosting) can't run the lead form; `npm run build:preview` makes a static design copy in `./out` whose forms don't send.

### Structure
```
src/app/         pages (App Router) and the api/leads route
src/components/  UI and interactive tools
src/config/      business details, content, pricing, photos
src/lib/         SEO helpers, validation, lead delivery, analytics
public/images/   photos (from Benchmark's Google Business Profile)
scripts/         static preview and single-file demo builds
```
