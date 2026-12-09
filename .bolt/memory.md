# Project memory

## Product intent & audience

- Single-page premium marketing site for Singh Homeopathic Clinic, Ludhiana (Dr. Devinder Singh, BHMS (Pb), 21 yrs experience).
- Audience: local patients in Ludhiana seeking homeopathic consultation; tone must feel like a private clinic, not a template.
- Verified business facts (phone 0161-2425853, address, timings Mon–Sat 10–2 & 5–8, Sunday closed) live in `src/config/clinic.ts`; only verified info may be published — no invented reviews, ratings, facilities, or doctor portraits.

## Brand personality & voice

- Calm, sophisticated, reassuring; "thoughtful care, a calmer approach."
- Careful medical-claims discipline: no guaranteed cures or unverified outcomes; appointment requests explicitly "subject to confirmation by the clinic" (no backend claim of auto-booking).

## Visual design & UX direction

- Palette: Deep Plum #49364F, Muted Lavender #88718E, Soft Lilac #E9DFEC, Warm White #F9F6F2, Dusty Rose #C9A6AD, Charcoal #302D32. Distinct from prior navy/sage designs.
- Playfair Display headings, Manrope body; generous whitespace, soft rounded corners, subtle shadows, editorial photography with overlapping rounded frames.
- Section patterns: sticky header with smooth-scroll nav + mobile hamburger; centered hero collage; credentials strip with thin separators; icon cards on lilac; horizontal→vertical responsive timeline; alternating-size 3-image gallery; plum-background contact/footer.
- Mobile: fixed bottom CTA bar (Call Now / Book Appointment), fully responsive 360–1440px, no horizontal scroll.

## Decisions, constraints & rationale

- Stack per `.bolt/prompt` (Vite/React/TS/Tailwind/lucide-react, `@/` alias); no extra UI packages.
- Appointment form validates all fields, blocks Sundays/past dates, stores requests in a Supabase table (insert-only for anon); confirmation screen shows entered details + Call Clinic (`tel:+911612425853`).
- Google Maps embed + directions links wired; Google Business Profile URL configurable in `src/config/clinic.ts` (placeholder until real URL provided).
- Stock/representative photography used, never presented as the actual doctor; doctor photo placeholder swappable via config.
- SEO: title, meta description, canonical, Open Graph, structured data, proper heading hierarchy, descriptive alts.

## Open questions & assumptions

- Real Google Business Profile URL and actual doctor photo still pending — replace placeholders in `src/config/clinic.ts`.
- Appointment requests are stored in DB only; no notification path to the clinic yet (email/SMS integration may be wanted later).
- Copyright year fixed at 2026 per spec.