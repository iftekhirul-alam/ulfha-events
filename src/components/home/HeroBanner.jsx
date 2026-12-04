import Image from "next/image";
import Link from "next/link";

const IMPACT_PILLARS = [
  {
    label: "Tree Plantation",
    color: "bg-[#1688D4]/15 text-[#1688D4] dark:bg-[#1688D4]/20 dark:text-[#56B8F5]",
  },
  {
    label: "Food Drives",
    color: "bg-[#F5A000]/20 text-[#092C5C] dark:bg-[#F5A000]/20 dark:text-[#F5A000]",
  },
  {
    label: "Youth Mentorship",
    color: "bg-[#092C5C]/10 text-[#092C5C] dark:bg-slate-800 dark:text-slate-200",
  },
  {
    label: "Health Camps",
    color: "bg-[#1688D4]/15 text-[#1688D4] dark:bg-[#1688D4]/20 dark:text-[#56B8F5]",
  },
];

export default function HeroBanner() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-white via-slate-50 to-[#1688D4]/10 py-16 transition-colors duration-300 dark:from-slate-950 dark:via-slate-900 dark:to-[#092C5C]/40 sm:py-20 lg:py-24">
      {/* Subtle decorative accents */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-0 h-80 w-80 rounded-full bg-[#F5A000]/15 blur-3xl dark:bg-[#F5A000]/10"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 left-0 h-80 w-80 rounded-full bg-[#1688D4]/15 blur-3xl dark:bg-[#1688D4]/20"
      />

      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
        {/* Left Copy */}
        <div className="lg:col-span-7">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#1688D4]/30 bg-white px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-[#1688D4] shadow-sm dark:border-[#1688D4]/40 dark:bg-slate-900/90 dark:text-[#56B8F5]">
            <span className="h-2 w-2 rounded-full bg-[#F5A000]" />
            Social Development &amp; Community Service
          </span>

          <h1 className="mt-5 text-4xl font-extrabold tracking-tight text-[#092C5C] dark:text-white sm:text-5xl lg:text-6xl">
            Bringing People Together for{" "}
            <span className="text-[#1688D4] dark:text-[#38BDF8]">Lasting</span>{" "}
            <span className="text-[#F5A000]">Community Impact</span>
          </h1>

          <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-600 dark:text-slate-300 sm:text-lg">
            Ulfah Events connects passionate volunteers, local organizers, and neighbors to create meaningful change—from green tree-planting drives and food banks to youth workshops and neighborhood cleanups.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <Link
              href="/events"
              className="rounded-full bg-[#092C5C] px-7 py-3.5 text-sm font-semibold text-white shadow-md transition hover:bg-[#1688D4] dark:bg-[#1688D4] dark:hover:bg-[#38BDF8] dark:hover:text-slate-950"
            >
              Explore Upcoming Events
            </Link>
            <Link
              href="/events/create"
              prefetch={false}
              className="rounded-full border-2 border-[#F5A000] bg-white px-7 py-3.5 text-sm font-semibold text-[#092C5C] transition hover:bg-[#F5A000] hover:text-[#092C5C] dark:bg-transparent dark:text-white dark:hover:bg-[#F5A000] dark:hover:text-slate-950"
            >
              Host an Initiative
            </Link>
          </div>

          <div className="mt-8 flex flex-wrap gap-2.5">
            {IMPACT_PILLARS.map((pillar) => (
              <span
                key={pillar.label}
                className={`rounded-full px-3.5 py-1 text-xs font-semibold ${pillar.color}`}
              >
                {pillar.label}
              </span>
            ))}
          </div>
        </div>

        {/* Right Showcase */}
        <div className="lg:col-span-5">
          <div className="relative rounded-3xl border border-slate-200 bg-white p-3 shadow-2xl shadow-[#092C5C]/10 dark:border-slate-800 dark:bg-slate-900 dark:shadow-black/40">
            <div className="relative aspect-[4/3] overflow-hidden rounded-2xl">
              <Image
                src="/images/gallery/tree-plantation.jpg"
                alt="Volunteers planting trees together at a community service event"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 42vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#092C5C]/80 via-transparent to-transparent" />
              <div className="absolute bottom-4 left-4 right-4 text-white">
                <span className="inline-block rounded-full bg-[#F5A000] px-3 py-0.5 text-[11px] font-bold uppercase tracking-wider text-[#092C5C]">
                  Community Action
                </span>
                <p className="mt-1.5 text-sm font-semibold">
                  Uniting neighbors through hands-on social service
                </p>
              </div>
            </div>

            <div className="mt-3 grid grid-cols-3 gap-2 rounded-2xl bg-slate-50 p-3 text-center dark:bg-slate-800/70">
              <div>
                <p className="text-lg font-extrabold text-[#092C5C] dark:text-white">100%</p>
                <p className="text-[11px] font-medium text-slate-500 dark:text-slate-400">Community Led</p>
              </div>
              <div className="border-x border-slate-200 dark:border-slate-700">
                <p className="text-lg font-extrabold text-[#1688D4] dark:text-[#38BDF8]">Open</p>
                <p className="text-[11px] font-medium text-slate-500 dark:text-slate-400">To Volunteers</p>
              </div>
              <div>
                <p className="text-lg font-extrabold text-[#F5A000]">Local</p>
                <p className="text-[11px] font-medium text-slate-500 dark:text-slate-400">Real Impact</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}