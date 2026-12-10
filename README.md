# Golden Bird Travels: Kashmir Tour Landing Page

A Next.js (App Router, JavaScript) landing page for Golden Bird Travels, Srinagar, built for Google Ads lead generation and organic SEO.

## Getting started

```bash
npm install
cp .env.example .env.local   # then fill in the values
npm run dev                  # http://localhost:3000
npm run build && npm start   # production
```

## Environment variables

| Variable | Purpose |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Live domain. Used for canonical URLs, sitemap, robots, Open Graph and schema. **Set this before going live.** |
| `NEXT_PUBLIC_GTM_ID` | Google Tag Manager container ID (`GTM-XXXXXXX`). GTM is not loaded when this is empty. |
| `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION` | Google Search Console verification code (the `content` value of the meta tag). Omitted when empty. |
| `NEXT_PUBLIC_GOOGLE_ADS_CONVERSION` | Optional `AW-XXXX/label`, only needed if you fire the Ads conversion directly instead of through GTM. |
| `NEXT_PUBLIC_ENQUIRY_ENDPOINT` | Where forms POST to. Defaults to the built-in `/api/enquiry`. |
| `ENQUIRY_WEBHOOK_URL` | Where `/api/enquiry` forwards each validated enquiry as JSON (Google Apps Script → Sheet/Email, Zapier, Make, n8n, CRM). |
| `ENQUIRY_WEBHOOK_SECRET` | Optional; sent as the `X-Webhook-Secret` header. |

**Enquiry delivery:** if `ENQUIRY_WEBHOOK_URL` is not set, or the webhook fails, the form shows an error with the call/WhatsApp options. It never shows a false success, and the conversion never fires.

## Tracking (GTM dataLayer events)

| Event | When |
| --- | --- |
| `generate_lead` | Only after the server confirms the enquiry was delivered. Use this as the Google Ads conversion trigger. Includes `form_type` and `destination`. |
| `phone_click` | Any `tel:` link (includes `phone_number`, `click_location`). |
| `whatsapp_click` | Any WhatsApp link (`click_location`). |
| `email_click` | Any `mailto:` link. |
| `cta_click` | Primary CTA buttons (`cta_label`, `cta_target`, `click_location`). |

After a successful submission, visitors are sent to `/thank-you`, which is `noindex`. You can also use a page-view trigger on it.

## Editing content

- Business details, nav and contact links: `src/lib/site.js` (set `whatsappIndex` to choose which number is used for WhatsApp)
- Packages: `src/data/packages.js`. Prices are `null` and show "On request" until you add a verified price.
- Stays: `src/data/stays.js`
- FAQs (the FAQ schema is generated from the same data): `src/data/faqs.js`
- Popular search links: `src/data/searches.js`
- Images: `public/images/`

## Photo credits

Photos are from Unsplash (Unsplash License). Photographers include Kabir van Wegen, Divya Agrawal, Rishi Jhajharia, Isa Macouzet, Sudhanshu Yadav, Bharathvaj Ganesan, Devesh Sangwan, Shail Sharma, Abdul Muiz Khan, Sneha Chatterjee, Aaqiib Rasool, and others. Source IDs: rvIGtbhG_ks, ELB1sDPY4Zo, 8jdUZzBU2yU, XHG0uFAlEGM, NO9I3SiTP1w, Vkkg9XoUcZI, DSVbYBt0kHY, 4AQnKaHTTtQ, nHdAkW3f4t0, 5Bd3MEyCciE, 72GwiojCwoI, WRcvDTY9LRU (view at `https://unsplash.com/photos/<id>`).

The "Verified Stays" cards currently use scenic Kashmir photos. Replace them with real photos of your partner hotels, resorts and houseboats.

## Going live (Vercel + GoDaddy domain)

1. **Enquiry webhook (required: forms do not work without it).**
   Create a Google Sheet, open Extensions > Apps Script, paste
   `scripts/google-apps-script/enquiry-webhook.gs`, add the script property `WEBHOOK_KEY`,
   then Deploy > Web app (Execute as: Me, Access: Anyone). Copy the `/exec` URL.
2. **Vercel.** Import the GitHub repo at vercel.com/new (framework: Next.js). Add environment variables:
   - `ENQUIRY_WEBHOOK_URL` = `<Apps Script /exec URL>?key=<WEBHOOK_KEY>`
   - optional: `NEXT_PUBLIC_GTM_ID`, `NEXT_PUBLIC_GOOGLE_ADS_CONVERSION`, `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION`
   `NEXT_PUBLIC_SITE_URL` comes from `.env.production` (`https://goldenbirdtravels.com`).
3. **Domain.** In Vercel > Project > Settings > Domains add `goldenbirdtravels.com` and `www.goldenbirdtravels.com`.
   In GoDaddy DNS set the records Vercel shows (usually `A @ 76.76.21.21` and `CNAME www cname.vercel-dns.com`).
   Remove GoDaddy's own website/forwarding for that domain first, or it will override the records.
4. **Test.** Submit the form on the live site: a row must appear in the Sheet and an email must arrive.
5. **Search Console.** Add the domain, set `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION`, redeploy, submit `/sitemap.xml`.
