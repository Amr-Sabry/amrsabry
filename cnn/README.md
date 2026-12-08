# CNN Business Arabic · Show Identity Delivery Room

Live at **https://amrsabry.com/cnn** (page: `cnn.html`, assets: `cnn/`).
Hosted on Vercel from `Amr-Sabry/amrsabry`, branch `main`. Every push to `main` redeploys in about a minute,
so the page can be updated from any cloud session with no local machine involved.

## Files

| Path | What it is |
|------|-----------|
| `cnn.html`, `cnn/<program-id>.html` | **Generated** pages: hub (`/cnn`) and one page per program (`/cnn/business-dna`, `/cnn/money-language`). Do not edit by hand. |
| `cnn/app.css`, `cnn/app.js` | Shared bento layout, styles and rendering for all pages. Content comes from `cnn/data.json`. |
| `cnn/_build/build.py` | Generator: writes the pages and a fresh link-preview image per page into `cnn/og/`. Blocked from the web by `middleware.js`. |
| `cnn/_build/template.html`, `cnn/_build/icons/` | Page template and the Lucide icons inlined as a sprite. |
| `cnn/og/` | Generated WhatsApp / social preview images (file name changes with content so apps refetch). |
| `cnn/data.json` | **The only file to edit for day-to-day updates**: programs, phases, milestones, tasks, previews. |
| `cnn/media/<program-id>/` | Preview images and videos for each program's tasks. |
| `cnn/fonts/` | URW DIN Arabic (Boutros) woff2 subsets: Light, Regular, Demi, Bold, Black. |
| `cnn/img/` | CNNBA logo (dark / light), favicon, social share image. |

## Tool pages: motion templates and kashida

`/cnn/motion` (`cnn/motion.html`) and `/cnn/kashida` (`cnn/kashida.html`) are hand-written tools that share `cnn/lib/kashida.js`.
Their link previews are made from fresh frames of the tools: run `node cnn/_build/shoot_tools.cjs` (Playwright) and then
`build.py`, which writes `cnn/og/motion-<hash>.jpg` / `kashida-<hash>.jpg` and injects the meta tags between `<!--OG-->` and
`<!--/OG-->` in each page. Any new CNN page gets the same treatment: add it to `TOOLS` in `build.py`.

## After every change: rebuild, then push

```bash
node cnn/_build/shoot_tools.cjs  # fresh frames of the tool pages (needs Playwright)
python3 cnn/_build/build.py      # needs Pillow with libraqm; rewrites pages + cnn/og/*.jpg
git add -A && git commit -m "CNN: …" && git push origin main
```
Rebuilding is what refreshes each link's preview (progress, current phase, next milestone). The preview also depends on
today's date (current phase), so rebuild when a phase changes even if nothing else did.
New icon? Copy it from the `lucide-static` npm package into `cnn/_build/icons/`; the build stops and names any missing one.

## Common updates (all in `cnn/data.json`)

- **Change a task status**: set `"status"` to one of `upcoming`, `in-progress`, `review`, `approved`, `delivered`.
- **Add a preview to a task**: put the file in `cnn/media/<program-id>/` and add to the task's `previews`:
  ```json
  {"type": "image", "src": "/cnn/media/business-dna/logo-route-a.jpg", "caption": "Route A"}
  {"type": "video", "src": "/cnn/media/money-language/opener-v1.mp4", "poster": "/cnn/media/money-language/opener-v1.jpg", "caption": "Opener v1"}
  {"type": "embed", "src": "https://player.vimeo.com/video/123456789", "caption": "Pilot cut"}
  {"type": "link",  "src": "https://…", "caption": "Figma file"}
  ```
  The first image (or video poster) becomes the task card thumbnail. Keep videos small (under ~40 MB) or host them on Vimeo/YouTube and use `embed`.
- **Add downloadable files**: `"files": [{"label": "Logo pack (ZIP)", "src": "/cnn/media/business-dna/logo-pack.zip"}]`.
- **Add notes / feedback on a task**: `"notes": ["Client asked for warmer grade", "…"]`.
- **Move dates**: edit a phase's `start` / `end`, a task's `due`, or `milestones`. Dates are `YYYY-MM-DD`.
- **Add a new program**: copy a whole program object, give it a new `id` (its page becomes `/cnn/<id>`), set its `icon`, and create `cnn/media/<id>/`. The build makes its page and preview.
- Update `project.updated` to today's date after each change.

Direct link to any task: `https://amrsabry.com/cnn/business-dna#task=logo`.

## Brand rules the page follows (CNNBA Brand DNA 2026)

Midnight `#050F18` / Paper `#F5F2EA` backgrounds, Signal Teal `#00AFAF` as the only accent (Arrow, progress),
CNN Pulse Red `#CC0000` only for the logo and the solid accent line, URW DIN Arabic for every word and number.
Each show gets one secondary-palette family (shown as the color band on its card).

The page is `noindex` and not linked from the homepage; anyone with the URL can open it.


## Shared header + latest-update bar (every /cnn page)

- Component: `cnn/nav.css` + `cnn/nav.js` (generated from `cnn/_build/nav.src.js` by the build, which inlines all icons).
- Include on any page: `<link rel="stylesheet" href="/cnn/nav.css"><script src="/cnn/nav.js" defer></script>`
  (the build injects it into `<!--HEADER--><!--/HEADER-->` in the tool pages, and the program pages get it from the template).
- **Tabs**: `cnn/nav.json`. Add a tab whenever a new section ships.
- **Updates**: `cnn/updates.json`, newest first. **Every thread adds one entry per shipped change**
  (`at` ISO time with +04:00, `page` link, `pageLabel`, `type` new/update/review/fix, `icon`, `title`, `detail`).
  Both files are fetched live, so no rebuild is needed unless you use a new icon.
- House rule from Amr: every new /cnn page uses the bento tiles (`cnn/app.css`) and Lucide icons as its visual language.
