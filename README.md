# Aroma Hub — aromahub.studio

Aroma Studios' client entrance. A client signs in with a user name and a 16-character access key and lands in their project's room.

Every push to `main` goes live on https://aromahub.studio automatically (Vercel, about a minute).

## What is where

| Path | What it is |
|---|---|
| `aromahub.html` | The hub entrance (served at `/`) |
| `aromahub-admin.html` | Admin page (served at `/admin`): projects, users, keys, permissions. Opens with the admin passphrase |
| `r/<slug>.html` | A client room |
| `r/<project>/` | That room's assets (images, fonts, scripts) |
| `r/<project>.html` | Open project page, served at `/<project>` |
| `r/_vault.json`, `r/_admin.json` | Encrypted hub data (written by the admin page — never edit by hand) |
| `r/_notes.json` | Fingerprint that lets `/comments` open with the admin passphrase |
| `r/hub/aroma-notes.js` | The comment strip shared by every room |
| `api/notes.js`, `api/media.js`, `api/lyrics.js` | Comments, room photos and timed lyrics, stored in the project's Vercel Blob store |
| `middleware.js` | Routing: `/`, `/admin`, `/r/*`, `/api/*`, `/<project>`; everything else is 404 |

## Publishing from the admin page

`/admin` → Settings: paste a GitHub token with write access to this repository and set Repository to `aromastudios-web/aromahub`. "Publish" then commits the new `r/_vault.json` and `r/_admin.json` here and the hub updates by itself.

## Rules

- The repository is public: anything in it can be read on GitHub by anyone, key or no key. Do not put work under NDA here without encrypting it.
- Never commit an access key, the admin passphrase or a token.
- GitHub rejects files over 100 MB; host big videos elsewhere and link them.
