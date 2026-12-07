# Nirvaya by Dr. Ruchi Patel: Clinic Website

> **Legal pages are templates and should be reviewed by a qualified professional before launch.**

React 18 + Vite + Tailwind CSS, React Router, React Hook Form + Zod, react-helmet-async, lucide-react, Framer Motion, EmailJS.

```bash
npm install
cp .env.example .env     # then fill in EmailJS values (see below)
npm run dev              # http://localhost:5173
npm run build            # production build in /dist
```

## Project structure

```
src/
  assets/        logo-full.png, logo-icon.png, hero.webp, doctor-placeholder.jpg, blog/, services/
  components/    Header, Footer, forms, cards, Timeline, Credentials, ... (_disabled/ = switched-off sections)
  data/          siteConfig.js, services.js, testimonials.js, blogs.js, legal.js, about.js
  hooks/         useBooking.jsx (booking modal state)
  pages/         Home, About, Services, Testimonials, Blogs, BlogDetail, Contact, Legal, NotFound
  services/      emailService.js (the ONLY file that talks to the email provider), validation.js
public/          favicon.png, og-image.jpg, robots.txt, sitemap.xml, _redirects (Netlify)
```

## Changing content

| What | File |
|---|---|
| Phone, email, address, **pincode**, hours, WhatsApp, years of experience, feature flags, domain | `src/data/siteConfig.js` |
| Services (13 cards) and Home highlights | `src/data/services.js` |
| Testimonials (**temporary static feedback**) | `src/data/testimonials.js` |
| Blog posts (8 samples; 6 shown first, "Load More" shows the rest) | `src/data/blogs.js` |
| Legal pages | `src/data/legal.js` |
| About bio, timeline, credentials (tabs with no items are hidden) | `src/data/about.js` |

Contact details and hours are defined once in `siteConfig.js` and used in the header, footer, contact page, forms, legal pages and structured data.
Colours live in `tailwind.config.js` (`cream`, `linen`, `sage`, `terracotta`, `espresso`). Fonts: Fraunces (headings) and Figtree (body), loaded in `index.html`.

## Replacing images

* **Doctor photo:** overwrite `src/assets/doctor-placeholder.jpg` (keep the file name). Used on Home and About only.
* **Logo:** overwrite `src/assets/logo-full.png` (header/footer logo). Also replace `public/favicon.png` and `public/og-image.jpg` (social sharing image).
* **Hero:** overwrite `src/assets/hero.webp`. Blog covers: `src/assets/blog/`. Service card images: `src/assets/services/`.

## Email setup (EmailJS)

1. Create a free account at https://www.emailjs.com.
2. **Email Services → Add service** (Gmail works). Copy the **Service ID**.
3. **Email Templates → Create** two templates (a third for feedback and an auto-reply are optional). Set **To email** to `{{to_email}}` and **Reply-To** to `{{reply_to}}`.
   * **Appointment template** variables: `{{from_name}} {{from_email}} {{phone}} {{consultation_type}} {{preferred_date}} {{preferred_time}} {{age}} {{concern}} {{message}} {{clinic_name}}`
   * **Contact template** variables: `{{from_name}} {{from_email}} {{phone}} {{subject}} {{message}} {{clinic_name}}`
   * **Feedback template (optional)** variables: `{{from_name}} {{rating}} {{message}} {{subject}}`. If not set, feedback uses the contact template.
   * **Auto-reply template (optional)**: set To email to `{{to_email}}`, which is the patient's email in this template. Variable `{{patient_name}}` is available. If `VITE_EMAILJS_TEMPLATE_ID_AUTOREPLY` is empty, no auto-reply is sent.
4. **Account → General**: copy the **Public Key**.
5. Put the values in `.env` (see `.env.example`). On Vercel/Netlify add the same variables in project settings.
6. Restart `npm run dev`.

Notes: the app has a 30-second client-side rate limit and a honeypot field. EmailJS keys are public by nature; in the EmailJS dashboard restrict allowed domains. To move to Node/Express + Nodemailer or Formspree, change only `src/services/emailService.js`.

## Re-enabling Success Stories and Instagram

Both components exist in `src/components/_disabled/` and are already wired into `Home.jsx`.
In `siteConfig.js` set `features.showSuccessStories: true` (and add real cases in `SuccessStories.jsx`) and/or `features.showInstagram: true` (and fill `social.instagram` and `social.instagramHandle`).

## Deploying

* **Vercel:** import the repo, framework "Vite", add the env vars. `vercel.json` handles client-side routing.
* **Netlify:** build command `npm run build`, publish directory `dist`. `public/_redirects` handles routing.
* Before launch: set `siteUrl` in `siteConfig.js`, and replace `https://www.example.com` in `public/sitemap.xml` and `public/robots.txt`.

## [PLACEHOLDER] checklist for the client

- [ ] Pincode: currently **360002**; client wrote 350002. Confirm (`siteConfig.js`).
- [ ] CCH (Certificate in Child Health): institute and year (`about.js`, credentials and timeline).
- [ ] Years of experience counter (`siteConfig.yearsExperience`, currently 1+).
- [ ] Year the practice was started (`about.js` timeline) and year range for the CCH entry.
- [ ] Consultation fees (`legal.js`, Pricing Policy) and accepted payment modes.
- [ ] Refund / cancellation window and refund timing (`legal.js`, Refund Policy; currently 24 hours / 7 to 10 working days).
- [ ] Real patient testimonials (`testimonials.js`, currently static samples).
- [ ] Real doctor photo and final logo/favicon/social image (see "Replacing images").
- [ ] Online consultation timings (`siteConfig.hours.online`).
- [ ] "First Class" style badge: add only if confirmed (`badge` field in `about.js`).
- [ ] Website domain (`siteConfig.siteUrl`, sitemap, robots).
- [ ] Instagram link/handle (only if the section is re-enabled).
- [ ] EmailJS account and keys.
- [ ] Legal text reviewed by a qualified professional.
