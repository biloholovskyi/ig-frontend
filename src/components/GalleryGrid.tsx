"use client";

import Image from "next/image";
import type { Photo } from "@/types";

interface GalleryGridProps {
  photos: Photo[];
  onPhotoClick?: (index: number) => void;
}

export function GalleryGrid({ photos, onPhotoClick }: GalleryGridProps) {
  if (photos.length === 0) {
    return (
      <div className="py-24 text-center text-gray-400">No photos yet.</div>
    );
  }

  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-1">
      {photos.map((photo, index) => (
        <button
          key={photo.id}
          onClick={() => onPhotoClick?.(index)}
          className="aspect-square overflow-hidden bg-gray-100 focus:outline-none focus:ring-2 focus:ring-accent-500"
        >
          <Image
            src={photo.thumbnailUrl}
            alt={photo.caption ?? `Photo ${index + 1}`}
            width={400}
            height={400}
            className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
            loading={index < 8 ? "eager" : "lazy"}
            sizes="(max-width: 768px) 50vw, (max-width: 1200px) 33vw, 25vw"
          />
        </button>
      ))}
    </div>
  );
}
