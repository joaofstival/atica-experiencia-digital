"use client";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/Button";
import { checkout } from "@/content/sections/checkout";
import { fill, ui } from "@/content/ui";
import { formatMoney } from "@/lib/format";
import { readOrder, type DemoOrder } from "../order";
import styles from "./confirmado.module.css";

const content = checkout.confirmation;

export function OrderStatus() {
  // undefined = ainda lendo; null = não há pedido nesta aba
  const [order, setOrder] = useState<DemoOrder | null | undefined>(undefined);
  const [step, setStep] = useState(0);

  useEffect(() => {
    let timers: number[] = [];
    // no próximo quadro: a leitura só existe no navegador
    const frame = window.setTimeout(() => {
      const saved = readOrder();
      setOrder(saved);
      if (!saved) return;
      const elapsed = (Date.now() - saved.startedAt) / 1000;
      let at = 0;
      let current = 0;
      const pending: number[] = [];
      checkout.statusSteps.slice(0, -1).forEach((s, index) => {
        at += s.seconds;
        if (elapsed >= at) current = index + 1;
        else pending.push(window.setTimeout(() => setStep(index + 1), (at - elapsed) * 1000));
      });
      setStep(current);
      timers = pending;
    }, 0);
    return () => {
      window.clearTimeout(frame);
      timers.forEach((timer) => window.clearTimeout(timer));
    };
  }, []);

  if (order === undefined) {
    return <div className={styles.page} data-theme="cheddar" />;
  }

  if (order === null) {
    return (
      <div className={styles.page} data-theme="cheddar">
        <h1 className={`t-display ${styles.word}`}>{content.none.title}</h1>
        <p>{content.none.text}</p>
        <div className={styles.actions}>
          <Button href="/cardapio">{ui.cart.browse}</Button>
        </div>
      </div>
    );
  }

  const steps = checkout.statusSteps.map((s, index) =>
    index === checkout.statusSteps.length - 1 && order.fulfillment === "retirada"
      ? { ...s, ...checkout.pickupReady }
      : s,
  );
  const current = steps[step];
  const done = step === steps.length - 1;
  const payment = checkout.paymentMethods.find((m) => m.id === order.paymentId)?.label;

  return (
    <div className={styles.page} data-theme="cheddar">
      <div className={styles.head}>
        <p className={styles.seal}>{content.seal}</p>
        <h1 className={styles.number}>
          {content.numberLabel} <strong>{order.number}</strong>
        </h1>
        <svg className={styles.stamp} viewBox="0 0 200 200" aria-hidden="true" data-done={done || undefined}>
          <defs>
            <path id="carimbo-volta" d="M100 100m-74 0a74 74 0 1 1 148 0a74 74 0 1 1 -148 0" />
          </defs>
          <text>
            <textPath href="#carimbo-volta" textLength="462">
              {content.stampText}
            </textPath>
          </text>
          <path className={styles.drop} d="M100 58c16 22 26 36 26 50a26 26 0 1 1-52 0c0-14 10-28 26-50z" />
        </svg>
      </div>

      <div className={styles.now} role="status" aria-live="polite">
        <p key={current.id} className={`t-display ${styles.word}`}>
          {current.label}
        </p>
        <p className={styles.note}>{current.note}</p>
      </div>

      <ol className={styles.track} role="list" aria-label={content.progressLabel}>
        {steps.map((s, index) => (
          <li
            key={s.id}
            data-state={index < step || (done && index === step) ? "done" : index === step ? "current" : "next"}
            aria-current={index === step ? "step" : undefined}
          >
            {/* cada trecho enche no tempo do status */}
            <span className={styles.bar} aria-hidden="true">
              <span style={index === step && !done ? { animationDuration: `${s.seconds}s` } : undefined} />
            </span>
            <span>{s.label}</span>
          </li>
        ))}
      </ol>

      <section className={styles.ticket} aria-labelledby="itens-titulo">
        <h2 id="itens-titulo">{content.itemsTitle}</h2>
        <ul role="list">
          {order.items.map((item) => (
            <li key={item.name}>
              {fill("{n}× {name}", { n: item.quantity, name: item.name })}
            </li>
          ))}
        </ul>
        <p>
          {content.paymentLabel}: {payment}
        </p>
        <p className={styles.total}>
          {ui.cart.total}: {formatMoney(order.total)}
        </p>
        <p>{ui.cart.demoNote}</p>
      </section>

      <div className={styles.actions}>
        <Button href="/cardapio">{content.again}</Button>
        <Button href="/" variant="ghost">
          {content.home}
        </Button>
      </div>
    </div>
  );
}
