import type { Metadata } from "next";

type Props = { params: Promise<{ slug: string }> };

// ISR: revalidate every 60s
export const revalidate = 60;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  // TODO: fetch gallery metadata for SEO
  return { title: slug };
}

export default async function GalleryPage({ params }: Props) {
  const { slug } = await params;

  // TODO: fetch gallery by slug
  // TODO: if gallery.isPasswordProtected && no access cookie → redirect to /g/[slug]/access
  // TODO: if gallery not found → notFound()

  return (
    <div>
      {/* TODO: GalleryView component (slug={slug}) */}
    </div>
  );
}
