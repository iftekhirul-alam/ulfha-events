import Link from "next/link";

export default function EventNotFound() {
  return (
    <section className="flex min-h-[calc(100vh-12rem)] items-center justify-center bg-slate-50 px-4 py-16">
      <div className="max-w-md rounded-3xl border border-slate-200 bg-white p-10 text-center shadow-lg">
        <span className="inline-block rounded-full bg-[#F5A000]/15 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#092C5C]">
          404 &bull; Not Found
        </span>
        <h1 className="mt-4 text-2xl font-bold text-[#092C5C]">
          Event Not Found
        </h1>
        <p className="mt-2 text-sm text-slate-600">
          This event may have been removed or the link might be incorrect.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <Link
            href="/events"
            className="rounded-full bg-[#092C5C] px-6 py-2.5 text-sm font-semibold text-white transition hover:bg-[#1688D4]"
          >
            Browse Upcoming Events
          </Link>
          <Link
            href="/"
            className="rounded-full border border-slate-300 px-6 py-2.5 text-sm font-semibold text-[#092C5C] transition hover:border-[#1688D4] hover:text-[#1688D4]"
          >
            Go Home
          </Link>
        </div>
      </div>
    </section>
  );
}
