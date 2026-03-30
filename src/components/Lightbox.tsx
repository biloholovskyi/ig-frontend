"use client";

import Image from "next/image";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import { useLightboxStore } from "@/stores/lightbox.store";
import type { Photo } from "@/types";

interface LightboxProps {
  photos: Photo[];
}

// Loaded via dynamic import — not in initial bundle
// Usage: const Lightbox = dynamic(() => import('@/components/Lightbox'), { ssr: false })
export default function Lightbox({ photos }: LightboxProps) {
  const { activeIndex, close, prev, next } = useLightboxStore();

  if (activeIndex === null) return null;

  const photo = photos[activeIndex];

  return (
    <div
      className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center"
      onClick={close}
    >
      <button
        onClick={close}
        className="absolute top-4 right-4 text-white/70 hover:text-white"
        aria-label="Close"
      >
        <X size={24} />
      </button>

      <button
        onClick={(e) => { e.stopPropagation(); prev(); }}
        className="absolute left-4 text-white/70 hover:text-white"
        aria-label="Previous"
      >
        <ChevronLeft size={36} />
      </button>

      <div onClick={(e) => e.stopPropagation()}>
        <Image
          src={photo.largeUrl}
          alt={photo.caption ?? ""}
          width={1920}
          height={1080}
          className="max-h-[90vh] max-w-[90vw] object-contain"
          priority
        />
        {photo.caption && (
          <p className="text-white/70 text-sm text-center mt-3">{photo.caption}</p>
        )}
      </div>

      <button
        onClick={(e) => { e.stopPropagation(); next(); }}
        className="absolute right-4 text-white/70 hover:text-white"
        aria-label="Next"
      >
        <ChevronRight size={36} />
      </button>
    </div>
  );
}
