import Link from "next/link";
import { fetchUpcomingEvents } from "@/app/lib/events";
import EventCard from "@/components/events/EventCard";

export default async function RecentUpcomingEvents() {
  const { events, error } = await fetchUpcomingEvents({ limit: 6 });

  if (error) {
    return (
      <div className="rounded-3xl border border-dashed border-slate-300 bg-white p-10 text-center">
        <p className="text-base font-semibold text-[#092C5C]">
          Unable to load upcoming events right now.
        </p>
        <p className="mt-1 text-sm text-slate-500">
          Make sure{" "}
          <code className="rounded bg-slate-100 px-1.5 py-0.5">
            ulfha-events-server
          </code>{" "}
          is running, or try refreshing the page.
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
            prefetch={false}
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
        <EventCard key={event._id} event={event} />
      ))}
    </div>
  );
}
