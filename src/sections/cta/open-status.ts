import type { OpeningHours } from "@/content/types";

export interface OpenState {
  open: boolean;
  /** "HH:MM" em que fecha (se aberto) ou abre (se fechado) */
  time: string;
  /** dias até a próxima abertura */
  inDays: number;
  weekday: number;
}

const DAY = 1440;
const WEEK = DAY * 7;
const minutes = (value: string) => {
  const [h, m] = value.split(":").map(Number);
  return h * 60 + m;
};

/** Horários que passam da meia-noite (ex.: 18:00–00:30) pertencem ao dia em que abriram. */
export function getOpenStatus(hours: OpeningHours[], now: Date): OpenState {
  const today = now.getDay();
  const at = today * DAY + now.getHours() * 60 + now.getMinutes();
  let best: { wait: number; day: number; time: string } | null = null;

  for (const slot of hours) {
    for (const day of slot.days) {
      const start = day * DAY + minutes(slot.open);
      let length = minutes(slot.close) - minutes(slot.open);
      if (length <= 0) length += DAY;
      const since = (at - start + WEEK) % WEEK;
      if (since < length) return { open: true, time: slot.close, inDays: 0, weekday: day };
      const wait = WEEK - since;
      if (!best || wait < best.wait) best = { wait, day, time: slot.open };
    }
  }

  return {
    open: false,
    time: best?.time ?? "",
    inDays: best ? (best.day - today + 7) % 7 : 0,
    weekday: best?.day ?? today,
  };
}
