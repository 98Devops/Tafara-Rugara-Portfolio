'use client';
import Link from 'next/link';
import { useEffect } from 'react';
export default function ErrorPage({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error('Route error:', error);
  }, [error]);
  return (
    <main className="cinematic-home utility-page wrap">
      <p className="cinema-eyebrow">A small detour</p>
      <h1>
        Something needs
        <br />
        <em>another try.</em>
      </h1>
      <p>This page couldn’t load. Try again or head back to the homepage.</p>
      <button className="btn-solid" onClick={reset}>
        Try again
      </button>
      <Link href="/" className="text-link">
        Back to home
      </Link>
    </main>
  );
}
