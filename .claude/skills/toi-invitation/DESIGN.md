# Design guide: which design and wording for which event

Read this when choosing a theme, drafting a greeting, or when the user asks "which design?".
Patterns come from studying Kazakh invitation services (toi.com.kz, kelshi.kz and others, see RESEARCH.md),
but every design, ornament and text in this skill is our own. Never copy theirs.

## How to offer designs
0. Ask **standard or VIP?** VIP = a full-screen AI-painted scene, yurt-door opening, gold lettering; optionally a scene painted only for this order (see "VIP: a scene for one order" below). The catalogue shows the VIP designs first, in a dark block.
1. Ask for the event first. Then recommend the **first two designs** from the table below for that event, in one line each.
2. Give the catalogue link so they can see them live: `SITE_URL/templates?type=<type>` (add `&lang=ru` for Russian).
   Each card shows its code (`theme`). The user can pick any design; the validator only warns if it isn't made for that event.
3. Photo is optional. No photo is a good choice for ас, for families who don't want photos online, and for a quick invitation:
   the cover then shows the design's ornament.

## Designs (themes)

| Code | Look | Mood | Motion | Made for |
|---|---|---|---|---|
| `altyn` | cream, gold, pomegranate; қошқар мүйіз corners and rosette | warm, festive, classic | shimmering names, slow rosette | wedding, mereitoi, kudalyq, syrga_salu, qyz_uzatu |
| `ornek` | dark pomegranate red and gold; ою-өрнек bands, felt-like pattern | rich, national | gentle float | qyz_uzatu, kudalyq, syrga_salu, mereitoi, sundet |
| `gul` | ivory, blush rose, sage; flower sprays | soft, romantic | falling petals | wedding, qyz_uzatu, syrga_salu, tugan_kun |
| `aq` | white and black, thin lines, initials on the seal | modern, minimal | almost none | wedding, tugan_kun, mereitoi, as |
| `aspan` | night blue and silver, turquoise; stars | dreamy, evening | twinkling stars | besik_toi, wedding, tugan_kun, mereitoi |
| `dala` | sky blue and sun gold; mountains, киіз үй, sun | bright, open, boyish | slowly turning sun | sundet, tusaukeser, mereitoi, kudalyq |
| `balapan` | peach and mint, rounded letters; balloons and hearts | playful, for children | rising balloons, beating heart | tusaukeser, besik_toi, tugan_kun, sundet |
| `tynysh` | stone, muted bronze, grey-green; one quiet ornament | calm, respectful | none | as (only) |

### VIP designs (full-screen AI-painted scene)

| Code | Scene | Mood | Motion | Made for |
|---|---|---|---|---|
| `saray` | inside a grand ceremonial yurt: emerald felt, gold ram-horn ornaments, chandelier | palatial, rich | slow zoom, gold sparks | wedding, qyz_uzatu, kudalyq, mereitoi, syrga_salu, sundet |
| `batyr` | golden steppe at sunset, white horse with a gold saddle, eagle, yurts | heroic, proud | slow zoom, gold sparks | sundet, mereitoi, tusaukeser, tugan_kun |
| `gulzar` | blush peonies, ivory silk, gold leaf (light) | romantic, elegant | slow zoom, gold sparks | wedding, qyz_uzatu, syrga_salu, tugan_kun, kudalyq, besik_toi |
| `ayly` | crescent moon, stars, a glowing yurt on the night steppe | dreamy, tender | slow zoom, gold sparks | besik_toi, tusaukeser, tugan_kun, wedding, mereitoi |
| `mangi` | misty steppe at dawn, feather grass | quiet, solemn | none (memorial) | as (only) |

Every VIP design has: the scene behind the whole page, an opening where two кереге-lattice yurt doors swing open onto the scene,
gold-foil names, glass cards with a double gold line, and a WhatsApp link preview that shows the scene even without a photo.
A photo (optional) sits in a gold oval frame on the cover.

## Events

For each event: who usually invites, what to ask for, which designs, and how the text should sound.
Starter greetings are in `template/lib/demo.ts` (used by the catalogue). Use them only as a draft and get the user's approval of the final text.

### Үйлену тойы `wedding`
- Invites: usually the groom's parents ("Той иелері: Серікбай – Гүлнар"). Names on cover: "Әйгерім & Нұрлан".
- Designs: `altyn`, `gul`, `aq`, `aspan`. VIP: `saray`, `gulzar`, `ayly`.
- Program often has Беташар. Dress code is common.
- Tone: joyful, formal. "салтанатты ақ дастарқанымыздың қадірлі қонағы болуға шақырамыз".

### Қыз ұзату `qyz_uzatu`
- Invites: the **bride's parents**. Cover: the bride's name only.
- Designs: `ornek` (saukele-red and gold), `altyn`, `gul`. VIP: `saray`, `gulzar`.
- Tone: tender, proud of the daughter: "Аяулы қызымызды ұзатуға арналған…".

### Құдалық `kudalyq`
- Two families meet. Cover: family names ("Сейітовтер & Омаровтар") or the couple.
- Designs: `ornek`, `altyn`, `dala`. VIP: `saray`, `gulzar`.
- Tone: respectful, about joining two families (екі әулет). Hosts: the family (әулеті).

### Сырға салу `syrga_salu`
- The groom's family puts earrings on the bride-to-be. Cover: her name.
- Designs: `gul`, `ornek`, `altyn`. VIP: `gulzar`, `saray`. Smaller, warmer event: keep the program short.

### Сүндет той `sundet`
- Invites: the parents (often grandparents too). Cover: the boy's name.
- Designs: `dala` (steppe, yurts, sun: the boy as a young batyr), `ornek`, `balapan` for small boys. VIP: `batyr` (white horse: fits атқа мінгізу), `saray`.
- Program may have атқа мінгізу. Tone: proud and festive.

### Тұсаукесер `tusaukeser`
- A child's first steps. Cover: child's name (age in months optional in the greeting).
- Designs: `balapan`, `dala`. VIP: `batyr`, `ayly`.
- Usually a daytime event (12:00–15:00). Tone: light and happy; "балапанымыз алғашқы қадамын басқалы отыр".

### Бесік той `besik_toi`
- First cradle. Hosts are often the grandparents ("атасы мен әжесі").
- Designs: `aspan` (lullaby night sky), `balapan`. VIP: `ayly`, `gulzar`.
- Daytime, short program (бесікке салу рәсімі).

### Мерейтой `mereitoi`
- A jubilee: put the **age** on the cover ("Болат Серікұлы · 60") and in the greeting ("60 жасқа толу мерейтойы").
- Invites: "балалары мен немерелері" (children and grandchildren) or the spouse.
- Designs: `altyn`, `ornek`, `aq`, `aspan`, `dala`. VIP: `saray`, `batyr`, `ayly`. Tone: honouring, formal.

### Туған күн `tugan_kun`
- Birthday. The page says "мереке/кеш", not "той" (handled automatically).
- Adults: `aq`, `gul`, `aspan`. Children: `balapan`. VIP: `gulzar`, `ayly`, `batyr`.
- Tone: personal and light; the person often invites in first person ("шақырамын").

### Ас беру `as`
- A memorial meal (жылдық ас, 40 күн, etc.). **Not a celebration.**
- Design: **`tynysh` only** (or `aq`; VIP: `mangi`, calm and without motion). The validator refuses festive designs for an ас.
- No music unless the family asks for it. No congratulations, no "қуаныш", no emojis, no confetti.
- The page uses calm wording automatically: "Асқа шақыру", "Ас иелері", "Естелік сөздер" (words of memory) instead of wishes.
- Usually a daytime event; the program may have Құран оқу.
- Tone: "Әкеміз, марқұм … жылдық асына шақырамыз. Келіп, бізбен бірге болуларыңызды сұраймыз."

## VIP: a scene for one order (AI art)
Built-in scenes are in `template/public/vip/<code>.webp` (+ `<code>-thumb.jpg` for link previews). For a client who wants their own picture:
1. Agree the idea with the user in one line (e.g. "Алихан: white horse with a blue-gold saddle in front of the family's yurts, Shymkent hills").
2. Generate a 9:16 image with Higgsfield (`generate_image`, `use_case` "places" or "illustration"). Check the cost first with `estimate_image_cost` and tell the user; `z_image` is the cheap option, `auto` is best quality.
   Prompt recipe: *Vertical painterly cinematic illustration: <scene>, <palette of the chosen VIP design>, calm empty area in the <centre/upper middle> for text, no people, no text, no letters.*
   Never ask for real people's faces or copy another site's artwork; no festive elements for an ас.
3. Download the result, resize to 900×1600 webp (~80 quality, under 400 KB) next to the event file, and set `"scene": "media/<slug>-scene.webp"`.
4. Preview: names must stay readable over the scene (the cover has a soft halo; pick a scene with a calm area where the text sits).

## Writing rules for every greeting
- Start with an address: "Құрметті ағайын-туыс, құда-жекжат, дос-жарандар!" (drop "құда-жекжат" for children's events and ас).
- Use the genitive (ілік септік) correctly. The ending depends on the last sound; -ы-/-і- follows the word's vowels (hard/soft):
  - after a vowel or м, н, ң: **-ның/-нің** (Камиланың, Алиханның, Дәуреннің)
  - after л, р, й, у, з, ж: **-дың/-дің** (Ерасылдың, Айсұлудың, Әділдің)
  - after a voiceless consonant (к, қ, п, с, т, ш…): **-тың/-тің** (Бекболаттың, Серіктің)
  If unsure about a name, write it so no ending is needed ("Ұлымыз Алихан сүндетке отырады…") or ask the user.
- Russian text is a natural Russian invitation, not a word-for-word translation.
- Max 700 characters per language. No placeholders. Never invent names, dates or places.
