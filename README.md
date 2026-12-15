# Ancestors & Anecdotes

Website for Ancestors & Anecdotes, a genealogy and family history research service based in Cape Town, South Africa.

## Tech stack

- React 19
- Vite 8
- Tailwind CSS v3
- Framer Motion
- GSAP with ScrollTrigger
- Netlify Functions and Resend for the contact form

## Run locally

1. Run `npm install`.
2. Run `npm run dev`.
3. Open the local address that Vite prints.

The contact form needs a Netlify dev server and the Resend environment variables. See `netlify/functions/send-contact.js`.

## Build

Run `npm run build`. The output goes to `dist`.