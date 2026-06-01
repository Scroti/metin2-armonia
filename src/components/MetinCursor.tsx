"use client";

import { useEffect } from "react";

/**
 * Activează cursorul Metin2 oficial (.cur) pe desktop.
 * Sursă: https://www.rw-designer.com/cursor-detail/231419
 */
export function MetinCursor() {
  useEffect(() => {
    if (!window.matchMedia("(pointer: fine)").matches) return;

    document.body.classList.add("metin-cursor-active");

    return () => {
      document.body.classList.remove("metin-cursor-active");
    };
  }, []);

  return null;
}
