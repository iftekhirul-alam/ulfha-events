import Image from "next/image";
import Link from "next/link";

const IMPACT_PILLARS = [
  { label: "Tree Plantation", color: "bg-[#1688D4]/15 text-[#1688D4]" },
  { label: "Food Drives", color: "bg-[#F5A000]/20 text-[#092C5C]" },
  { label: "Youth Mentorship", color: "bg-[#092C5C]/10 text-[#092C5C]" },
  { label: "Health Camps", color: "bg-[#1688D4]/15 text-[#1688D4]" },
];

export default function HeroBanner() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-white via-slate-50 to-[#1688D4]/10 py-16 sm:py-20 lg:py-24">
      {/* Subtle decorative accents */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-0 h-80 w-80 rounded-full bg-[#F5A000]/15 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 left-0 h-80 w-80 rounded-full bg-[#1688D4]/15 blur-3xl"
      />

      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
        {/* Left Copy */}
        <div className="lg:col-span-7">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#1688D4]/30 bg-white px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-[#1688D4] shadow-sm">
            <span className="h-2 w-2 rounded-full bg-[#F5A000]" />
            Social Development &amp; Community Service
          </span>

          <h1 className="mt-5 text-4xl font-extrabold tracking-tight text-[#092C5C] sm:text-5xl lg:text-6xl">
            Bringing People Together for{" "}
            <span className="text-[#1688D4]">Lasting</span>{" "}
            <span className="text-[#F5A000]">Community Impact</span>
          </h1>

          <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg">
            Ulfah Events connects passionate volunteers, local organizers, and neighbors to create meaningful change—from green tree-planting drives and food banks to youth workshops and neighborhood cleanups.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <Link
              href="/events"
              className="rounded-full bg-[#092C5C] px-7 py-3.5 text-sm font-semibold text-white shadow-md transition hover:bg-[#1688D4]"
            >
              Explore Upcoming Events
            </Link>
            <Link
              href="/events/create"
              className="rounded-full border-2 border-[#F5A000] bg-white px-7 py-3.5 text-sm font-semibold text-[#092C5C] transition hover:bg-[#F5A000] hover:text-[#092C5C]"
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
          <div className="relative rounded-3xl border border-slate-200 bg-white p-3 shadow-2xl shadow-[#092C5C]/10">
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

            <div className="mt-3 grid grid-cols-3 gap-2 rounded-2xl bg-slate-50 p-3 text-center">
              <div>
                <p className="text-lg font-extrabold text-[#092C5C]">100%</p>
                <p className="text-[11px] font-medium text-slate-500">Community Led</p>
              </div>
              <div className="border-x border-slate-200">
                <p className="text-lg font-extrabold text-[#1688D4]">Open</p>
                <p className="text-[11px] font-medium text-slate-500">To Volunteers</p>
              </div>
              <div>
                <p className="text-lg font-extrabold text-[#F5A000]">Local</p>
                <p className="text-[11px] font-medium text-slate-500">Real Impact</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
