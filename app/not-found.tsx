import Link from "next/link";

export default function NotFound() {
  return (
    <main className="wrap c pt-40 pb-30">
      <h1 className="text-[clamp(36px,6vw,64px)] font-extrabold">Page not found</h1>
      <p className="mt-4 mb-8">The page you&apos;re looking for doesn&apos;t exist.</p>
      <Link className="btn cy px-7 py-3 text-[length:inherit]" href="/">
        Back to home
      </Link>
    </main>
  );
}
