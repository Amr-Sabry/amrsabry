# CNN Business Arabic · Show Identity Delivery Room

Live at **https://amrsabry.com/cnn** (page: `cnn.html`, assets: `cnn/`).
Hosted on Vercel from `Amr-Sabry/amrsabry`, branch `main`. Every push to `main` redeploys in about a minute,
so the page can be updated from any cloud session with no local machine involved.

## Files

| Path | What it is |
|------|-----------|
| `cnn.html` | The whole page: layout, styles, script. Reads everything from `cnn/data.json`. |
| `cnn/data.json` | **The only file to edit for day-to-day updates**: programs, phases, milestones, tasks, previews. |
| `cnn/media/<program-id>/` | Preview images and videos for each program's tasks. |
| `cnn/fonts/` | URW DIN Arabic (Boutros) woff2 subsets: Light, Regular, Demi, Bold, Black. |
| `cnn/img/` | CNNBA logo (dark / light), favicon, social share image. |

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
- **Add a new program**: copy a whole program object, give it a new `id` (used in links like `/cnn#task=<id>/<task-id>`), and create `cnn/media/<id>/`.
- Update `project.updated` to today's date after each change.

Direct link to any task: `https://amrsabry.com/cnn#task=business-dna/logo`.

## Brand rules the page follows (CNNBA Brand DNA 2026)

Midnight `#050F18` / Paper `#F5F2EA` backgrounds, Signal Teal `#00AFAF` as the only accent (Arrow, progress),
CNN Pulse Red `#CC0000` only for the logo and the solid accent line, URW DIN Arabic for every word and number.
Each show gets one secondary-palette family (shown as the color band on its card).

The page is `noindex` and not linked from the homepage; anyone with the URL can open it.
