type Props = { params: Promise<{ slug: string }> };

export default async function GalleryAccessPage({ params }: Props) {
  const { slug } = await params;

  return (
    <div>
      {/* TODO: PasswordGate component (slug={slug}) */}
    </div>
  );
}
