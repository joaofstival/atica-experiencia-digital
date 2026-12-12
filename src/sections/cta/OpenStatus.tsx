"use client";
/** "Aberto agora" calculado de brand.hours, só no navegador (nunca no render do servidor). */
import clsx from "clsx";
import { useEffect, useState } from "react";
import { brand } from "@/content/brand";
import { cta } from "@/content/sections/cta";
import { fill } from "@/content/ui";
import { getOpenStatus, type OpenState } from "./open-status";
import styles from "./cta.module.css";

export function OpenStatus() {
  const [state, setState] = useState<OpenState | null>(null);

  useEffect(() => {
    const update = () => setState(getOpenStatus(brand.hours, new Date()));
    const first = window.setTimeout(update, 0);
    const every = window.setInterval(update, 30_000);
    return () => {
      window.clearTimeout(first);
      window.clearInterval(every);
    };
  }, []);

  const t = cta.status;
  let headline = t.loading;
  let detail = "";
  if (state) {
    headline = state.open ? t.open : t.closed;
    const day = state.inDays === 0 ? t.today : state.inDays === 1 ? t.tomorrow : t.weekdays[state.weekday];
    detail = state.open
      ? fill(t.closesAt, { time: state.time })
      : state.time
        ? fill(t.opensAt, { day: state.inDays === 0 ? "" : day, time: state.time }).replace(/\s+/g, " ")
        : "";
  }

  return (
    <p className={clsx("t-mono", styles.status)} data-open={state?.open}>
      <span className={styles.lamp} aria-hidden="true" />
      <strong>{headline}</strong>
      {detail ? <span>· {detail}</span> : null}
      <span className={styles.statusNote}>{t.note}</span>
    </p>
  );
}
