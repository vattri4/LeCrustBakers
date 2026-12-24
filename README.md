# LeCrust website

Responsive React + Vite landing page for the LeCrust bakery. It is a static site and does not need a database or a running server after build.

## Run locally

Install Node.js LTS, then from this folder:

```bash
npm install
npm run dev
```

## Set the real business details

Edit the `contact` object near the top of `src/main.jsx`:

- `whatsapp`: international number with digits only (country code included, no `+`, spaces, or punctuation), for example `919876543210`.
- `email`: public enquiry email.
- `address`: public location text.

The form opens a WhatsApp message when a number is configured. Until then, it opens an email draft to the configured address. Replace the sample breads, descriptions, images, and Instagram URL with LeCrust’s approved content before launch.

## Build for Hostinger

1. Run `npm install` and `npm run build` on your computer. Vite writes the finished static site to `dist/`.
2. In Hostinger hPanel, open **Websites → Dashboard → File Manager**, then open the document root for the domain (commonly `public_html`).
3. Upload the *contents* of `dist/` into that document root, including `index.html`, the `assets` folder, and `.htaccess`. Do not upload the source folder in place of the built files.
4. If the domain was purchased separately, set its nameservers or DNS records to the values Hostinger shows for the hosting plan. If the domain was bought through Hostinger and attached to the plan, this is usually already connected.
5. Enable SSL for the domain in hPanel and check the site over HTTPS.

After a code change, rebuild and upload the new `dist/` contents. The included `.htaccess` sends unknown paths back to the React entry point for client-side routing.

## Current limitations

The enquiry handoff uses the visitor’s WhatsApp or email app. It does not store submissions or notify the bakery automatically. A hosted form service or backend can be connected later if you want enquiries delivered without relying on the visitor’s app.
