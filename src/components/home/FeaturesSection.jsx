const FEATURES = [
  {
    title: "Discover Upcoming Initiatives",
    description:
      "Browse verified community drives, cleanups, charity fundraisers, and educational workshops happening near you.",
    accent: "bg-[#1688D4]/10 text-[#1688D4]",
    icon: (
      <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
        <circle cx="11" cy="11" r="8" />
        <path d="m21 21-4.3-4.3" />
      </svg>
    ),
  },
  {
    title: "Organize & Manage Events",
    description:
      "Publish new social-development events in minutes and edit or manage your scheduled activities anytime.",
    accent: "bg-[#F5A000]/15 text-[#092C5C]",
    icon: (
      <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
        <rect x="3" y="4" width="18" height="18" rx="3" />
        <path d="M16 2v4M8 2v4M3 10h18M12 14v4M10 16h4" />
      </svg>
    ),
  },
  {
    title: "Track Joined Events",
    description:
      "Join causes with a single click and keep track of every upcoming community service event you signed up for.",
    accent: "bg-[#092C5C]/10 text-[#092C5C]",
    icon: (
      <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
        <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="m16 11 2 2 4-4" />
      </svg>
    ),
  },
  {
    title: "Trusted Member Access",
    description:
      "Protected organizer routes and seamless session management keep your community contributions safe and personal.",
    accent: "bg-[#1688D4]/10 text-[#1688D4]",
    icon: (
      <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z" />
        <path d="m9 12 2 2 4-4" />
      </svg>
    ),
  },
];

export default function FeaturesSection() {
  return (
    <section className="bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-block rounded-full bg-[#1688D4]/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#1688D4]">
            Why Ulfah Events
          </span>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-[#092C5C] sm:text-4xl">
            Built to Empower Community Action
          </h2>
          <p className="mt-3 text-base text-slate-600">
            Everything organizers and volunteers need to coordinate meaningful neighborhood initiatives without friction.
          </p>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {FEATURES.map((feature) => (
            <div
              key={feature.title}
              className="group rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:border-[#1688D4]/50 hover:shadow-lg"
            >
              <div
                className={`inline-flex h-12 w-12 items-center justify-center rounded-xl ${feature.accent}`}
              >
                {feature.icon}
              </div>
              <h3 className="mt-5 text-lg font-bold text-[#092C5C]">
                {feature.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
