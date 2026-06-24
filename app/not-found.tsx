import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <main className="grid min-h-screen place-items-center bg-carbon px-6 text-center text-bone">
      <div>
        <p className="mb-4 text-sm uppercase tracking-[.4em] text-volt">404</p>
        <h1 className="text-gradient text-6xl font-semibold uppercase md:text-9xl">Page Not Found</h1>
        <p className="mx-auto mt-6 max-w-xl text-lg text-bone/60">
          The page you are looking for is not part of Khushi&apos;s portfolio.
        </p>
        <Link
          href="/"
          className="mt-10 inline-flex items-center gap-3 rounded-full bg-bone px-7 py-4 text-sm font-semibold uppercase tracking-[.2em] text-carbon transition hover:bg-volt"
        >
          <ArrowLeft size={18} /> Home
        </Link>
      </div>
    </main>
  );
}
