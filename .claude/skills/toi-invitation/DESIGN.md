# Design guide: which design and wording for which event

Read this when choosing a theme, drafting a greeting, or when the user asks "which design?".
Patterns come from studying Kazakh invitation services (toi.com.kz, kelshi.kz and others, see RESEARCH.md),
but every design, ornament and text in this skill is our own. Never copy theirs.

## How to offer designs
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

## Events

For each event: who usually invites, what to ask for, which designs, and how the text should sound.
Starter greetings are in `template/lib/demo.ts` (used by the catalogue). Use them only as a draft and get the user's approval of the final text.

### Үйлену тойы `wedding`
- Invites: usually the groom's parents ("Той иелері: Серікбай – Гүлнар"). Names on cover: "Әйгерім & Нұрлан".
- Designs: `altyn`, `gul`, `aq`, `aspan`.
- Program often has Беташар. Dress code is common.
- Tone: joyful, formal. "салтанатты ақ дастарқанымыздың қадірлі қонағы болуға шақырамыз".

### Қыз ұзату `qyz_uzatu`
- Invites: the **bride's parents**. Cover: the bride's name only.
- Designs: `ornek` (saukele-red and gold), `altyn`, `gul`.
- Tone: tender, proud of the daughter: "Аяулы қызымызды ұзатуға арналған…".

### Құдалық `kudalyq`
- Two families meet. Cover: family names ("Сейітовтер & Омаровтар") or the couple.
- Designs: `ornek`, `altyn`, `dala`.
- Tone: respectful, about joining two families (екі әулет). Hosts: the family (әулеті).

### Сырға салу `syrga_salu`
- The groom's family puts earrings on the bride-to-be. Cover: her name.
- Designs: `gul`, `ornek`, `altyn`. Smaller, warmer event: keep the program short.

### Сүндет той `sundet`
- Invites: the parents (often grandparents too). Cover: the boy's name.
- Designs: `dala` (steppe, yurts, sun: the boy as a young batyr), `ornek`, `balapan` for small boys.
- Program may have атқа мінгізу. Tone: proud and festive.

### Тұсаукесер `tusaukeser`
- A child's first steps. Cover: child's name (age in months optional in the greeting).
- Designs: `balapan`, `dala`.
- Usually a daytime event (12:00–15:00). Tone: light and happy; "балапанымыз алғашқы қадамын басқалы отыр".

### Бесік той `besik_toi`
- First cradle. Hosts are often the grandparents ("атасы мен әжесі").
- Designs: `aspan` (lullaby night sky), `balapan`.
- Daytime, short program (бесікке салу рәсімі).

### Мерейтой `mereitoi`
- A jubilee: put the **age** on the cover ("Болат Серікұлы · 60") and in the greeting ("60 жасқа толу мерейтойы").
- Invites: "балалары мен немерелері" (children and grandchildren) or the spouse.
- Designs: `altyn`, `ornek`, `aq`, `aspan`, `dala`. Tone: honouring, formal.

### Туған күн `tugan_kun`
- Birthday. The page says "мереке/кеш", not "той" (handled automatically).
- Adults: `aq`, `gul`, `aspan`. Children: `balapan`.
- Tone: personal and light; the person often invites in first person ("шақырамын").

### Ас беру `as`
- A memorial meal (жылдық ас, 40 күн, etc.). **Not a celebration.**
- Design: **`tynysh` only** (or `aq`). The validator refuses festive designs for an ас.
- No music unless the family asks for it. No congratulations, no "қуаныш", no emojis, no confetti.
- The page uses calm wording automatically: "Асқа шақыру", "Ас иелері", "Естелік сөздер" (words of memory) instead of wishes.
- Usually a daytime event; the program may have Құран оқу.
- Tone: "Әкеміз, марқұм … жылдық асына шақырамыз. Келіп, бізбен бірге болуларыңызды сұраймыз."

## Writing rules for every greeting
- Start with an address: "Құрметті ағайын-туыс, құда-жекжат, дос-жарандар!" (drop "құда-жекжат" for children's events and ас).
- Use the genitive (ілік септік) correctly. The ending depends on the last sound; -ы-/-і- follows the word's vowels (hard/soft):
  - after a vowel or м, н, ң: **-ның/-нің** (Камиланың, Алиханның, Дәуреннің)
  - after л, р, й, у, з, ж: **-дың/-дің** (Ерасылдың, Айсұлудың, Әділдің)
  - after a voiceless consonant (к, қ, п, с, т, ш…): **-тың/-тің** (Бекболаттың, Серіктің)
  If unsure about a name, write it so no ending is needed ("Ұлымыз Алихан сүндетке отырады…") or ask the user.
- Russian text is a natural Russian invitation, not a word-for-word translation.
- Max 700 characters per language. No placeholders. Never invent names, dates or places.
