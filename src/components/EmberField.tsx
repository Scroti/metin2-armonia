"use client";

import { useSyncExternalStore } from "react";
import type { CSSProperties } from "react";
import { getEmberPositions } from "@/lib/embers";

const emptySubscribe = () => () => {};

function useIsClient() {
  return useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );
}

export function EmberField({ count = 24 }: { count?: number }) {
  const isClient = useIsClient();

  if (!isClient) return null;

  const embers = getEmberPositions(count);

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
      {embers.map((e) => (
        <span
          key={e.id}
          className={`ember ember-${e.size}`}
          style={
            {
              left: e.left,
              bottom: e.bottom,
              animationDelay: e.delay,
              animationDuration: e.duration,
              "--drift": e.drift,
            } as CSSProperties
          }
        />
      ))}
    </div>
  );
}
