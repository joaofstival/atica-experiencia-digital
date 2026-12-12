/**
 * Aviso curto (toast), anunciado também para leitores de tela pelo <Toaster />.
 * API final da Fase 0; dono: S4.
 *
 *   notify("O Atiça na comanda");
 */
export type NotifyTone = "info" | "success";

export interface NotifyDetail {
  id: number;
  message: string;
  tone: NotifyTone;
}

export const NOTIFY_EVENT = "atica:notify";

let sequence = 0;

export function notify(message: string, tone: NotifyTone = "success") {
  if (typeof window === "undefined") return;
  sequence += 1;
  window.dispatchEvent(new CustomEvent<NotifyDetail>(NOTIFY_EVENT, { detail: { id: sequence, message, tone } }));
}
