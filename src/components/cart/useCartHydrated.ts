"use client";
import { useSyncExternalStore } from "react";
import { useCart } from "@/lib/cart/store";

/** false até a comanda salva ser lida do localStorage (evita piscar "vazia"). */
export function useCartHydrated(): boolean {
  return useSyncExternalStore(
    (onChange) => useCart.persist.onFinishHydration(onChange),
    () => useCart.persist.hasHydrated(),
    () => false,
  );
}
