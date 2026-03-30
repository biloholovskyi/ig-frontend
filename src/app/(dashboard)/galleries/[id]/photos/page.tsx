type Props = { params: Promise<{ id: string }> };

export default async function ManagePhotosPage({ params }: Props) {
  const { id } = await params;

  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold text-gray-900 mb-6">Manage photos</h1>
      {/* TODO: PhotoUpload component (galleryId={id}) */}
      {/* TODO: PhotoManager component — reorder, caption, delete */}
    </div>
  );
}
