---
name: toi-invitation
description: Create and publish a mobile-first online invitation for a Kazakh event (үйлену тойы, қыз ұзату, құдалық, сырға салу, сүндет той, тұсаукесер, бесік той, мерейтой, туған күн, ас) from event details, choosing a design that fits the event (standard, or VIP with a full-screen AI-painted scene). Use when the user gives toi details, asks for a шақыру/приглашение page, asks which design to use, or wants to update/republish one.
---

# Toi invitation

One Next.js app (`template/`) serves every event at `/<slug>`; each event is one record. Files here: `sample-event.json` (format), `event.schema.json` (field rules), **`DESIGN.md` (which design and wording for each event: read it before choosing a theme or drafting text)**, `scripts/validate-event.mjs`, `scripts/publish-event.mjs`, `schema.sql`. The app also has a public catalogue of every design at `SITE_URL/templates`. One-time Supabase/Vercel setup: `DEPLOY.md` (read only if not deployed yet).

## 1. Collect details. Never invent any of them
First ask which event it is (unless already said), offering the list:
үйлену тойы `wedding`, қыз ұзату `qyz_uzatu`, сүндет той `sundet`, мерейтой `mereitoi`, тұсаукесер `tusaukeser`, бесік той `besik_toi`, сырға салу `syrga_salu`, құдалық `kudalyq`, туған күн `tugan_kun`, ас беру `as` (memorial: calm design and wording only, see DESIGN.md).
(Беташар, corporate and others aren't supported yet: say so and offer to add them. See `RESEARCH.md` for market notes.)
Ask **standard or VIP?** (VIP: full-screen AI-painted scene, yurt-door opening, gold lettering; can have a scene painted only for them. See DESIGN.md "VIP").
Then ask in one message for whatever is missing, with the details that event needs (RESEARCH.md "Per-category details"):
- names for the cover (couple / bride / child / person and age)
- date, start time (UTC+05:00 unless told otherwise)
- venue name, address, **exact 2GIS share link** (not a city page)
- greeting text in Kazakh; hosts' names (who invites)
- Russian too? Then Russian greeting + hosts
- theme (design): recommend the two best designs for this event from DESIGN.md and send the catalogue link `SITE_URL/templates?type=<type>` so they can see all of them live. Codes: `altyn`, `ornek`, `gul`, `aq`, `aspan`, `dala`, `balapan`, `tynysh` (ас only); VIP: `saray`, `batyr`, `gulzar`, `ayly`, `mangi` (ас only)
- cover photo and music: both optional. If given, ask for the file paths and confirm they own/have rights to them. No photo = the cover shows the design's ornament. An ас is normally without music
- VIP only: built-in scene, or a scene painted for this order? If their own: agree the idea, quote the Higgsfield cost, then follow DESIGN.md "VIP: a scene for one order" (field `scene`)
- optional thank-you text (shown after the event; a default exists)
- optional extras (ask once, all skippable): guest arrival time (`gather_time`, before start), program/schedule (`program`: time + text per item, up to 12), dress code (`dress_code`: text + up to 6 hex colours)
- slug wish (latin, e.g. `aruzhan-dauren`), otherwise propose one

If the user asks you to draft the greeting, start from the event's starter text and tone in DESIGN.md (texts in `template/lib/demo.ts`), adapt it to their names and details, and get explicit approval of the text.

## 2. Build the event file
Copy `sample-event.json` to `events/<slug>.json` in the user's working folder; photo/music paths are relative to that file. Run:
`node .claude/skills/toi-invitation/scripts/validate-event.mjs events/<slug>.json`
Fix every ERROR (ask the user, don't guess). Mention WARNs (big files, city-only 2GIS link, past date).

## 3. Preview (local, never live)
In `template/` (first time: `npm install`):
- `node ../scripts/publish-event.mjs <event.json> --preview` (prints guest + host links)
- `STORE=local npx next dev -p 3000`, open `http://localhost:3000/<slug>` at 390px width, screenshot envelope, cover and full page, show the user.
Check: names/date/weekday correct, calendar day marked, 2GIS opens the place, both languages read well, no text overflow, Kazakh letters (ә ғ қ ң ө ұ ү һ і) render in the design's fonts.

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
- Do not copy text, images or code from other invitation sites (toi.com.kz, kelshi.kz, …): use them only as general inspiration. Ornaments in `components/Ornaments.tsx` are original.
- AI scenes: original prompts only (never "in the style of" another invitation site), no real people's faces, check the cost before generating.
- An ас is a memorial: never use festive designs, confetti, emojis, congratulations or upbeat music for it.
- New design: add its colours in `app/globals.css`, its decoration in `components/Decor.tsx` (VIP: `vip: true` in themes.ts and a scene in `public/vip/`), and its entry in `lib/themes.ts`, `scripts/validate-event.mjs` (SUITS), `event.schema.json` and DESIGN.md; it then appears in the catalogue.
- Guests must never get RSVP data: no GET route for RSVPs; host token never sent to the guest page.
- Edits to look/texts for all events go in `template/`; then rebuild and redeploy.
