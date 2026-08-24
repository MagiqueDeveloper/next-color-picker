import Link from "next/link";

export default function NotFound() {
  return (
    <main className="flex min-h-dvh flex-col items-center justify-center gap-4 bg-[#aabbcc] p-6 text-center">
      <p className="font-mono text-6xl font-bold text-white drop-shadow">
        404
      </p>
      <p className="text-white/90">That color doesn&apos;t exist.</p>
      <Link
        href="/"
        className="rounded-full bg-white/20 px-5 py-2 text-sm font-medium text-white backdrop-blur transition-colors hover:bg-white/30"
      >
        Back to the picker
      </Link>
    </main>
  );
}
