export type Lang = "kk" | "ru";
export type Text = { kk: string; ru?: string };
export type EventType = "wedding" | "sundet" | "mereitoi" | "qyz_uzatu" | "tusaukeser" | "besik_toi" | "syrga_salu" | "kudalyq" | "tugan_kun" | "as";
export type Theme = "altyn" | "aspan" | "ornek" | "gul" | "aq" | "dala" | "balapan" | "tynysh"
  // VIP designs: a full-screen AI-painted scene behind the page
  | "saray" | "batyr" | "gulzar" | "ayly" | "mangi";
export type RsvpStatus = "yes" | "yes_spouse" | "no";

export interface EventData {
  slug: string;
  type: EventType;
  theme: Theme;
  languages: Lang[];
  names: string;
  date: string; // YYYY-MM-DD
  time: string; // HH:MM
  utc_offset: string; // +05:00
  greeting: Text;
  venue: { name: string; address: string; gis_url: string };
  hosts: Text;
  thank_you?: Text;
  gather_time?: string; // HH:MM, guests arrive (before `time`)
  program?: { time: string; text: Text }[];
  dress_code?: { text: Text; colors?: string[] };
  photo?: string; // URL; without it the cover shows the theme's ornament instead
  gallery?: string[]; // up to 2 extra picture URLs: after the greeting and after the venue
  music?: string; // URL; optional (ас is usually without music)
  scene?: string; // VIP only: URL of this order's own AI-painted scene; without it the design's built-in scene is used
}

export interface EventRow { id: string; slug: string; host_token: string; data: EventData }
export interface Wish { id: string; name: string; message: string; created_at: string }
export interface Rsvp {
  id: string; name: string; status: RsvpStatus; guests: number;
  from_city?: boolean; comment?: string | null; created_at: string;
}
export interface RsvpInput { name: string; status: RsvpStatus; guests: number; from_city: boolean; comment: string | null }
export const MAX_PARTY = 10;
export const startsAt = (e: Pick<EventData, "date" | "time" | "utc_offset">) =>
  new Date(`${e.date}T${e.time}:00${e.utc_offset || "+05:00"}`);
