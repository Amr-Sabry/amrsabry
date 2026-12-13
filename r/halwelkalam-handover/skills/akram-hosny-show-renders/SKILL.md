---
name: akram-hosny-show-renders
description: Make or fix images for the HELW EL KALAM late-night show with Akram Hosny (presenter shots, set and studio images, sketches, posters) keeping his face, suit, the marquee logo, the band look and the blue-curtain style consistent.
---

# HELW EL KALAM show renders

Use this for every new or corrected image of the show: presenter posters, desk / lounge / door / stage shots, set wide shots, comedy-sketch stills, the band.

## Identity locks

| Element | Lock |
|---|---|
| Presenter face | Akram Hosny, matched to the client's reference photo of him (the presenter photo in the client's format deck). Round full face, full cheeks, olive skin, short dark curly hair with volume on top and short sides, thick dark beard and moustache with grey patches on the chin, thick dark eyebrows, big expressive smile |
| Presenter outfit | Dark navy suit, white shirt, burgundy-purple striped tie, in every studio image. Exceptions only for sketch costumes (e.g. tank top for the husband sketch, cream 1950s dinner jacket for the romance parody) |
| Logo | HELW / EL KALAM in bulb-lit 3D marquee letters + WITH AKRAM HOSNY. Mounted logically (above the studio door, a lit sign on the wall above the band), never floating. No other show's branding |
| House band | Sharp dark suits, blazers, fedoras |
| Set (OPTION02) | Walnut wood with gold LED lines, royal-blue velvet curtains in gold-framed arches, night skyline windows over water, wooden double door under the logo, round fluted walnut desk, navy sofa + burgundy armchair, raised band stage, open floor with two buzzer podiums and LED floor circles |
| Backdrop for posters | Vivid royal-blue pleated stage curtain with a warm spotlight |
| Format | 16:9, 4K where available, dense cinematic frames, readable areas left for slide text when the image sits behind text |

## Always pass references

Never describe the presenter from memory. Every generation that shows him gets:
1. the reference photo of Akram Hosny (identity),
2. an approved render of him in the navy suit (outfit, and identity at render quality),
3. the scene to edit, or a set image when placing him in the studio,
4. the logo render, when the logo must appear.

Say in the prompt which input is which ("Image 1 is…, Image 2 is…").

## Prompt patterns

**Fix the face in an existing image (edit):**
> Images 2 and 3 show the same real host and are the identity reference: image 2 is a real photo of him, image 3 is approved key-art of him in the navy suit. Make the host in image 1 look exactly like that man: same round full face and full cheeks, olive skin, short dark curly hair with volume on top, same hairline, thick dark beard and moustache with grey patches on the chin, thick dark eyebrows, same eyes, nose and mouth, same age. Change only his face and hair. Keep his pose, hands, clothes, the set, the lighting and everything else in image 1 exactly identical.

**Swap the old logo in a set image (edit):**
> Edit image 1 only. Replace the sign above the central double door with the show logo from image 2: the HELW / EL KALAM / WITH AKRAM HOSNY marquee with warm bulb-lit 3D letters, exact same spelling, lettering and style, mounted on the wall above the door at about the same size and position, glowing warmly. Dress every musician of the house band in sharp dark suits, blazers and fedora hats. Keep everything else in image 1 identical.

**Presenter poster in the studio (new):**
> Promo poster portrait of a late-night TV host in his studio set, 16:9. Image 1: real photo of the host, face must match exactly. Image 2: his outfit, navy suit, white shirt, burgundy-purple striped tie. Image 3: the studio set, place him in front of the desk area with the HELW EL KALAM marquee glowing above the door behind him, set softly out of focus. He stands on the right third, waist up, arms crossed, warm confident smile, looking into the camera. Left half darker for text. Warm key light, blue rim light, glossy key-art finish, photoreal, sharp face.

**Staged comedy sketch (new):** describe the costume, the over-the-top acting, and make the set read as a staged TV set: painted canvas backdrop, plywood flats with visible braces, fog haze, theatrical coloured spotlights, light rigs and a boom mic in frame.

## Models that worked

- Edits that must keep the frame (face fixes, logo swaps, outfit changes): an image-to-image model with multi-reference input at 4K (Nano Banana 2.1 class).
- New presenter-in-set scenes: Seedream 5 Pro gave the preferred look; Nano Banana 2.1 is fine for posters.
- Text in images (logo words) needs the logo render as a reference every time; Seedream edits respected word replacement better than Nano Banana when changing logo text.

## Check every render before using it

1. Crop the face and compare it side by side with the reference photo. Faces drift after a few edits, so re-anchor to the reference photo, not to the last render.
2. Logo spelling: HELW / EL KALAM / WITH AKRAM HOSNY, letters not cut by heads or frame edges where it matters.
3. Suit and tie correct, band dressed right, no leftover old Kufic sign.
4. Scale: people and presenter at matching scale; nothing floating illogically.
5. 16:9, no seams or banding in the curtain, enough calm area for slide text.
