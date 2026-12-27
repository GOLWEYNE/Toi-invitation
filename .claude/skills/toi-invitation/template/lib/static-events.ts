// Invitations shipped with the site itself, for events published before the database is set up.
// They are view-only: no RSVPs, wishes or host page (nothing could be saved).
// Once the same slug is published with publish-event.mjs, the database version replaces this one.
import type { EventData } from "./types";

const EVENTS: EventData[] = [
  {
    "slug": "maira-uzatu",
    "type": "qyz_uzatu",
    "theme": "gulzar",
    "languages": [
      "kk"
    ],
    "names": "Майра",
    "date": "2027-01-09",
    "time": "19:00",
    "utc_offset": "+05:00",
    "greeting": {
      "kk": "Құрметті ағайын-туыс, құда-жекжат, нағашы-жиен, бөле, дос-жарандар! Сіздерді аялап өсірген, үкілеген үмітіміз, шаңырағымыздың еркесі, аяулы Майра қызымыздың ұзату тойына арналған ақ дастарқанымыздың қадірлі қонағы болуға шақырамыз! Қызымыздың өз ұясынан қанат қағып, жаңа өмірге қадам басар ерекше күнінде ақ баталарыңызды беріп, қуанышымызға ортақ болыңыздар!"
    },
    "venue": {
      "name": "«Алтын жұлдыз» тойханасы (Жемчуг залы)",
      "address": "Шымкент қаласы, Темірлан тас жолы, 234а",
      "gis_url": "https://2gis.kz/shymkent/firm/70000001038099925"
    },
    "hosts": {
      "kk": "Сайфудин – Бақытгүл"
    },
    "photo": "/events/maira-uzatu-cover.jpg",
    "gallery": ["/events/maira-uzatu-1.jpg", "/events/maira-uzatu-2.jpg"],
    "music": "/events/maira-uzatu.mp3"
  },
];

export const getStaticEvent = (slug: string): EventData | null => EVENTS.find((e) => e.slug === slug) ?? null;
