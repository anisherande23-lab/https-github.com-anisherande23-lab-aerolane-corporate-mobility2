# AEROLANE Corporate Mobility Website

A dark, premium Next.js 14 landing page for a Pune-focused corporate employee transportation business. The opening hero is a scroll-linked HTML canvas sequence using the 32 supplied JPG frames, converted to WebP and preloaded before playback.

## Stack
- Next.js 14 App Router
- React 18 + TypeScript
- Tailwind CSS
- Framer Motion scroll progress
- HTML5 Canvas frame renderer

## Run locally
```bash
npm install
npm run dev
```
Open http://localhost:3000.

## Build
```bash
npm run build
npm start
```

## Important launch edits
- Replace the working brand name `AEROLANE` throughout the page if a different registered brand name is chosen.
- In `app/page.tsx`, replace `YOUR_BUSINESS_EMAIL@example.com` in the enquiry form with the official business inbox. The current form uses the visitor's default email app and is a front-end placeholder, not a server-side lead database.
- Confirm actual fleet size, vehicle model, service coverage, insurance/permit status and driver onboarding process before publishing factual claims. Copy is intentionally framed as a proposed service model rather than claiming existing certifications or contracts.

## Frame sequence
`public/sequence/frame_001.webp` through `frame_032.webp` are the user's supplied 32-frame sequence. The canvas uses contain-fit scaling to preserve the complete image on desktop and mobile.
