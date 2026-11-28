import Link from 'next/link';

export default function NotFound() {
  return (
    <main className="mx-auto flex min-h-screen max-w-xl flex-col justify-center px-6">
      <p className="font-mono text-sm text-accent">404</p>
      <h1 className="mt-2 text-3xl font-bold">Page not found</h1>
      <p className="mt-4 text-muted">That page doesn&apos;t exist (or the demo moved).</p>
      <p className="mt-8">
        <Link href="/" className="text-accent underline-offset-4 hover:underline">
          ← Back to portfolio
        </Link>
      </p>
    </main>
  );
}
