import type { Metadata } from "next";

export const metadata: Metadata = { title: "New gallery" };

export default function NewGalleryPage() {
  return (
    <div className="p-8 max-w-2xl">
      <h1 className="text-2xl font-bold text-gray-900 mb-6">Create gallery</h1>
      {/* TODO: GalleryForm component (create mode) */}
    </div>
  );
}
