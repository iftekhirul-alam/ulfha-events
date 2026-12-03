import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { fetchEventById } from "@/app/lib/events";
import EventDetailsView from "@/components/events/EventDetailsView";

export const metadata = {
  title: "Event Details | Ulfah Events",
  description:
    "View full community event details and join upcoming initiatives on Ulfah Events.",
};

function EventDetailsSkeleton() {
  return (
    <div className="mx-auto max-w-5xl space-y-6">
      <div className="h-5 w-44 animate-pulse rounded bg-slate-200" />
      <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
        <div className="h-80 w-full animate-pulse bg-slate-200" />
        <div className="grid gap-8 p-8 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-7">
            <div className="h-6 w-48 animate-pulse rounded bg-slate-200" />
            <div className="h-4 w-full animate-pulse rounded bg-slate-100" />
            <div className="h-4 w-5/6 animate-pulse rounded bg-slate-100" />
          </div>
          <div className="h-64 rounded-2xl bg-slate-100 animate-pulse lg:col-span-5" />
        </div>
      </div>
    </div>
  );
}

async function EventDetailsLoader({ paramsPromise }) {
  const { id } = await paramsPromise;
  const { event, notFound: isMissing, error } = await fetchEventById(id);

  if (isMissing) {
    notFound();
  }

  if (error || !event) {
    return (
      <div className="mx-auto max-w-2xl rounded-3xl border border-dashed border-slate-300 bg-white p-10 text-center">
        <h1 className="text-xl font-bold text-[#092C5C]">
          Unable to load event details
        </h1>
        <p className="mt-2 text-sm text-slate-600">
          Make sure{" "}
          <code className="rounded bg-slate-100 px-1.5 py-0.5">
            ulfha-events-server
          </code>{" "}
          is running and try again.
        </p>
        <Link
          href="/events"
          className="mt-5 inline-block rounded-full bg-[#092C5C] px-6 py-2.5 text-sm font-semibold text-white transition hover:bg-[#1688D4]"
        >
          Back to Upcoming Events
        </Link>
      </div>
    );
  }

  return <EventDetailsView initialEvent={event} />;
}

export default function EventDetailsPage({ params }) {
  return (
    <section className="min-h-[calc(100vh-12rem)] bg-slate-50 px-4 py-10 sm:px-6 lg:px-8">
      <Suspense fallback={<EventDetailsSkeleton />}>
        <EventDetailsLoader paramsPromise={params} />
      </Suspense>
    </section>
  );
}
