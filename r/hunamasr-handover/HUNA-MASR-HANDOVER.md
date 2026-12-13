# هنا مصر (Huna Masr): Project Handover

Last updated: 9 December 2026 · Client: UMS · Studio: Aroma Studios
Live page: https://aromahub.studio/hunamasr-handover

This file is the complete handover for the «هنا مصر» talk-show pitch. A person or another Claude should be able to continue the project from this file alone. The companion skill (`huna-masr-project/SKILL.md`) holds the same rules in a form Claude loads automatically.

---

## 1. The project in one paragraph

«هنا مصر» is a prime-time Egyptian talk show pitched as an original format by UMS. The idea: **the programme is the brand, not the presenter**. The presenters are "different voices of one master brand" (tagline: *ONE BRAND. DIFFERENT VOICES.*). It aims to be the place Egypt turns to every night for credible news, immediate updates, transparent information, balanced perspectives and trusted context, and it also shows the best of Egypt (human stories, achievements, nationwide success). Market gap: today's shows are either presenter-led or headline-led; nobody owns the full Egyptian conversation. UMS advantages: nationwide reporters network, best studios, crew and calibres, government relations, access to decision-makers.

Every story answers five questions: what happened, why it matters, how it affects people, what people think, what happens next.

## 2. Format

- Five nights a week, two blocks a night: **Block 1** daily news update (40–45 min) and **Block 2** a specialist genre (40–45 min).
- Once a week, an extended 45-minute edition on serious social issues (addiction, divorce, family breakdown, violence, youth, education, mental and social pressure), built around reports, real cases, experts, families, authorities and solutions.

| Day (slide 20) | Second block | Content |
|---|---|---|
| Tuesday | Mahmoud Saad | Light entertainment / personal; once a month a major religious or intellectual figure (e.g. Ali Gomaa) |
| Wednesday | Mahmoud Saad | Family success stories (sports, business, entertainment, medicine) |
| Saturday | Sherif Mounir | Discover Egypt: culture, crafts, people nationwide |
| Sunday | Hazem Emam / Mohamed Fadl | Weekly sports, supported by United Sports (المتحدة للرياضة) |
| Monday | Eman El Hossary / Kholoud Zahran | Social deep dive / major special |

Daily news presenter options: Eman El Hossary, Kholoud Zahran, Heba Galal.
**Open:** slide 9 shows a different day layout (Sat–Wed: social/arts, social/arts, cultural, sports, economic 2H). Slides 9 and 20 must be reconciled before the pitch.

## 3. Presenters (letters A–G are used in every file name)

| Key | Presenter | Role | Mood 1 · Dramatic location | Mood 2 · Warm location |
|---|---|---|---|---|
| A | محمود سعد Mahmoud Saad | Human voice of the brand, 2 nights/week | Ramses Station, Cairo | Grand Egyptian Museum, Giza |
| B | حازم إمام Hazem Emam | Weekly sports | Match night, a Cairo stadium | Nile Promenade, Zamalek |
| C | محمد فضل Mohamed Fadl | Weekly sports | Talaat Harb Square, Downtown | New Cairo Boulevard |
| D | إيمان الحصري Eman El Hossary | Daily news / social deep dive | Khan El Khalili | Cairo Opera House |
| E | خلود زهران Kholoud Zahran | Daily news / social deep dive | Alexandria Corniche | New Alamein seafront |
| F | هبة جلال Heba Galal | Daily news option | Mamluk courtyard, Islamic Cairo | Baron Empain Palace, Heliopolis |
| G | شريف منير Sherif Mounir | Discover Egypt, 1 day/week | Luxor Temple | Bibliotheca Alexandrina |

## 4. Approved visual direction

**Cover:** the carpet image. A red hand-woven Egyptian carpet hangs on the wall (never on the floor) with «هنا مصر» woven in ivory Nastaliq; in front, a carved Egyptian chair and a mashrabiya side table. Nothing covers the word. File: `huna-masr-carpet-logo.jpg`.

**Poster Cinematography (presenter key art), two moods:**
- Presenter still and sharp in the centre; Egyptian passers-by flow past with motion blur; a different real Egyptian location every time.
- 24mm lens, Dutch angle about 15°, camera at chest height, framed from the thighs up.
- **Scale is the most repeated mistake:** the presenter's head must sit at the same height as the people next to them, never taller. Same light colour and direction as the crowd.
- Presenter face, hairstyle and clothes exactly as the reference.
- Mood 1 Dramatic: low-key, night, teal and orange grade. Mood 2 Warm: golden hour, joyful, honey gold / butterscotch / coral / cream / soft turquoise, modern and landmark Egypt (not only popular districts).
- No text or logo inside generated images. The logo is added afterwards as flat 2D white, centred, visually calm.

**Studio set · FLOW, FORM, MEMORY:** contemporary Egyptian architecture. The Nile is a continuous line of light in a glossy black floor; the triangle is the base form; materials are Egyptian stone, bronze, natural wood and smoked glass; warm memory, cool flow; Cairo skyline at sunset behind the desk.

**Presenters in the set (approved warm dramatic):** 9:16, waist-up, 85mm, warm amber-bronze key from the left at ~2700K, set light lines dimmed to thin warm gold, deep orange sunset outside. Files `huna-masr-set-warm-A…G.jpg`. The final slide is a face-aligned collage of the seven in slanted strips with gold separators.

## 5. Brand system

Logo: «هنا مصر» in Nastaliq lettering (`Logo/logo.svg`, PNG white and dark). In the deck and on images it sits in the centre, white, flat 2D, no yellow shadow. Presenter names on posters use the same Nastaliq spirit (Noto Nastaliq Urdu as the working font).

Palette (the decor's materials):

| Token | Hex |
|---|---|
| Background | #0C0C0B |
| Egyptian stone | #86735F |
| Dark stone | #222120 |
| Bronze | #94734E |
| Natural wood | #69503A |
| Smoked glass | #4F5556 |
| Nile light | #C5E3FB |
| Warm heritage | #2C1F14 |
| Cool flow | #121B21 |
| Gold accent | #C9A26B |
| Cream text | #EFE7DA / #E9DFD0 |

Fonts (all in `Fonts/`): Bebas Neue (display), Oswald Regular/Medium/SemiBold (labels and numbers), Montserrat Regular/Medium (English text), Noto Kufi Arabic Medium/Bold (Arabic), Noto Nastaliq Urdu Bold (names in the logo's spirit).

Deck backgrounds: cinematic Egyptian plates (mashrabiya light, Khan El Khalili brass lamps, brass engraving, arabesque wood, stained glass, arches) under a dark overlay. **No gradients at all** (the pink gradient was rejected and all gradients removed).

## 6. Ready prompts (Higgsfield, model `seedream_v5_pro`)

"image 1" is the presenter reference photo. Change only what is in square brackets.

**Poster · Mood 1 Dramatic (16:9)**
```
Cinematic film still, 16:9, 24mm wide lens, dynamic Dutch angle with the camera tilted about 15 degrees, camera at chest height, framed from the thighs up. Location: [REAL EGYPTIAN LOCATION, e.g. Ramses Station, Cairo, at night]. The person from image 1 stands still and sharp in the centre: exactly the same face, same features, same hairstyle and the same clothes as image 1; do not change the person. SCALE IS CRITICAL: Egyptian men and women walk past within arm's reach of the presenter, their heads and shoulders at the same height as the presenter's; the presenter is normal human size and never rises above the nearest passers-by. The passers-by are motion-blurred streaks with Egyptian faces and everyday Egyptian clothes. The presenter is lit only by the location light, with the same colour and direction as the crowd. Dramatic low-key light, deep shadows, teal and orange grade, film grain, shallow depth of field. No text, no logo.
```

**Poster · Mood 2 Warm (16:9)**
```
Cinematic film still, 16:9, 24mm wide lens, dynamic Dutch angle with the camera tilted about 15 degrees, camera at chest height, framed from the thighs up. Location: [MODERN OR LANDMARK EGYPTIAN LOCATION, e.g. Grand Egyptian Museum, Giza]. The person from image 1 stands still and sharp in the centre: exactly the same face, same features, same hairstyle and the same clothes as image 1; do not change the person. SCALE IS CRITICAL: Egyptian men and women walk past within arm's reach, heads and shoulders at the same height as the presenter's; the presenter never rises above the nearest passers-by. Passers-by are motion-blurred streaks, smiling, Egyptian faces, light everyday clothes. Warm, bright, joyful golden-hour light, soft sun flare, palette of honey gold, butterscotch, coral, cream and soft turquoise. The presenter is lit by the same sun as the crowd. No text, no logo.
```

**Presenter in the set · Warm Dramatic (9:16)** (image 2 = a set render, e.g. deck slide 36/68)
```
Vertical 9:16 portrait, waist-up, 85mm lens, eye level. The person from image 1, with exactly the same face, hairstyle and clothes, stands in the studio set from image 2: carved Egyptian stone walls, bronze triangular panels, mashrabiya screens, a glossy black floor with Nile-like light lines and the Cairo skyline at sunset behind glass. Warm amber-bronze key light from the left at about 2700K with soft falloff; the set's light lines dimmed to thin warm gold; deep orange sunset outside; rich blacks, shallow depth of field. No text, no logo.
```

**Cover · carpet on the wall (16:9)** (image 1 = the logo)
```
Cinematic still, 16:9. A large hand-woven Egyptian carpet hangs on the wall, never on the floor, in deep red, navy, orange and ivory. The words from image 1 are woven into its centre in ivory, keeping the exact Nastaliq letter shapes of image 1. In front of it: a carved Egyptian wooden chair and an octagonal mashrabiya side table with a brass tea set. Lantern light, dark room, dramatic warm side light. Nothing stands in front of the woven words. No other text.
```

**Swap the character in any reference image** (standing rule: only the character changes, everything else including colours stays)
```
Keep this image exactly as it is: same composition, camera, lens, lighting, colour grade, background, crowd and every colour. Replace only the main character with the person from image 2: exactly the same face, features, hairstyle, body and clothes as image 2, in a pose that suits the scene, at the same size and scale as the original character relative to the people around. Do not change anything else.
```

## 7. How the work is produced

1. **Images:** Higgsfield `seedream_v5_pro`. Upload the reference (media_upload → HTTP PUT the file → media_confirm), then `generate_image_batch` (up to 12 jobs) and `jobs_wait`; download each `result_url`. Posters 16:9 (2720×1536), portraits 9:16. A batch takes 5–10 minutes. Open every image and check scale, face and hands before using it.
2. **Logo:** never let the model draw it. Generate the plate without the logo, composite the exact `logo.svg` in white, and only when the logo must belong to the image (carpet) do a re-render pass over the composite.
3. **Deck:** slides are HTML/CSS at 1920×1080, rendered with Playwright to PNG and PDF. The editable PowerPoint is rebuilt from the same elements with pptxgenjs (positions in px/144 inch). Presenter names in Arabic use Noto Nastaliq Urdu; Arabic text uses `rtl` paragraphs and `ar-EG`.
4. **Arabic deck:** produced from the English PowerPoint by mirroring every slide right-to-left, translating each text box (Modern Standard Arabic), switching to Noto Kufi Arabic and fitting sizes. The decor pages (slides 38–77) are images and stay in English in both versions.
5. **Collage:** faces detected with OpenCV YuNet, eye-to-mouth distance normalised to 50px, face centre at y=215, seven slanted strips (46px slant), gold separators.
6. **Publishing:** the handover lives on Aroma Hub at `/hunamasr-handover` (files in `r/hunamasr-handover/` of the hub's GitHub repo, deployed by Vercel). A copy also lives as a Claude artifact.

## 8. Decisions

**Approved**
- Carpet-on-the-wall image as the cover.
- Poster Cinematography in two moods (dramatic and warm) with a Dutch lens.
- Deck colours = the decor materials (wood, brass, arabesque), dark ground.
- Cinematic Egyptian backgrounds in the deck (mashrabiya, Khan El Khalili brass, arabesque) with the logo in the centre for importance.
- Presenters in the set with warm dramatic light; split collage on the last slide.
- One merged presentation: talk-show deck + Poster Cinematography (English) + decor.

**Rejected (do not repeat)**
- Pink gradient, and gradients in general.
- Pasting the logo over reference images; the client wants a generated concept, not a mockup.
- Qasr El-Nil lions behind Hazem Emam (wrong); replaced by a stadium.
- Cool blue light on the set portraits.
- Carpet on the floor, or anyone covering the woven word.
- Presenter larger than the surrounding crowd.
- The old yellow/orange paper-peel deck direction (superseded by this concept).

## 9. Open items

- Hazem Emam's stadium poster is not Dutch-tilted like the others.
- Eman El Hossary's set portrait is full-body; the others are waist-up.
- Decor pages (slides 38–77) are flat images in the PowerPoint, English in both versions.
- The logo inside the PowerPoint is PNG; the SVG is in `Logo/`.
- The PowerPoint has no master layouts; each slide is built on its own.
- Small gap next to "UMS" on the English cover; the El-Sayed family line on slide 15 has an extra indent in the English deck (fixed in the Arabic deck).
- Slide 9 and slide 20 show different day schedules.
- Slide 15 (English) lists "Farouk Flux + Ahmed Flux"; this is almost certainly Farouk El Fishawy + Ahmed El Fishawy (written that way in the Arabic deck). Confirm and fix the English slide.

## 10. File index

| File | What it is |
|---|---|
| `Huna-Masr-Talk-Show-EN.pptx` | Full English deck, 78 slides, editable text |
| `Huna-Masr-Talk-Show-AR.pptx` | Arabic deck, right-to-left (decor pages remain English images) |
| `Huna-Masr-Talk-Show-EN.pdf`, `Huna-Masr-Talk-Show-AR.pdf` | PDFs for viewing and sending |
| `Huna-Masr-Fonts-Logo.zip` | The nine fonts, `logo.svg`, white and dark PNG |
| `HUNA-MASR-HANDOVER.md` | This file |
| `huna-masr-project-SKILL.md` | Skill for any Claude to continue the project |
| `huna-masr-dramatic-A…G.jpg` | Mood 1 posters, 2720×1536 |
| `huna-masr-warm-A…G.jpg` | Mood 2 posters |
| `huna-masr-set-warm-A…G.jpg` | Presenters in the set, 9:16 |
| `huna-masr-presenters-set-collage.jpg` | Final-slide collage |
| `huna-masr-carpet-logo.jpg` | Approved cover |
| `huna-masr-logo-anim-v5.blend` | Blender logo animation (earlier paper direction) |

Deck slide map: 1 cover · 2–21 talk show (vision, brand, market, gap, UMS advantage, programme, presenters' nights, week, name) · 22–36 Poster Cinematography (A–G dramatic, then A–G warm) · 37–77 set design · 78 collage.
