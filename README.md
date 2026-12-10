# leadbutte.org

The LEADButte website. Next.js (App Router) + TypeScript + Tailwind, deployed on Vercel.

## Edit the words

All page copy lives in `content/*.ts`, one file per page. Site-wide switches live in `site.config.ts`.

Text in double brackets is a placeholder: `[[FACT: ...]]` (a number or name to confirm),
`[[STORY: ...]]` (a quote or story that needs written permission), `[[PHOTO: ...]]` (an image brief),
`[[DECISION: ...]]` (needs the steering committee). They show as yellow highlights on previews.

## Switches (`site.config.ts`)

- `launched`: set to `true` only when every placeholder is filled. A launched build fails if any `[[...]]` remains, and turns on search indexing.
- `applicationsOpen`: flips the Apply page from "interest list" to "applications open" (April 2027). Set `applicationUrl` first.

## Forms

`/api/interest` emails sign-ups to info@leadbutte.org through Resend. Set `RESEND_API_KEY` and `RESEND_FROM`
(a verified sender on leadbutte.org) in Vercel. Optional: `INTEREST_TO` to send somewhere else. Until those are set,
the forms tell visitors to email info@leadbutte.org directly.

## Design

Palette from the LEADButte logo: navy, sky and gold, on paper and ink (`tailwind.config.ts`). Logos live in `public/brand`, photos in `public/images` (list in `content/photos.ts`).
Type: Newsreader (headings) and Public Sans (body). No fire or burn-scar imagery in heroes.

## Develop

```
npm install
npm run dev
npm run build   # runs scripts/check-placeholders.mjs first
```

## Before launch

1. Fill every placeholder (see the copy handoff doc).
2. List every URL on the old Wix site and add redirects in `next.config.ts`.
3. Hide /impact from the nav if the alumni check-in has not returned.
4. Domain cutover is done by a person, not by code: point DNS at Vercel from Wix first, then transfer the registrar to DreamHost, keeping the email (MX) records.
