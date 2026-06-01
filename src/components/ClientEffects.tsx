"use client";

import { useSyncExternalStore } from "react";
import { MetinCursor } from "./MetinCursor";

const emptySubscribe = () => () => {};

function useIsClient() {
  return useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );
}

/** Cursor Metin2 autentic — doar în browser */
export function ClientEffects() {
  const isClient = useIsClient();

  if (!isClient) return null;

  return <MetinCursor />;
}
