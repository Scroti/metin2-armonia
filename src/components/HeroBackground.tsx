"use client";

import Image from "next/image";
import { useSyncExternalStore } from "react";

type Props = {
  imageSrc: string;
  imageAlt: string;
  /** Pune în public/videos/trailer.mp4 și setează aici: "/videos/trailer.mp4" */
  videoSrc?: string | null;
};

const emptySubscribe = () => () => {};

function useIsClient() {
  return useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );
}

export function HeroBackground({ imageSrc, imageAlt, videoSrc }: Props) {
  const isClient = useIsClient();
  const hasVideo = Boolean(videoSrc);

  return (
    <div className="absolute inset-0 overflow-hidden">
      {/* Imagine — mereu prezentă (SSR + fallback) */}
      <Image
        src={imageSrc}
        alt={imageAlt}
        fill
        priority
        className={`hero-ken-burns object-cover object-center ${hasVideo && isClient ? "opacity-0" : "opacity-100"}`}
        sizes="100vw"
      />

      {/* Video — doar client, după mount */}
      {hasVideo && isClient && videoSrc && (
        <video
          className="hero-ken-burns absolute inset-0 h-full w-full object-cover"
          autoPlay
          muted
          loop
          playsInline
          poster={imageSrc}
          aria-hidden
        >
          <source src={videoSrc} type="video/mp4" />
        </video>
      )}
    </div>
  );
}
