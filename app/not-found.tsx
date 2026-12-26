import Link from 'next/link';

export default function NotFound() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-[#160A07] px-6 text-center text-[#F5E9D5]">
      <p className="text-[10px] uppercase tracking-[0.34em] text-[#C58A48]">
        Error 404
      </p>
      <h1 className="mt-4 font-serif text-5xl sm:text-6xl font-normal">
        A square <em className="text-[#C58A48] font-normal">missing.</em>
      </h1>
      <p className="mt-5 max-w-md text-sm text-[#F5E9D5]/65">
        This tasting room doesn&apos;t exist. Return to the main atelier to continue your journey.
      </p>
      <Link
        href="/"
        className="mt-8 bg-[#C58A48] px-8 py-4 text-[11px] font-semibold uppercase tracking-[0.24em] text-[#160A07] hover:bg-[#DDA565] transition-colors"
      >
        Return Home
      </Link>
    </main>
  );
}
