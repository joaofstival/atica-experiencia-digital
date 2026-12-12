/**
 * Valor em que cada algarismo rola como um marcador de balcão.
 * O texto completo fica disponível para leitores de tela. Sem animação com movimento reduzido.
 */
import type { CSSProperties } from "react";
import styles from "./RollingNumber.module.css";

const DIGITS = "0123456789";

export function RollingNumber({ value, className }: { value: string; className?: string }) {
  const chars = [...value];
  return (
    <span className={className}>
      <span className="sr-only">{value}</span>
      <span className={styles.roll} aria-hidden="true">
        {chars.map((char, index) => {
          // chave contada da direita: os centavos continuam os mesmos quando o valor cresce
          const key = chars.length - index;
          return DIGITS.includes(char) ? (
            <span key={key} className={styles.column}>
              <span className={styles.strip} style={{ "--digit": Number(char) } as CSSProperties}>
                {[...DIGITS].map((digit) => (
                  <span key={digit}>{digit}</span>
                ))}
              </span>
            </span>
          ) : (
            <span key={`${key}-${char}`} className={styles.fixed}>
              {char}
            </span>
          );
        })}
      </span>
    </span>
  );
}
