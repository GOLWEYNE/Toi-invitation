# What other invitation sites do (research notes, 2026-12-20)

Looked at three Kazakh invitation services the user pointed to: toi.com.kz, toyga-shaqyru.kz, shaqyrtu.kz.
These notes are **ideas and patterns only**. Never copy their text, images, ornaments, music, fonts files or code (see SKILL.md rules). Build our own versions.

## Event categories they offer
- Main toi: үйлену тойы (wedding), қыз ұзату, сүндет той, мерейтой/юбилей, тұсаукесер, бесік той, сырға салу, құдалық, беташар, ас (memorial)
- Other: туған күн, корпоратив, gender-reveal, date ("кездесуге шақыру"), coffee/breakfast/dinner invites, cinema, sports tournament, student party
- Our template supports: wedding, qyz_uzatu, sundet, mereitoi, tusaukeser, besik_toi, syrga_salu, kudalyq, tugan_kun.
- ~~ас~~ (done 2026-12-21: `as` type with the calm `tynysh` design and memorial wording). Not yet: беташар, corporate, new-year, date/fun invites.

## Per-category details to ask for
- **Wedding / қыз ұзату / құдалық / сырға салу**: couple (or bride) names; for қыз ұзату the invitation is written from the **bride's parents**; for wedding usually from the groom's parents.
- **Сүндет той / тұсаукесер / бесік той**: child's name (and age for тұсаукесер); hosts are the parents (often grandparents too).
- **Мерейтой / туған күн**: person's name and **age** (e.g. "70 жас мерейтойы"); hosts are often "балалары мен немерелері" (children and grandchildren).
- All: date, time, venue + exact 2GIS link, hosts, greeting, kk (+ru?), theme, photo, music.

## Sections they include (we have ✓ / missing ✗)
- ✓ Tap-to-open intro (envelope/cover), names, type, date
- ✓ Greeting "Құрметті қонақтар / ағайын-туыс"
- ✓ Calendar with the day marked, weekday, start time
- ✓ Countdown (days/hours/minutes/seconds)
- ✓ Venue + 2GIS button
- ✓ Hosts (той иелері)
- ✓ RSVP, wishes wall, private host page
- ✓ Music that starts after the first tap, kk/ru toggle
- ✓ **Program / schedule** (e.g. 17:00 guests arrive, 18:00 start, 21:00 cake)
- ✓ **Dress code** with colour swatches
- ✓ **"Add to calendar"** button (.ics / Google)
- ✓ **"Гостей собираем" time** separate from start time (сбор гостей 17:00 / начало 18:00)
- ✓ RSVP extras: **number of people** (+/- stepper), **"coming from another city"** checkbox, **comment to host**
- ✓ Host page totals (coming people, from other cities, not coming, answers)
- ✓ Host page **download for Excel** (CSV)
- ✗ Host page **filters** (all / coming / from other cities / not coming)
- ✗ Map preview inside the page (not just a button)
- ✗ Photo gallery / second photo

## Look & feel
- Phone-first, one long scroll, big serif names on the cover photo with a dark overlay.
- Fonts seen: elegant serif for headings (Cormorant-style), clean sans for body. Our template already does this.
- Ornament styles: thin gold dividers with a small Kazakh motif (қошқар мүйіз curls) under each heading; corner flourishes; floral (roses/leaves) for classic; stars + moon for night themes.
- Theme ideas seen (make our own): soft classic (cream/gold), national ornament (ұлттық өрнек), modern minimal (black/white), floral, moon night, magazine-style big photo, winter flowers.
- Premium ideas: animated backgrounds (falling petals, moving flowers, stars), video cover.
- Each section in its own card, with a heading + small ornament divider.

## Music
- Always starts only after a tap (browsers block autoplay). Small floating music button to pause/play.
- Usually the family's chosen song. Must be a file the user has rights to; never download songs from the internet for them.

## Business details (for context, not to copy)
- Typical prices 2 990 – 18 750 ₸ per invitation; "ready in 1 hour"; sent as a link in WhatsApp; link stays after the toi.
- WhatsApp preview (title + photo) matters a lot.

## Ideas to build next (priority order)
1. ~~Program, dress code, add to calendar, arrival time~~ (done)
2. ~~RSVP party size, from another city, comment; host totals~~ (done); CSV download done; still to do: filters
3. ~~More themes: ұлттық өрнек, floral, modern minimal~~ (done: `ornek`, `gul`, `aq`)
4. ~~Ас type with a calm, respectful layout~~ (done)
5. Host page filters; map preview inside the page; photo gallery

## kelshi.kz (looked at 2026-12-21)
General patterns only; nothing copied.
- Catalogue of ~64 designs in category tabs: свадьба 14, юбилей 12, ұзату 10, день рождения 6, сүндет 5, тұсаукесер 5, құдалық 4, business 3, ас 2, new year 2, бесік той 1.
  Each design is shown with the same sample couple/date/venue so only the look differs. → We built `/templates`: category chips, recommended designs first, live phone previews, order code per card.
- Each category has its own design language: wedding black/white or gold; сүндет той steppe, yurts, mountains, sunny (a young batyr); мерейтой warm gold banquet; ұзату saturated ethnic, saukele; құдалық national, warm gold; birthday navy + gold or floral.
  → New designs `dala` (steppe), `balapan` (children), `tynysh` (ас); DESIGN.md maps each event to designs and tone.
- Designs come with and without a photo. → `photo` is now optional (cover shows the ornament).
- Tiers: free (limited guests, ad banner, catalogue music), ~4 500 ₸ (animated envelope, own music, add-to-calendar, personal guest links), ~10 000 ₸ (done-for-you by their team).
  Ideas not built yet: personal per-guest links (`?to=<name>`), guest answer "thinking" (Ойланып жүрмін) as a third RSVP option.
