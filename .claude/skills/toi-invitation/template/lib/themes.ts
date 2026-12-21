// One place for what each design is and which events it suits.
// Used by the /templates catalogue; the same mapping is in DESIGN.md and validate-event.mjs.
import type { EventType, Text, Theme } from "./types";

export interface ThemeInfo {
  name: Text;
  about: Text;
  /** Events this design is made for, best fit first. */
  suits: EventType[];
  /** Swatches for the catalogue card: background, accent, second accent, envelope. */
  swatch: [string, string, string, string];
}

export const THEMES: Record<Theme, ThemeInfo> = {
  altyn: {
    name: { kk: "Алтын", ru: "Алтын" },
    about: { kk: "Кремді-алтын, жылы, салтанатты", ru: "Крем и золото, тёплый и торжественный" },
    suits: ["wedding", "mereitoi", "kudalyq", "syrga_salu", "qyz_uzatu"],
    swatch: ["#f7efe2", "#ad7f2c", "#7d2b25", "#561b17"],
  },
  ornek: {
    name: { kk: "Өрнек", ru: "Орнек" },
    about: { kk: "Анар-қызыл мен алтын, ою-өрнек", ru: "Гранатовый и золото, казахский орнамент" },
    suits: ["qyz_uzatu", "kudalyq", "syrga_salu", "mereitoi", "sundet"],
    swatch: ["#3a0e14", "#d9a441", "#f1d18c", "#7a1d27"],
  },
  gul: {
    name: { kk: "Гүл", ru: "Гуль" },
    about: { kk: "Ақшыл-қызғылт, гүлдер, жапырақтар", ru: "Пудровый, цветы и лепестки" },
    suits: ["wedding", "qyz_uzatu", "syrga_salu", "tugan_kun"],
    swatch: ["#fbf6f2", "#d48b95", "#6f8f6c", "#9a5a64"],
  },
  aq: {
    name: { kk: "Ақ", ru: "Ак" },
    about: { kk: "Ақ пен қара, заманауи минимализм", ru: "Чёрно-белый современный минимализм" },
    suits: ["wedding", "tugan_kun", "mereitoi", "as"],
    swatch: ["#fafaf7", "#161616", "#6c6c6c", "#0b0b0b"],
  },
  aspan: {
    name: { kk: "Аспан", ru: "Аспан" },
    about: { kk: "Түнгі көк пен күміс, жұлдыздар", ru: "Ночное небо, серебро и звёзды" },
    suits: ["besik_toi", "wedding", "tugan_kun", "mereitoi"],
    swatch: ["#0c1932", "#d3dced", "#64c6c9", "#1a3768"],
  },
  dala: {
    name: { kk: "Дала", ru: "Дала" },
    about: { kk: "Көк аспан, күн, таулар мен киіз үйлер", ru: "Небо, солнце, горы и юрты степи" },
    suits: ["sundet", "tusaukeser", "mereitoi", "kudalyq"],
    swatch: ["#eef5fa", "#c8962e", "#2a5f8f", "#183c5e"],
  },
  balapan: {
    name: { kk: "Балапан", ru: "Балапан" },
    about: { kk: "Шабдалы мен жалбыз, шарлар, балаларға", ru: "Персик и мята, шарики, для детских праздников" },
    suits: ["tusaukeser", "besik_toi", "tugan_kun", "sundet"],
    swatch: ["#fff7f0", "#ec8a5e", "#4fa89a", "#e07f55"],
  },
  tynysh: {
    name: { kk: "Тыныш", ru: "Тыныш" },
    about: { kk: "Сабырлы, байсалды, анимациясыз: асқа арналған", ru: "Спокойный и сдержанный, без анимаций: для аса" },
    suits: ["as"],
    swatch: ["#f3f1ec", "#8a7a55", "#3f5a52", "#27382f"],
  },
};

export const THEME_IDS = Object.keys(THEMES) as Theme[];

/** Designs recommended for an event, best fit first. */
export const themesFor = (type: EventType) =>
  THEME_IDS.filter((id) => THEMES[id].suits.includes(type)).sort((a, b) => THEMES[a].suits.indexOf(type) - THEMES[b].suits.indexOf(type));

/** Festive designs are not allowed for an ас. */
export const AS_THEMES: Theme[] = ["tynysh", "aq"];
