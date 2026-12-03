"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { authClient } from "@/app/lib/auth-client";
import { formatEventDate, getApiUrl } from "@/app/lib/events";
import EventsGridSkeleton from "@/components/events/EventsGridSkeleton";

export default function JoinedEventsView() {
  const router = useRouter();
  const { data: session, isPending } = authClient.useSession();
  const user = session?.user;

  const [events, setEvents] = useState([]);
  const [loadedUserId, setLoadedUserId] = useState(null);
  const [fetchError, setFetchError] = useState(false);
  const [leavingId, setLeavingId] = useState(null);

  useEffect(() => {
    if (!isPending && !user) {
      router.replace("/login");
    }
  }, [isPending, user, router]);

  useEffect(() => {
    if (isPending || !user?.id) return;

    let active = true;
    fetch(
      `${getApiUrl()}/api/events?joinedBy=${encodeURIComponent(user.id)}`,
      { cache: "no-store" }
    )
      .then((res) =>
        res.ok
          ? res.json()
          : Promise.reject(new Error("Failed to load joined events"))
      )
      .then((data) => {
        if (!active) return;
        setEvents(Array.isArray(data?.events) ? data.events : []);
        setFetchError(false);
        setLoadedUserId(user.id);
      })
      .catch(() => {
        if (!active) return;
        setFetchError(true);
        setLoadedUserId(user.id);
      });

    return () => {
      active = false;
    };
  }, [isPending, user?.id]);

  async function refreshJoinedEvents() {
    if (!user?.id) return;
    setLoadedUserId(null);
    try {
      const res = await fetch(
        `${getApiUrl()}/api/events?joinedBy=${encodeURIComponent(user.id)}`,
        { cache: "no-store" }
      );
      if (!res.ok) throw new Error("Failed");
      const data = await res.json();
      setEvents(Array.isArray(data?.events) ? data.events : []);
      setFetchError(false);
    } catch {
      setFetchError(true);
    } finally {
      setLoadedUserId(user.id);
    }
  }

  async function handleLeaveEvent(eventId) {
    setLeavingId(eventId);
    try {
      const { data: tokenData, error: tokenError } = await authClient.token();
      if (tokenError || !tokenData?.token) {
        toast.error("Your session expired. Please log in again.");
        router.push("/login");
        return;
      }

      const response = await fetch(`${getApiUrl()}/api/events/${eventId}/join`, {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${tokenData.token}`,
        },
      });

      const data = await response.json();
      if (!response.ok) {
        toast.error(data?.message || "Could not leave event.");
        return;
      }

      setEvents((prev) => prev.filter((item) => item._id !== eventId));
      toast.success("You have left this event.");
      router.refresh();
    } catch (err) {
      toast.error(err?.message || "Could not connect to the event server.");
    } finally {
      setLeavingId(null);
    }
  }

  const loadingEvents =
    isPending || !user || (Boolean(user?.id) && loadedUserId !== user.id);

  return (
    <div className="mx-auto max-w-7xl space-y-8">
      {/* Header */}
      <div className="flex flex-col justify-between gap-6 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:flex-row sm:items-center sm:p-8">
        <div>
          <span className="inline-block rounded-full bg-[#F5A000]/20 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#092C5C]">
            My Schedule
          </span>
          <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-[#092C5C]">
            Joined Events
          </h1>
          <p className="mt-1.5 text-sm text-slate-600">
            Keep track of the community events and volunteer drives you have joined.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-4">
          {!loadingEvents && !fetchError && (
            <div className="rounded-2xl bg-slate-50 px-5 py-2.5 text-center">
              <p className="text-lg font-extrabold text-[#1688D4]">
                {events.length}
              </p>
              <p className="text-[11px] font-medium text-slate-500">
                Joined {events.length === 1 ? "Event" : "Events"}
              </p>
            </div>
          )}

          <Link
            href="/events"
            className="rounded-full bg-[#092C5C] px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-[#1688D4]"
          >
            Browse Upcoming Events
          </Link>
        </div>
      </div>

      {/* Content */}
      {loadingEvents ? (
        <EventsGridSkeleton count={3} />
      ) : fetchError ? (
        <div className="rounded-3xl border border-dashed border-slate-300 bg-white p-10 text-center">
          <p className="text-base font-semibold text-[#092C5C]">
            Unable to load your joined events right now.
          </p>
          <p className="mt-1 text-sm text-slate-500">
            Make sure{" "}
            <code className="rounded bg-slate-100 px-1.5 py-0.5">
              ulfha-events-server
            </code>{" "}
            is running and try again.
          </p>
          <button
            type="button"
            onClick={refreshJoinedEvents}
            className="mt-4 rounded-full bg-[#092C5C] px-5 py-2 text-xs font-semibold text-white transition hover:bg-[#1688D4]"
          >
            Retry
          </button>
        </div>
      ) : events.length === 0 ? (
        <div className="rounded-3xl border border-dashed border-[#1688D4]/40 bg-white p-12 text-center shadow-sm">
          <h2 className="text-lg font-bold text-[#092C5C]">
            You haven&apos;t joined any events yet
          </h2>
          <p className="mx-auto mt-2 max-w-md text-sm text-slate-600">
            Explore upcoming community initiatives and click &ldquo;Join Event&rdquo; on any event details page to reserve your spot.
          </p>
          <Link
            href="/events"
            className="mt-6 inline-block rounded-full bg-[#092C5C] px-7 py-3 text-sm font-semibold text-white transition hover:bg-[#1688D4]"
          >
            Explore Events
          </Link>
        </div>
      ) : (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {events.map((eventItem) => {
            const joinedCount = Array.isArray(eventItem.participants)
              ? eventItem.participants.length
              : 0;
            const capacity = Number(eventItem.capacity) || 100;

            return (
              <article
                key={eventItem._id}
                className="flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-1 hover:border-[#1688D4]/50 hover:shadow-lg"
              >
                <div className="relative h-48 w-full overflow-hidden bg-gradient-to-br from-[#092C5C] via-[#1688D4] to-[#F5A000]">
                  {eventItem.imageUrl ? (
                    <Image
                      src={eventItem.imageUrl}
                      alt={eventItem.title}
                      fill
                      unoptimized
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      className="object-cover"
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center p-6 text-center text-white/90">
                      <span className="text-lg font-bold tracking-tight">
                        {eventItem.category || "Community Event"}
                      </span>
                    </div>
                  )}

                  <span className="absolute left-3 top-3 rounded-full bg-emerald-500 px-3 py-1 text-xs font-bold text-white shadow-sm">
                    Joined &check;
                  </span>
                  <span className="absolute right-3 top-3 rounded-full bg-[#F5A000] px-3 py-1 text-xs font-bold text-[#092C5C] shadow-sm">
                    {formatEventDate(eventItem.date)}
                  </span>
                </div>

                <div className="flex flex-1 flex-col p-5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded-full bg-[#1688D4]/10 px-2.5 py-0.5 text-xs font-semibold text-[#1688D4]">
                      {eventItem.category || "General"}
                    </span>
                    <span className="text-xs font-medium text-slate-500">
                      {joinedCount} / {capacity} volunteers
                    </span>
                  </div>

                  <h2 className="mt-3 line-clamp-1 text-lg font-bold text-[#092C5C]">
                    {eventItem.title}
                  </h2>

                  <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-slate-600">
                    {eventItem.description}
                  </p>

                  <div className="mt-4 space-y-1 text-xs font-medium text-slate-500">
                    <p className="truncate">{eventItem.location}</p>
                    {eventItem.time && (
                      <p className="truncate">{eventItem.time}</p>
                    )}
                  </div>

                  <div className="mt-auto flex items-center justify-between gap-3 border-t border-slate-100 pt-4">
                    <Link
                      href={`/events/${eventItem._id}`}
                      className="rounded-full bg-[#092C5C] px-4 py-1.5 text-xs font-semibold text-white transition hover:bg-[#1688D4]"
                    >
                      View Details
                    </Link>

                    <button
                      type="button"
                      onClick={() => handleLeaveEvent(eventItem._id)}
                      disabled={leavingId === eventItem._id}
                      className="rounded-full border border-rose-200 bg-rose-50 px-4 py-1.5 text-xs font-semibold text-rose-600 transition hover:bg-rose-600 hover:text-white disabled:opacity-60"
                    >
                      {leavingId === eventItem._id ? "Leaving..." : "Leave"}
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
