export type Lang = "kk" | "ru";
export type Text = { kk: string; ru?: string };
export type EventType = "wedding" | "sundet" | "mereitoi" | "qyz_uzatu" | "tusaukeser" | "besik_toi" | "syrga_salu" | "kudalyq" | "tugan_kun";
export type Theme = "altyn" | "aspan";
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
  photo: string; // URL
  music: string; // URL
}

export interface EventRow { id: string; slug: string; host_token: string; data: EventData }
export interface Wish { id: string; name: string; message: string; created_at: string }
export interface Rsvp { id: string; name: string; status: RsvpStatus; guests: number; created_at: string }

export const guestsFor = (s: RsvpStatus) => (s === "yes" ? 1 : s === "yes_spouse" ? 2 : 0);
export const startsAt = (e: Pick<EventData, "date" | "time" | "utc_offset">) =>
  new Date(`${e.date}T${e.time}:00${e.utc_offset || "+05:00"}`);
