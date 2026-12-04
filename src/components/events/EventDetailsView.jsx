"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import toast from "react-hot-toast";
import { authClient } from "@/app/lib/auth-client";
import { formatEventDate, getApiUrl } from "@/app/lib/events";

export default function EventDetailsView({ initialEvent }) {
  const router = useRouter();
  const { data: session, isPending } = authClient.useSession();

  const [event, setEvent] = useState(initialEvent);
  const [joining, setJoining] = useState(false);

  const user = session?.user;
  const participants = Array.isArray(event.participants)
    ? event.participants
    : [];
  const joinedCount = participants.length;
  const capacity = Number(event.capacity) || 100;
  const spotsLeft = Math.max(0, capacity - joinedCount);
  const isFull = joinedCount >= capacity;
  const hasJoined = Boolean(
    user?.id && participants.some((p) => p.userId === user.id)
  );
  const isOwner = Boolean(user?.id && event.createdBy === user.id);

  async function handleJoinToggle() {
    if (isPending) return;

    if (!user) {
      toast.error("Please log in to join this event.");
      router.push("/login");
      return;
    }

    setJoining(true);
    try {
      const { data: tokenData, error: tokenError } = await authClient.token();
      if (tokenError || !tokenData?.token) {
        toast.error("Your session expired. Please log in again.");
        router.push("/login");
        return;
      }

      const method = hasJoined ? "DELETE" : "POST";
      const response = await fetch(`${getApiUrl()}/api/events/${event._id}/join`, {
        method,
        headers: {
          Authorization: `Bearer ${tokenData.token}`,
        },
      });

      const data = await response.json();
      if (!response.ok) {
        toast.error(data?.message || "Could not update your registration.");
        return;
      }

      if (data?.event) {
        setEvent(data.event);
      }
      toast.success(
        hasJoined
          ? "You have left this event."
          : "You successfully joined this event!"
      );
      router.refresh();
    } catch (err) {
      toast.error(err?.message || "Could not connect to the event server.");
    } finally {
      setJoining(false);
    }
  }

  return (
    <div className="mx-auto max-w-5xl space-y-8">
      {/* Breadcrumb */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <Link
          href="/events"
          className="inline-flex items-center gap-2 text-sm font-semibold text-[#092C5C] transition hover:text-[#1688D4]"
        >
          <span aria-hidden="true">&larr;</span>
          <span>Back to Upcoming Events</span>
        </Link>

        {isOwner && (
          <Link
            href="/events/manage"
            prefetch={false}
            className="rounded-full border border-[#1688D4] bg-[#1688D4]/10 px-4 py-1.5 text-xs font-semibold text-[#092C5C] transition hover:bg-[#1688D4] hover:text-white"
          >
            Manage Your Events
          </Link>
        )}
      </div>

      {/* Main Details Card */}
      <article className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-xl shadow-slate-200/60">
        {/* Hero Image */}
        <div className="relative h-72 w-full bg-gradient-to-br from-[#092C5C] via-[#1688D4] to-[#F5A000] sm:h-96">
          {event.imageUrl ? (
            <Image
              src={event.imageUrl}
              alt={event.title}
              fill
              unoptimized
              priority
              sizes="(max-width: 1024px) 100vw, 960px"
              className="object-cover"
            />
          ) : (
            <div className="flex h-full w-full flex-col items-center justify-center p-8 text-center text-white">
              <span className="rounded-full bg-white/20 px-4 py-1 text-xs font-semibold uppercase tracking-wider">
                Ulfah Events
              </span>
              <p className="mt-3 text-2xl font-bold sm:text-3xl">
                {event.category || "Community Event"}
              </p>
            </div>
          )}

          <div className="absolute inset-0 bg-gradient-to-t from-[#092C5C]/80 via-[#092C5C]/20 to-transparent" />

          <div className="absolute bottom-6 left-6 right-6 flex flex-wrap items-end justify-between gap-4 text-white">
            <div className="space-y-2">
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-full bg-white px-3.5 py-1 text-xs font-bold text-[#092C5C]">
                  {event.category || "General"}
                </span>
                <span className="rounded-full bg-[#F5A000] px-3.5 py-1 text-xs font-bold text-[#092C5C]">
                  {formatEventDate(event.date)}
                </span>
                {hasJoined && (
                  <span className="rounded-full bg-emerald-500 px-3.5 py-1 text-xs font-bold text-white">
                    Joined &check;
                  </span>
                )}
              </div>
              <h1 className="text-2xl font-extrabold tracking-tight sm:text-4xl">
                {event.title}
              </h1>
            </div>
          </div>
        </div>

        {/* Body Content */}
        <div className="grid gap-8 p-6 sm:p-10 lg:grid-cols-12">
          {/* Description & Organizer */}
          <div className="space-y-8 lg:col-span-7">
            <div>
              <h2 className="text-lg font-bold text-[#092C5C]">
                About This Event
              </h2>
              <p className="mt-3 whitespace-pre-line text-base leading-relaxed text-slate-600">
                {event.description}
              </p>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-5">
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                Organized By
              </p>
              <p className="mt-1 text-base font-bold text-[#092C5C]">
                {event.organizerName || "Ulfah Community Organizer"}
              </p>
              {event.organizerEmail && (
                <p className="text-sm text-slate-600">{event.organizerEmail}</p>
              )}
            </div>
          </div>

          {/* Meta & Join Action */}
          <div className="lg:col-span-5">
            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-6">
              <h2 className="text-base font-bold text-[#092C5C]">
                Event Details
              </h2>

              <dl className="mt-4 space-y-4 text-sm">
                <div className="flex items-start justify-between gap-4 border-b border-slate-200/80 pb-3">
                  <dt className="font-medium text-slate-500">Date</dt>
                  <dd className="text-right font-semibold text-[#092C5C]">
                    {formatEventDate(event.date)}
                  </dd>
                </div>

                <div className="flex items-start justify-between gap-4 border-b border-slate-200/80 pb-3">
                  <dt className="font-medium text-slate-500">Time</dt>
                  <dd className="text-right font-semibold text-[#092C5C]">
                    {event.time || "To be announced"}
                  </dd>
                </div>

                <div className="flex items-start justify-between gap-4 border-b border-slate-200/80 pb-3">
                  <dt className="font-medium text-slate-500">Location</dt>
                  <dd className="text-right font-semibold text-[#092C5C]">
                    {event.location}
                  </dd>
                </div>

                <div className="flex items-start justify-between gap-4 border-b border-slate-200/80 pb-3">
                  <dt className="font-medium text-slate-500">Entry Fee</dt>
                  <dd className="text-right font-semibold text-[#092C5C]">
                    {Number(event.price) > 0 ? `$${event.price}` : "Free Entry"}
                  </dd>
                </div>

                <div className="flex items-start justify-between gap-4 pb-1">
                  <dt className="font-medium text-slate-500">Volunteers</dt>
                  <dd className="text-right font-semibold text-[#092C5C]">
                    {joinedCount} / {capacity} joined{" "}
                    <span className="block text-xs font-medium text-[#1688D4]">
                      {spotsLeft} {spotsLeft === 1 ? "spot" : "spots"} left
                    </span>
                  </dd>
                </div>
              </dl>

              <div className="mt-6 space-y-3">
                <button
                  type="button"
                  onClick={handleJoinToggle}
                  disabled={joining || (!hasJoined && isFull)}
                  className={`w-full rounded-full px-6 py-3.5 text-sm font-semibold shadow-sm transition disabled:cursor-not-allowed disabled:opacity-60 ${
                    hasJoined
                      ? "border border-rose-300 bg-white text-rose-600 hover:bg-rose-50"
                      : isFull
                        ? "bg-slate-300 text-slate-600"
                        : "bg-[#092C5C] text-white hover:bg-[#1688D4]"
                  }`}
                >
                  {joining
                    ? hasJoined
                      ? "Leaving Event..."
                      : "Joining Event..."
                    : hasJoined
                      ? "Leave Event"
                      : isFull
                        ? "Event Full"
                        : "Join Event"}
                </button>

                {hasJoined && (
                  <Link
                    href="/events/joined"
                    prefetch={false}
                    className="block w-full rounded-full border border-[#F5A000] bg-[#F5A000]/15 px-6 py-2.5 text-center text-xs font-semibold text-[#092C5C] transition hover:bg-[#F5A000]/30"
                  >
                    View My Joined Events
                  </Link>
                )}

                {!user && !isPending && (
                  <p className="text-center text-xs text-slate-500">
                    You&apos;ll be asked to log in before confirming your spot.
                  </p>
                )}
              </div>
            </div>
          </div>
        </div>
      </article>
    </div>
  );
}
