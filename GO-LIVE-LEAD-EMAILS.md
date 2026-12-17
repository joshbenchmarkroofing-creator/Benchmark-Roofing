# Go-live checklist: getting website leads by email

**Right now:** if someone fills out a form on the live site, nothing is sent anywhere. The form politely tells them that online requests aren't switched on yet and shows the phone number to call. Nobody's details are lost or stored.

**After these steps:** every Free Estimate and Inspection request arrives as an email to Josh, with the homeowner's photos attached. Pressing Reply writes straight back to the homeowner.

Only two settings are needed to switch email on: **the address leads go to** and **a Resend API key**. Everything else is already built.

---

## 1. Pick the inbox that gets the leads
- Any email address works, including Gmail. For example, Josh's own email (josh.benchmarkroofing@gmail.com) or something like `office@benchmarkroofingpro.com` if he gets one.
- To send leads to more than one person, separate the addresses with commas: `josh@example.com, office@example.com`.

## 2. Sign up for Resend (the email-sending service)
1. Go to resend.com and create a free account. The free plan easily covers a roofing company's lead volume.
2. Ideally the account is in Josh's name, or the business's, so he owns it.

## 3. Verify the domain benchmarkroofingpro.com in Resend
This lets emails come from `leads@benchmarkroofingpro.com` and keeps them out of spam.
1. In Resend, open **Domains**, then **Add Domain**, and enter `benchmarkroofingpro.com`.
2. Resend shows a few DNS records (TXT and MX). Add them exactly as shown wherever the domain is managed (GoDaddy, Namecheap, Google/Squarespace Domains, Cloudflare, and so on).
   - First confirm who controls this domain's settings. Google and the current GoDaddy site use benchmarkroofingpro.com, while Facebook links benchmarkroofingpros.com.
3. Back in Resend, click **Verify**. It usually turns green within minutes, though it can take up to a few hours.

> **Want to test before the domain is verified?** Set `LEAD_EMAIL_FROM` to `onboarding@resend.dev`. Resend then only delivers to the email you signed up with, which is fine for a test. Remove that setting once the domain is verified.

## 4. Create the API key
1. In Resend, open **API Keys**, then **Create API Key**.
2. Give it a name like "Benchmark website" and choose **Sending access**.
3. Copy the key, which starts with `re_`. Treat it like a password: don't email it or paste it into the website code.

## 5. Add the settings on the host (Vercel)
In Vercel, open the project, then **Settings**, then **Environment Variables**, and add these for **Production**:

| Name | Value | Needed? |
|---|---|---|
| `RESEND_API_KEY` | the `re_...` key from step 4 | **Required** |
| `LEAD_EMAIL_TO` | the inbox from step 1 | **Required** |
| `NEXT_PUBLIC_SITE_URL` | `https://benchmarkroofingpro.com` | Recommended |
| `LEAD_EMAIL_FROM` | Leave it out to use `Benchmark Roofing <leads@benchmarkroofingpro.com>` | Optional |
| `LEAD_SEND_CONFIRMATION` | `true` to also send the homeowner a "we got your request" email | Optional |

Then open **Deployments**, then **Redeploy**, because settings only take effect on a new deploy.

## 6. Check that it's switched on
Visit `https://benchmarkroofingpro.com/api/leads` in a browser. You should see:
```
{"email":true,"webhook":false,"ready":true}
```
If `email` is `false`, one of the two required settings is missing, or the site wasn't redeployed. This page never shows the key itself.

## 7. Send a test lead
1. On your phone, open the live site and tap **Free Estimate**.
2. Fill it out with your own name and email, and attach a photo.
3. You should see "Estimate request received" on screen.
4. Within a minute, the lead inbox gets an email titled **"New estimate request: [name] ([ZIP])"** with every detail and the photo. Check the spam folder the first time, and mark it "Not spam" if needed.
5. Press Reply and check that it goes to the email you typed on the form.
6. Repeat once from **Schedule an Inspection**.

## If something goes wrong
- **The form says "We couldn't send your request just now":** the settings are there, but Resend refused the email. In Vercel, open **Logs** and search for `Resend`.
  - `403` usually means the domain isn't verified yet.
  - `401` means the API key is wrong.
- **The form says "Online requests aren't switched on yet":** a required setting is missing, or the site needs a redeploy.
- In every failure case, the homeowner sees the phone number as a tap-to-call link, so no lead hits a dead end.

## Built in already
- Spam protection, with a hidden trap field and a minimum time on the form.
- Basic rate limiting, at most 6 requests per visitor per 10 minutes.
- Photo uploads: up to 3 MB each, resized on the phone before sending.
- An optional second channel for a CRM, Zapier or Google Sheets (`LEAD_WEBHOOK_URL`), if Josh ever wants one.
