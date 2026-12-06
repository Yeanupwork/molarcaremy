# Add 3 new announcement slides and feature the MIMS recognition

## What gets added (top of the Announcements carousel, newest first)
1. **MolarCare RinseGard – Recognition by MIMS** (featured, slide 1) — the MIMS poster image, subtitle "The First Original Innovative Treatment Solution from Malaysia", full caption with "officially listed" in bold.
2. **Theragon x PERDIM: On-Ground Event – PERDIM AGM @ Terengganu!** — the 4 PERDIM AGM photos as a one-at-a-time slideshow (same as the existing PERDIM site visit slide).
3. **Theragon x Disruptive Doctors Conference 2026 – Menara KEN!** — the conference collage image.
Captions are used as written (the "responsible + Antibiotic Use ... Stewardship ," typo kept unless you say otherwise). Events cards already exist for all three and stay unchanged.

## How the MIMS slide is highlighted
- **Opens first**: it becomes slide 1, so it shows on arrival and the pop-up's "View more" lands right on it.
- **"Featured" ribbon**: small gold/red badge "Featured · MIMS Recognition" above the title, matching the poster's red-and-gold colours.
- **Accent frame**: a thin red/gold border and soft glow around this card only, so it stands out from ordinary slides.
- **Subtitle line**: "The First Original Innovative Treatment Solution from Malaysia" in navy italic under the title.
- **Pause on featured**: the carousel waits longer on this slide (or never auto-advances away from it until the visitor moves on).
- **Dot marker**: its navigation dot shown as a small star/gold dot so it's findable after browsing.
- **Clear button**: "Read More" becomes a filled navy "View Recognition" button that opens the poster full-size.

## Technical details
- Images uploaded as CDN assets (`lovable-assets create`) into `src/assets/*.asset.json`; verify they load on the published URL, falling back to bundled files if not (as previously needed).
- `src/data/announcements.ts`: extend `Announcement` with optional `featured?: boolean`, `subtitle?: string`; prepend ids 10 (MIMS, featured), 9 (PERDIM AGM, `images` x4), 8 (Disruptive Doctors).
- `src/pages/Announcement.tsx`: conditional badge, subtitle, border classes, styled dot and button when `featured`; render `*text*` as bold in carousel description (reuse Events logic).
- Check desktop and mobile in the browser.

## Optional ideas
- Also add the featured badge to the home page Announcements section.
