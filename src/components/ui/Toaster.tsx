"use client";
/**
 * Mostra os avisos disparados por notify(). Fica no layout. Dono: S4.
 */
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";
import { useReducedMotion } from "@/lib/motion";
import { NOTIFY_EVENT, type NotifyDetail } from "./notify";
import styles from "./Toaster.module.css";

const LIFETIME = 3200;

export function Toaster() {
  const [items, setItems] = useState<NotifyDetail[]>([]);
  const reduce = useReducedMotion();

  useEffect(() => {
    const timers = new Set<number>();
    const onNotify = (event: Event) => {
      const detail = (event as CustomEvent<NotifyDetail>).detail;
      setItems((list) => [...list.slice(-2), detail]);
      const timer = window.setTimeout(() => {
        timers.delete(timer);
        setItems((list) => list.filter((item) => item.id !== detail.id));
      }, LIFETIME);
      timers.add(timer);
    };
    window.addEventListener(NOTIFY_EVENT, onNotify);
    return () => {
      window.removeEventListener(NOTIFY_EVENT, onNotify);
      timers.forEach((timer) => window.clearTimeout(timer));
    };
  }, []);

  return (
    <div className={styles.region} role="status" aria-live="polite">
      <AnimatePresence initial={false}>
        {items.map((item) => (
          <motion.p
            key={item.id}
            layout={!reduce}
            className={styles.toast}
            data-tone={item.tone}
            initial={reduce ? { opacity: 0 } : { opacity: 0, y: 36, scaleX: 0.7, rotate: -4 }}
            animate={{ opacity: 1, y: 0, scaleX: 1, rotate: -1 }}
            exit={reduce ? { opacity: 0 } : { opacity: 0, y: -12, transition: { duration: 0.2 } }}
            transition={{ type: "spring", stiffness: 420, damping: 30 }}
          >
            {item.message}
          </motion.p>
        ))}
      </AnimatePresence>
    </div>
  );
}
