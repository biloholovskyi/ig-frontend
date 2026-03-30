import type { Gallery, Photo } from "@/types";
import { GalleryGrid } from "@/components/GalleryGrid";

// TODO: dynamic import Lightbox
// const Lightbox = dynamic(() => import('@/components/Lightbox'), { ssr: false })

export function GalleryView({ gallery, photos }: { gallery: Gallery; photos: Photo[] }) {
  return (
    <div>
      <header className="py-12 text-center font-serif">
        <h1 className="text-3xl font-bold">{gallery.name}</h1>
        {gallery.description && (
          <p className="text-gray-500 mt-2">{gallery.description}</p>
        )}
      </header>
      <GalleryGrid photos={photos} />
    </div>
  );
}
