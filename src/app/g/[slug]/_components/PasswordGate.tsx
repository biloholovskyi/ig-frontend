"use client";

// TODO: form → POST /galleries/[slug]/access with password
// TODO: on success backend sets access cookie, redirect back to /g/[slug]
export function PasswordGate({ slug }: { slug: string }) {
  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="w-full max-w-sm text-center">
        <h1 className="text-xl font-semibold mb-4">This gallery is private</h1>
        <form>
          {/* TODO: password input + submit */}
        </form>
      </div>
    </div>
  );
}
