# Geekon Technologies — Corporate Website

A responsive corporate website and project portfolio for Geekon Technologies (GOT), built with React, TypeScript and Vite.

## Included

- Corporate homepage, company overview and working approach
- Services: web/mobile development, software/business systems, AI/automation, creative and digital media
- Product portfolio: WINRIDE, Recovery+, Stockpile, Berea Library and FIX-It
- AI and innovation section with responsible-use positioning
- Creative work: AIM Marketing, Krsny Paint and IOI Photography
- Contact links, WhatsApp, email and social profiles
- Existing GOT logo and public SEO verification assets

## Requirements

- Node.js 22 or later recommended
- npm 10 or later recommended

## Run locally

From this directory (the directory containing `package.json`):

```bash
npm install
npm run dev
```

Open the local URL printed by Vite, usually `http://localhost:5173`.

## Production build

```bash
npm run build
npm run preview
```

The production output is generated in `dist/`.

## Render deployment

For a Render **Static Site**:

- Build command: `npm install && npm run build`
- Publish directory: `dist`

No backend service is required for this static corporate website. Contact links use `mailto:` and WhatsApp. If a form or CRM integration is added later, configure its endpoint separately and do not expose private API keys in frontend code.

## Project content and accuracy

Product stages are presented conservatively. WINRIDE and Recovery+ link to their known deployments. Stockpile's detailed capabilities and current stage should be confirmed before publishing detailed claims. Berea Library and FIX-It are identified as projects at early/concept stages. AI features described as opportunities or exploration are not represented as released functionality unless explicitly stated.

## Brand

The existing GOT logo is stored at `public/got-logo.png`. The visual system uses GOT's navy and green palette.

## Before production release

1. Confirm current product stages and public demo URLs.
2. Confirm the public corporate domain and update canonical/Open Graph URLs in `index.html` if it changes.
3. Verify all social links and contact details.
4. Run `npm run build` and inspect the deployed site on desktop and mobile.
