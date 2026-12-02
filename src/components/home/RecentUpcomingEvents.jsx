import Image from "next/image";
import Link from "next/link";

function formatEventDate(dateValue) {
  const parsed = new Date(dateValue);
  if (Number.isNaN(parsed.getTime())) {
    return "Date TBA";
  }
  return parsed.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

async function fetchRecentUpcomingEvents() {
  const apiUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000";
  try {
    const res = await fetch(`${apiUrl}/api/events?upcoming=true&limit=6`, {
      cache: "no-store",
    });
    if (!res.ok) {
      return { events: [], error: true };
    }
    const data = await res.json();
    return { events: Array.isArray(data?.events) ? data.events : [], error: false };
  } catch {
    return { events: [], error: true };
  }
}

export function EventsGridSkeleton() {
  return (
    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
      {Array.from({ length: 6 }).map((_, index) => (
        <div
          key={index}
          className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm"
        >
          <div className="h-48 w-full animate-pulse bg-slate-200" />
          <div className="space-y-3 p-5">
            <div className="h-4 w-24 animate-pulse rounded bg-slate-200" />
            <div className="h-5 w-3/4 animate-pulse rounded bg-slate-200" />
            <div className="h-4 w-full animate-pulse rounded bg-slate-100" />
            <div className="h-9 w-28 animate-pulse rounded-full bg-slate-200" />
          </div>
        </div>
      ))}
    </div>
  );
}

export default async function RecentUpcomingEvents() {
  const { events, error } = await fetchRecentUpcomingEvents();

  if (error) {
    return (
      <div className="rounded-3xl border border-dashed border-slate-300 bg-white p-10 text-center">
        <p className="text-base font-semibold text-[#092C5C]">
          Unable to load upcoming events right now.
        </p>
        <p className="mt-1 text-sm text-slate-500">
          Make sure <code className="rounded bg-slate-100 px-1.5 py-0.5">ulfha-events-server</code> is running, or try refreshing the page.
        </p>
      </div>
    );
  }

  if (events.length === 0) {
    return (
      <div className="rounded-3xl border border-dashed border-[#1688D4]/40 bg-white p-12 text-center shadow-sm">
        <h3 className="text-lg font-bold text-[#092C5C]">
          No upcoming events scheduled yet
        </h3>
        <p className="mx-auto mt-2 max-w-md text-sm text-slate-600">
          Be the first to launch a community initiative! Once you add events through the Create Event page, the 6 nearest upcoming events will appear here automatically.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <Link
            href="/events/create"
            className="rounded-full bg-[#092C5C] px-6 py-2.5 text-sm font-semibold text-white transition hover:bg-[#1688D4]"
          >
            Create Event
          </Link>
          <Link
            href="/events"
            className="rounded-full border border-slate-300 px-6 py-2.5 text-sm font-semibold text-[#092C5C] transition hover:border-[#1688D4] hover:text-[#1688D4]"
          >
            View All Events
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
      {events.map((event) => (
        <article
          key={event._id}
          className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-1 hover:border-[#1688D4]/50 hover:shadow-lg"
        >
          <div className="relative h-48 w-full overflow-hidden bg-gradient-to-br from-[#092C5C] via-[#1688D4] to-[#F5A000]">
            {event.imageUrl ? (
              <Image
                src={event.imageUrl}
                alt={event.title}
                fill
                unoptimized
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                className="object-cover transition-transform duration-300 group-hover:scale-105"
              />
            ) : (
              <div className="flex h-full w-full items-center justify-center p-6 text-center text-white/90">
                <span className="text-lg font-bold tracking-tight">
                  {event.category || "Community Event"}
                </span>
              </div>
            )}

            <span className="absolute left-3 top-3 rounded-full bg-white/95 px-3 py-1 text-xs font-semibold text-[#092C5C] shadow-sm">
              {event.category || "General"}
            </span>
            <span className="absolute right-3 top-3 rounded-full bg-[#F5A000] px-3 py-1 text-xs font-bold text-[#092C5C] shadow-sm">
              {formatEventDate(event.date)}
            </span>
          </div>

          <div className="flex flex-1 flex-col p-5">
            <h3 className="line-clamp-1 text-lg font-bold text-[#092C5C]">
              {event.title}
            </h3>
            <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-slate-600">
              {event.description}
            </p>

            <div className="mt-4 flex items-center gap-2 text-xs font-medium text-slate-500">
              <svg
                className="h-4 w-4 shrink-0 text-[#1688D4]"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                aria-hidden="true"
              >
                <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
                <circle cx="12" cy="10" r="3" />
              </svg>
              <span className="truncate">{event.location}</span>
            </div>

            <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4">
              <span className="text-xs font-semibold text-[#092C5C]">
                {Number(event.price) > 0 ? `$${event.price}` : "Free Entry"}
              </span>
              <Link
                href={`/events/${event._id}`}
                className="rounded-full bg-[#092C5C] px-4 py-1.5 text-xs font-semibold text-white transition hover:bg-[#1688D4]"
              >
                View Details
              </Link>
            </div>
          </div>
        </article>
      ))}
    </div>
  );
}
