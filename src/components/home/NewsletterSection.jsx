"use client";

export default function NewsletterSection() {
  return (
    <section className="bg-slate-50 py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-[#092C5C] via-[#092C5C] to-[#1688D4] px-6 py-12 text-white shadow-xl sm:px-12 lg:flex lg:items-center lg:justify-between lg:gap-12 lg:py-16">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full bg-[#F5A000]/20 blur-3xl"
          />

          <div className="relative max-w-xl">
            <span className="inline-block rounded-full bg-[#F5A000] px-3 py-1 text-xs font-bold uppercase tracking-wider text-[#092C5C]">
              Stay Connected
            </span>
            <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
              Subscribe to our Community Newsletter
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-200 sm:text-base">
              Get weekly highlights on upcoming social development drives, local volunteer opportunities, and impact stories from Ulfah Events.
            </p>
          </div>

          <form
            onSubmit={(e) => e.preventDefault()}
            className="relative mt-8 flex w-full max-w-md flex-col gap-3 sm:flex-row lg:mt-0"
          >
            <label htmlFor="newsletter-email" className="sr-only">
              Email address
            </label>
            <input
              id="newsletter-email"
              type="email"
              placeholder="Enter your email address"
              className="w-full rounded-full border border-white/25 bg-white px-5 py-3.5 text-sm text-[#092C5C] placeholder-slate-400 outline-none focus:ring-2 focus:ring-[#F5A000]"
            />
            <button
              type="submit"
              className="shrink-0 rounded-full bg-[#F5A000] px-7 py-3.5 text-sm font-bold text-[#092C5C] shadow-md transition hover:bg-amber-400"
            >
              Subscribe
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
