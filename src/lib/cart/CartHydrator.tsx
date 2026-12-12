"use client";
import { useEffect } from "react";
import { useCart } from "./store";

/** Carrega a comanda salva no localStorage depois da hidratação (evita divergência servidor/cliente). */
export function CartHydrator() {
  useEffect(() => {
    void useCart.persist.rehydrate();
  }, []);
  return null;
}
