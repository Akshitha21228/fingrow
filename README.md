# Fingrow Financial Solutions

An original, responsive financial-services website. React 18, Vite, Tailwind CSS, Framer Motion, React Router and Lucide React. The Manrope and Inter variable fonts are installed via Fontsource and bundled locally.

## Run locally

Install Node.js 20.19+ (22 LTS or newer recommended), then open this folder in VS Code.

```bash
npm install
npm run dev
```

Open the URL printed by Vite (normally http://localhost:5173). Do not open index.html directly.

Production build:

```bash
npm run build
npm run preview
```

The deployable website is generated in `dist/` (a prebuilt version is also included in this ZIP). If deploying to Netlify, a SPA redirect is included. For Vercel, an equivalent rewrite is included. On another static host, configure all unknown paths to serve index.html so deep links work.

## Pages and features

- Home: sticky navigation, split photographic hero, all eleven service cards, benefits, four-step process, About section, FAQ accordion and CTA.
- About: introduction, values, benefits and process.
- Services: live category filters and search, eleven dedicated detail routes and product-specific enquiry links.
- Contact: preselected service, form validation, preview-mode enquiry draft, optional API delivery, configured contact channels.
- Privacy and terms: visibly labelled drafts for business and compliance review.
- Custom responsive CSS, Tailwind utilities, local image files, reduced-motion support, keyboard-accessible controls, mobile menu and configurable floating WhatsApp contact.

## Configure for the business

Copy `.env.example` to `.env.local` and fill verified values. Restart Vite after changing them.

```env
VITE_CONTACT_EMAIL=
VITE_CONTACT_PHONE=
VITE_WHATSAPP_NUMBER=
VITE_OFFICE_ADDRESS=
VITE_LINKEDIN_URL=
VITE_INSTAGRAM_URL=
VITE_FACEBOOK_URL=
VITE_ENQUIRY_ENDPOINT=
```

WhatsApp requires the international number without plus sign, spaces or punctuation (e.g. India country code plus the actual verified mobile number). Do not add invented details.

### Enquiry delivery

The default website is a front-end demo: the form prepares a draft in memory and does **not** silently save personal data or pretend to send it. Users can copy a draft; when an email is configured, they can also open their mail client.

For real enquiries, connect your secure HTTPS backend using `VITE_ENQUIRY_ENDPOINT`. The website POSTs JSON with name, phone, email, service, message and consent. Configure CORS for your deployment origin and return a successful 2xx status only when the enquiry has actually been accepted. Implement server-side validation, spam/rate limiting, appropriate privacy practices, access controls, retention and deletion. Never put secrets in VITE_ environment variables, because they are exposed to the browser. This project does not contain a backend or CRM.

Before launch, confirm the actual service portfolio and business identity, contact details and approved copy; replace policy drafts with reviewed final policies, and confirm whether the business is a lender, intermediary or another role. Enabling the enquiry endpoint requires approved data-handling and provider arrangements. No rates, guaranteed approval, partner affiliations or customer counts are invented.

## Files

```text
src/
  components/
    UI.jsx          Reusable logo, buttons, cards, reveal and photography
    Layout.jsx      Header, footer, mobile nav, WhatsApp, scroll
    Sections.jsx    Homepage content sections
  pages/
    Home.jsx
    About.jsx
    Services.jsx    Catalog and detail page
    Contact.jsx
    Legal.jsx
  App.jsx           Routes
  config.js         Environment-based contact configuration
  services.js       Service catalog and FAQ content
  main.jsx
  styles.css        Responsive visual design
public/
  images/           Three included photographs
  favicon.svg
  _redirects
.env.example
package.json
package-lock.json
vite.config.js
tailwind.config.js
postcss.config.js
vercel.json
```

## Design and content notes

- Deep Navy #102C46, Emerald #087F5B, Champagne Gold #D4AF6A, Background #F4F7F6, White #FFFFFF, Secondary Text #536575, Borders #DCE5E2.
- The logo is a proposed original wordmark and growth icon, not the company's confirmed brand artwork.
- Service categories and journey were informed by the requested reference website: https://starpowerzdigiloans.com/our-services-details . No site design, copy, images, statistics or contact information were copied.
- Photographs were downloaded from Pexels and are included for offline use. Image sources and photographer attribution are in `IMAGE_CREDITS.md`; depicted people are stock models, not actual Fingrow staff or customers.
