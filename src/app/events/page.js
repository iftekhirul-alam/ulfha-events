import Link from "next/link";
import { Suspense } from "react";
import { fetchUpcomingEvents } from "@/app/lib/events";
import EventsGridSkeleton from "@/components/events/EventsGridSkeleton";
import UpcomingEventsBrowser from "@/components/events/UpcomingEventsBrowser";

export const metadata = {
  title: "Upcoming Events | Ulfah Events",
  description:
    "Browse, search, and filter upcoming social development and community-service events on Ulfah Events.",
};

async function UpcomingEventsLoader() {
  const { events, error } = await fetchUpcomingEvents();
  return <UpcomingEventsBrowser initialEvents={events} initialError={error} />;
}

export default function UpcomingEventsPage() {
  return (
    <section className="min-h-[calc(100vh-12rem)] bg-slate-50 pb-16 transition-colors duration-300 dark:bg-slate-950">
      {/* Page Header */}
      <div className="border-b border-slate-200 bg-gradient-to-br from-white via-slate-50 to-[#1688D4]/10 py-12 dark:border-slate-800 dark:from-slate-950 dark:via-slate-900 dark:to-[#092C5C]/40">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-6 px-4 sm:px-6 md:flex-row md:items-end lg:px-8">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-[#1688D4]/30 bg-white px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#1688D4] dark:border-[#1688D4]/40 dark:bg-slate-900/90 dark:text-[#56B8F5]">
              <span className="h-2 w-2 rounded-full bg-[#F5A000]" />
              Community Calendar
            </span>
            <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-[#092C5C] dark:text-white sm:text-4xl">
              Upcoming Events
            </h1>
            <p className="mt-2 max-w-2xl text-sm text-slate-600 dark:text-slate-300 sm:text-base">
              Explore active community-service drives, educational workshops, and neighborhood initiatives open for volunteers.
            </p>
          </div>

          <Link
            href="/events/create"
            prefetch={false}
            className="inline-flex shrink-0 items-center justify-center rounded-full bg-[#092C5C] px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-[#1688D4] dark:bg-[#1688D4] dark:hover:bg-[#38BDF8] dark:hover:text-slate-950"
          >
            + Create Event
          </Link>
        </div>
      </div>

      {/* Events Browser */}
      <div className="mx-auto mt-8 max-w-7xl px-4 sm:px-6 lg:px-8">
        <Suspense fallback={<EventsGridSkeleton count={6} />}>
          <UpcomingEventsLoader />
        </Suspense>
      </div>
    </section>
  );
}