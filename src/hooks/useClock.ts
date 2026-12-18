"use client";

import { useSyncExternalStore } from "react";

// Hora de Santa Maria ao vivo ("13:46"). O servidor devolve "" (sem divergência de hidratação); o relógio entra no cliente.
const clockFormat = new Intl.DateTimeFormat("pt-BR", {
  timeZone: "America/Sao_Paulo",
  hour: "2-digit",
  minute: "2-digit",
  hourCycle: "h23",
});

function subscribeClock(onChange: () => void) {
  const id = window.setInterval(onChange, 1000);
  return () => window.clearInterval(id);
}

export function useClock() {
  return useSyncExternalStore(
    subscribeClock,
    () => clockFormat.format(new Date()),
    () => "",
  );
}
