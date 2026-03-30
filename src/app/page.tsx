import Link from "next/link";

export default function HomePage() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center">
      <h1 className="text-4xl font-serif font-bold text-gray-900 mb-4">
        InstaGallery
      </h1>
      <p className="text-gray-500 mb-8">
        Beautiful photo galleries for professional photographers.
      </p>
      <div className="flex gap-4">
        <Link
          href="/login"
          className="px-6 py-2 bg-accent-600 text-white rounded-lg hover:bg-accent-700 transition-colors"
        >
          Sign in
        </Link>
        <Link
          href="/register"
          className="px-6 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
        >
          Get started
        </Link>
      </div>
    </main>
  );
}
