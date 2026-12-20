---
name: toi-invitation
description: Create and publish a mobile-first online invitation for a Kazakh toi (wedding/үйлену тойы, сүндет той, мерейтой, қыз ұзату) from event details. Use when the user gives toi details, asks for a шақыру/приглашение page, or wants to update/republish one.
---

# Toi invitation

One Next.js app (`template/`) serves every event at `/<slug>`; each event is one record. Files here: `sample-event.json` (format), `event.schema.json` (field rules), `scripts/validate-event.mjs`, `scripts/publish-event.mjs`, `schema.sql`. One-time Supabase/Vercel setup: `DEPLOY.md` (read only if not deployed yet).

## 1. Collect details. Never invent any of them
First ask which event it is (unless already said), offering the list:
үйлену тойы `wedding`, қыз ұзату `qyz_uzatu`, сүндет той `sundet`, мерейтой `mereitoi`, тұсаукесер `tusaukeser`, бесік той `besik_toi`, сырға салу `syrga_salu`, құдалық `kudalyq`, туған күн `tugan_kun`.
(Ас, беташар and others aren't supported yet: say so and offer to add them. See `RESEARCH.md` for per-event details and design ideas.)
Then ask in one message for whatever is missing, with the details that event needs (RESEARCH.md "Per-category details"):
- names for the cover (couple / bride / child / person and age)
- date, start time (UTC+05:00 unless told otherwise)
- venue name, address, **exact 2GIS share link** (not a city page)
- greeting text in Kazakh; hosts' names (who invites)
- Russian too? Then Russian greeting + hosts
- theme (design): `altyn` (cream/gold, warm), `aspan` (night blue/silver, stars), `ornek` (pomegranate red + gold, ою-өрнек bands and pattern), `gul` (ivory/blush/sage, flowers, falling petals), `aq` (white/black modern minimal, initials on the seal)
- cover photo + music file paths, and confirm they own/have rights to them
- optional thank-you text (shown after the event; a default exists)
- optional extras (ask once, all skippable): guest arrival time (`gather_time`, before start), program/schedule (`program`: time + text per item, up to 12), dress code (`dress_code`: text + up to 6 hex colours)
- slug wish (latin, e.g. `aruzhan-dauren`), otherwise propose one

If the user asks you to draft the greeting, draft it and get explicit approval of the text.

## 2. Build the event file
Copy `sample-event.json` to `events/<slug>.json` in the user's working folder; photo/music paths are relative to that file. Run:
`node .claude/skills/toi-invitation/scripts/validate-event.mjs events/<slug>.json`
Fix every ERROR (ask the user, don't guess). Mention WARNs (big files, city-only 2GIS link, past date).

## 3. Preview (local, never live)
In `template/` (first time: `npm install`):
- `node ../scripts/publish-event.mjs <event.json> --preview` (prints guest + host links)
- `STORE=local npx next dev -p 3000`, open `http://localhost:3000/<slug>` at 390px width, screenshot envelope, cover and full page, show the user.
Check: names/date/weekday correct, calendar day marked, 2GIS opens the place, both languages read well, no text overflow.

## 4. Publish only after the user says yes
Needs `template/.env.local` with `SUPABASE_URL`, `SUPABASE_SERVICE_ROLE_KEY`, `SITE_URL` (see DEPLOY.md).
`node scripts/publish-event.mjs <event.json>` (no redeploy needed for new events). Give the user:
- guest link `SITE_URL/<slug>` (to share in WhatsApp)
- host link `SITE_URL/h/<slug>/<token>`: private RSVP list with totals, "Excel-ге жүктеу" guest-list download, delete wishes. Tell them not to forward it.
If the Supabase database was created before RSVPs had party size / "from another city" / comment, run `migrations/001-rsvp-details.sql` once in the Supabase SQL editor first.
Re-running publish updates the event and keeps the same host token (`--new-token` rotates it).

## 5. After publishing check
Open the live guest link: page loads, music starts after tap, send one test wish, delete it from the host page. Ask the user to paste the link into a WhatsApp chat to see the preview.

## Rules
- Do not copy text, images or code from other invitation sites; ornaments in `components/Ornaments.tsx` are original.
- Guests must never get RSVP data: no GET route for RSVPs; host token never sent to the guest page.
- Edits to look/texts for all events go in `template/`; then rebuild and redeploy.
