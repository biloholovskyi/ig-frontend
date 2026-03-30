import type { Metadata } from "next";

type Props = { params: Promise<{ id: string }> };

export const metadata: Metadata = { title: "Edit gallery" };

export default async function EditGalleryPage({ params }: Props) {
  const { id } = await params;

  return (
    <div className="p-8 max-w-2xl">
      <h1 className="text-2xl font-bold text-gray-900 mb-6">Edit gallery</h1>
      {/* TODO: GalleryForm component (edit mode, galleryId={id}) */}
    </div>
  );
}
