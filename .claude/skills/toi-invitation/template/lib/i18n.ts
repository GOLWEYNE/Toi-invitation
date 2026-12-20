import type { EventType, Lang, Text } from "./types";

export const t = (txt: Text | undefined, lang: Lang) => (txt ? (lang === "ru" && txt.ru) || txt.kk : "");

export const TYPE_LABEL: Record<EventType, Text> = {
  wedding: { kk: "Үйлену тойы", ru: "Свадьба" },
  sundet: { kk: "Сүндет той", ru: "Сундет той" },
  mereitoi: { kk: "Мерейтой", ru: "Юбилей" },
  qyz_uzatu: { kk: "Қыз ұзату", ru: "Кыз узату" },
  tusaukeser: { kk: "Тұсаукесер", ru: "Тусаукесер" },
  besik_toi: { kk: "Бесік той", ru: "Бесик той" },
  syrga_salu: { kk: "Сырға салу", ru: "Сырга салу" },
  kudalyq: { kk: "Құдалық", ru: "Кудалык" },
  tugan_kun: { kk: "Туған күн", ru: "День рождения" },
};

const UI = {
  tap: { kk: "Ашу үшін басыңыз", ru: "Нажмите, чтобы открыть" },
  invite: { kk: "Шақыру", ru: "Приглашение" },
  dear: { kk: "Құрметті қонақтар!", ru: "Дорогие гости!" },
  when: { kk: "Той салтанаты", ru: "Дата торжества" },
  timeAt: { kk: "Басталуы", ru: "Начало в" },
  where: { kk: "Той өтетін орын", ru: "Место проведения" },
  map: { kk: "2GIS картасынан ашу", ru: "Открыть в 2GIS" },
  wishes: { kk: "Тілектер", ru: "Пожелания" },
  wishLead: { kk: "Ақ тілегіңізді осында қалдырыңыз", ru: "Оставьте здесь ваши тёплые пожелания" },
  yourName: { kk: "Аты-жөніңіз", ru: "Ваше имя" },
  yourWish: { kk: "Тілегіңіз", ru: "Ваше пожелание" },
  send: { kk: "Жіберу", ru: "Отправить" },
  noWishes: { kk: "Алғашқы тілекті сіз жазыңыз", ru: "Оставьте первое пожелание" },
  hosts: { kk: "Той иелері", ru: "Хозяева торжества" },
  until: { kk: "Тойға дейін", ru: "До торжества" },
  d: { kk: "күн", ru: "дней" }, h: { kk: "сағат", ru: "часов" }, m: { kk: "минут", ru: "минут" }, s: { kk: "секунд", ru: "секунд" },
  thanks: { kk: "Тойымызға келіп, қуанышымызды бөліскендеріңізге шын жүректен рахмет!", ru: "Сердечно благодарим, что разделили с нами нашу радость!" },
  rsvp: { kk: "Тойға келесіз бе?", ru: "Придёте ли вы?" },
  rsvpLead: { kk: "Жауабыңызды алдын ала білдіруіңізді сұраймыз", ru: "Просим подтвердить ваше присутствие" },
  yes: { kk: "Келемін", ru: "Приду" },
  yes_spouse: { kk: "Жұбайыммен келемін", ru: "Приду с супругом(ой)" },
  no: { kk: "Келе алмаймын", ru: "Не смогу прийти" },
  rsvpDone: { kk: "Жауабыңызға рахмет!", ru: "Спасибо за ответ!" },
  wishDone: { kk: "Тілегіңізге рахмет!", ru: "Спасибо за пожелание!" },
  change: { kk: "Жауапты өзгерту", ru: "Изменить ответ" },
  errRate: { kk: "Тым көп сұраныс. Біраздан кейін қайталаңыз.", ru: "Слишком много запросов. Попробуйте позже." },
  errInvalid: { kk: "Атыңызды және мәтінді толық жазыңыз.", ru: "Заполните имя и текст." },
  errLink: { kk: "Сілтеме жіберуге болмайды.", ru: "Ссылки отправлять нельзя." },
  err: { kk: "Қате шықты. Қайталап көріңіз.", ru: "Ошибка. Попробуйте ещё раз." },
  musicOn: { kk: "Музыканы қосу", ru: "Включить музыку" },
  musicOff: { kk: "Музыканы өшіру", ru: "Выключить музыку" },
} satisfies Record<string, Text>;

export type UIKey = keyof typeof UI;
export const ui = (k: UIKey, lang: Lang) => t(UI[k], lang);

const MONTHS: Record<Lang, string[]> = {
  kk: ["қаңтар", "ақпан", "наурыз", "сәуір", "мамыр", "маусым", "шілде", "тамыз", "қыркүйек", "қазан", "қараша", "желтоқсан"],
  ru: ["января", "февраля", "марта", "апреля", "мая", "июня", "июля", "августа", "сентября", "октября", "ноября", "декабря"],
};
const MONTHS_NOM: Record<Lang, string[]> = {
  kk: ["Қаңтар", "Ақпан", "Наурыз", "Сәуір", "Мамыр", "Маусым", "Шілде", "Тамыз", "Қыркүйек", "Қазан", "Қараша", "Желтоқсан"],
  ru: ["Январь", "Февраль", "Март", "Апрель", "Май", "Июнь", "Июль", "Август", "Сентябрь", "Октябрь", "Ноябрь", "Декабрь"],
};
export const WEEKDAYS_SHORT: Record<Lang, string[]> = {
  kk: ["Дс", "Сс", "Ср", "Бс", "Жм", "Сб", "Жс"],
  ru: ["Пн", "Вт", "Ср", "Чт", "Пт", "Сб", "Вс"],
};
const WEEKDAYS: Record<Lang, string[]> = {
  kk: ["дүйсенбі", "сейсенбі", "сәрсенбі", "бейсенбі", "жұма", "сенбі", "жексенбі"],
  ru: ["понедельник", "вторник", "среда", "четверг", "пятница", "суббота", "воскресенье"],
};

export function parts(date: string) {
  const [y, m, d] = date.split("-").map(Number);
  const wd = (new Date(Date.UTC(y, m - 1, d)).getUTCDay() + 6) % 7; // Monday = 0
  return { y, m, d, wd };
}
export const monthTitle = (date: string, lang: Lang) => { const { y, m } = parts(date); return `${MONTHS_NOM[lang][m - 1]} ${y}`; };
export function longDate(date: string, lang: Lang) {
  const { y, m, d, wd } = parts(date);
  return lang === "kk" ? `${y} жылғы ${d} ${MONTHS.kk[m - 1]}, ${WEEKDAYS.kk[wd]}` : `${d} ${MONTHS.ru[m - 1]} ${y} г., ${WEEKDAYS.ru[wd]}`;
}
export const shortDate = (date: string) => { const { y, m, d } = parts(date); return `${String(d).padStart(2, "0")}.${String(m).padStart(2, "0")}.${y}`; };
