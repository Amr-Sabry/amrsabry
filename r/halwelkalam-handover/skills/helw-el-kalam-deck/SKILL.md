---
name: helw-el-kalam-deck
description: Edit, extend, export or republish the HELW EL KALAM with Akram Hosny show deck (late-night show, حلو الكلام) while keeping its brand, wording and layout rules.
---

# HELW EL KALAM deck

The deck is a 23-slide, 16:9 pitch for «حلو الكلام», Egypt's new late-night entertainment platform hosted by Akram Hosny. Use this skill for any change to it: a slide's text or image, a new slide, a new export (PDF / PPTX), or republishing.

## Where it lives

| What | Where |
|---|---|
| Live deck (open) | `https://aromahub.studio/halwelkalam-deck` = `r/halwelkalam-deck.html` + images in `r/halwelkalam-deck-files/` in the public repo `Amr-Sabry/amrsabry` (Vercel deploys every push to `main`) |
| Handover page | `https://aromahub.studio/halwelkalam-handover` = `r/halwelkalam-handover.html` + `r/halwelkalam-handover/` |
| Offline source | `HelwElKalam_Source.zip` on the handover page: `deck.html` + `images/` |

## Brand rules (do not drift)

- **Canvas:** 1920 × 1080, one `<section>` per slide, inline styles.
- **Background:** the darkened royal-blue pleated curtain (`bgc_B.jpg`), full-bleed, on every slide that is not a full-bleed photo. Cards on it: `background: rgba(8,12,30,0.55)`.
- **Type:** Montserrat 700–800 for titles, DM Sans for body, Cairo for Arabic. Eyebrows: Montserrat 600, 24 px, letter-spacing 6 px, uppercase, gold `#D4A853`.
- **Colours:** ivory `#F4F0E6`, body `#DDE0EA`, muted `#D6D9E4` / `#AEB3C8`, gold `#D4A853`.
- **Embossed gold title word** (the key word of each title):
  `color:#F7D08A;text-shadow:0 1px 0 #E9A85E,0 2px 0 #D9844F,0 3px 0 #B4566A,0 4px 0 #9A4374,0 5px 0 #84376B,0 6px 0 #6E2C60,0 7px 0 #5A2352,0 12px 22px rgba(0,0,0,.5),0 0 28px rgba(255,186,110,.35)`
- **Footer:** `HELW EL KALAM` wordmark bottom-left (Montserrat 800, 20 px, letter-spacing 4 px, `#F7D08A`) and the slide number bottom-right (Montserrat 600, 24 px).
- **Layout safety:** section padding 128 px all round; put flow content in a fixed-size wrapper (e.g. `width:772px;height:792px`) so viewers that ignore large paddings do not overflow. Over busy photos add a local dark gradient behind text, never a global one that dims the logo in the image.
- **Logo:** English marquee **HELW / EL KALAM** in bulb-lit 3D letters + **WITH AKRAM HOSNY**. Never the old square-Kufic LED logo.

## Wording rules

- Use the client's own text verbatim (format bible «Final LNS copy» and the director's segment copy). No invented names, numbers, claims or filler. Only words that describe an old set may be changed to match the current set (OPTION02).
- Keep the cover lines: "Egypt's new late-night entertainment platform" and "The format is fixed. The night is unpredictable."
- Closing lines: "Every night is a premiere" and «حلو الكلام و بكره حيبقى أحلى».

## Slide order (current)

1 Cover · 2 The Presenter · 3 Beyond the buzz · 4 Built for Gen Z · 5 The Opportunity · 6 The Big Idea · 7 Format DNA · 8 The Segments · 9 What's trending tonight? (desk) · 10 Opening segment · 11 Two prerecorded comedy sketches · 12 Celebrity guest · 13 The Door · 14 The Music Zone · 15 The Open Stage · 16 The Studio (map) · 17 The Energy · 18 Visual Signature · 19–21 The studio (set images) · 22 Digital Presence · 23 Closing.

## Making a change

1. Edit the slide's `<section>` in the deck HTML (or the editable Slides source if you have it). Images go in the images folder at 1920 px or larger, JPEG.
2. For new images, use the **akram-hosny-show-renders** skill so the presenter, logo, band and set stay consistent.
3. Look at every changed slide as a 1920 × 1080 screenshot before publishing: text readable over the curtain, nothing overflowing, the logo in the photo not covered by a title.
4. Republish: commit the HTML and images to `r/` in `Amr-Sabry/amrsabry` on `main`, wait for the Vercel deploy, open the live URL and check.

## Exports

- **PDF:** screenshot each slide at 1920 × 1080 (hide the deck's navigation bar `#bar,#hit`), save JPEG q≈88, place one per 960 × 540 pt page.
- **PPTX:** one full-bleed image per slide (16:9) and the slide's text in the speaker notes; validate the file before sharing.
- After any export, update the files on the handover page and add a line to its Updates list.

## Checks before you call it done

- Every slide 16:9, no text cut off, no overlap with faces or the logo in images.
- Presenter in the navy suit and burgundy-purple striped tie in every studio image (sketch costumes excepted).
- Spelling of HELW EL KALAM and WITH AKRAM HOSNY in images.
- Links on the handover page return 200 and the WhatsApp preview image (`og.jpg`) shows the cover.
