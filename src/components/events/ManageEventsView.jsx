"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { authClient } from "@/app/lib/auth-client";
import {
  EVENT_CATEGORIES,
  formatEventDate,
  getApiUrl,
} from "@/app/lib/events";
import { getTomorrowInputDate, isValidHttpUrl } from "@/app/lib/validation";

function toInputDate(dateValue) {
  const parsed = new Date(dateValue);
  if (Number.isNaN(parsed.getTime())) return "";
  const year = parsed.getUTCFullYear();
  const month = String(parsed.getUTCMonth() + 1).padStart(2, "0");
  const day = String(parsed.getUTCDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

export default function ManageEventsView() {
  const router = useRouter();
  const { data: session, isPending } = authClient.useSession();
  const user = session?.user;

  const [events, setEvents] = useState([]);
  const [loadedUserId, setLoadedUserId] = useState(null);
  const [fetchError, setFetchError] = useState(false);

  const [editingEvent, setEditingEvent] = useState(null);
  const [editForm, setEditForm] = useState({
    title: "",
    category: "Community",
    date: "",
    time: "",
    location: "",
    imageUrl: "",
    price: "0",
    capacity: "100",
    description: "",
  });
  const [savingEdit, setSavingEdit] = useState(false);

  const [deletingEvent, setDeletingEvent] = useState(null);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    if (!isPending && !user) {
      router.replace("/login");
    }
  }, [isPending, user, router]);

  useEffect(() => {
    if (isPending || !user?.id) return;

    let active = true;
    fetch(
      `${getApiUrl()}/api/events?createdBy=${encodeURIComponent(user.id)}`,
      { cache: "no-store" }
    )
      .then((res) =>
        res.ok ? res.json() : Promise.reject(new Error("Failed to load events"))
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

  async function refreshMyEvents() {
    if (!user?.id) return;
    setLoadedUserId(null);
    try {
      const res = await fetch(
        `${getApiUrl()}/api/events?createdBy=${encodeURIComponent(user.id)}`,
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

  function openEditModal(eventItem) {
    setEditingEvent(eventItem);
    setEditForm({
      title: eventItem.title || "",
      category: eventItem.category || "Community",
      date: toInputDate(eventItem.date),
      time: eventItem.time || "",
      location: eventItem.location || "",
      imageUrl: eventItem.imageUrl || "",
      price: String(eventItem.price ?? 0),
      capacity: String(eventItem.capacity ?? 100),
      description: eventItem.description || "",
    });
  }

  async function handleSaveEdit(e) {
    e.preventDefault();
    if (!editingEvent) return;

    const trimmedTitle = editForm.title.trim();
    const trimmedLocation = editForm.location.trim();
    const trimmedDescription = editForm.description.trim();

    if (
      !trimmedTitle ||
      !trimmedLocation ||
      !trimmedDescription ||
      !editForm.date
    ) {
      toast.error("Please fill in all required fields.");
      return;
    }

    if (editForm.date < getTomorrowInputDate()) {
      toast.error("Event date must be in the future.");
      return;
    }

    if (!isValidHttpUrl(editForm.imageUrl)) {
      toast.error(
        "Please enter a valid thumbnail URL starting with http:// or https://."
      );
      return;
    }

    const parsedPrice = Number(editForm.price);
    const parsedCapacity = Number(editForm.capacity);
    if (Number.isNaN(parsedPrice) || parsedPrice < 0) {
      toast.error("Price must be 0 or greater.");
      return;
    }
    if (Number.isNaN(parsedCapacity) || parsedCapacity < 1) {
      toast.error("Capacity must be at least 1.");
      return;
    }

    setSavingEdit(true);
    try {
      const { data: tokenData, error: tokenError } = await authClient.token();
      if (tokenError || !tokenData?.token) {
        toast.error("Your session expired. Please log in again.");
        router.push("/login");
        return;
      }

      const response = await fetch(
        `${getApiUrl()}/api/events/${editingEvent._id}`,
        {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${tokenData.token}`,
          },
          body: JSON.stringify({
            title: trimmedTitle,
            category: editForm.category,
            date: new Date(`${editForm.date}T12:00:00`).toISOString(),
            time: editForm.time.trim(),
            location: trimmedLocation,
            imageUrl: editForm.imageUrl.trim(),
            price: parsedPrice,
            capacity: parsedCapacity,
            description: trimmedDescription,
          }),
        }
      );

      const data = await response.json();
      if (!response.ok) {
        toast.error(data?.message || "Failed to update event.");
        return;
      }

      if (data?.event) {
        setEvents((prev) =>
          prev.map((item) =>
            item._id === data.event._id ? data.event : item
          )
        );
      }
      setEditingEvent(null);
      toast.success("Event updated successfully!");
      router.refresh();
    } catch (err) {
      toast.error(err?.message || "Could not connect to the event server.");
    } finally {
      setSavingEdit(false);
    }
  }

  async function handleConfirmDelete() {
    if (!deletingEvent) return;

    setDeleting(true);
    try {
      const { data: tokenData, error: tokenError } = await authClient.token();
      if (tokenError || !tokenData?.token) {
        toast.error("Your session expired. Please log in again.");
        router.push("/login");
        return;
      }

      const response = await fetch(
        `${getApiUrl()}/api/events/${deletingEvent._id}`,
        {
          method: "DELETE",
          headers: {
            Authorization: `Bearer ${tokenData.token}`,
          },
        }
      );

      const data = await response.json();
      if (!response.ok) {
        toast.error(data?.message || "Failed to delete event.");
        return;
      }

      setEvents((prev) =>
        prev.filter((item) => item._id !== deletingEvent._id)
      );
      setDeletingEvent(null);
      toast.success("Event deleted successfully!");
      router.refresh();
    } catch (err) {
      toast.error(err?.message || "Could not connect to the event server.");
    } finally {
      setDeleting(false);
    }
  }

  const loadingEvents =
    isPending || !user || (Boolean(user?.id) && loadedUserId !== user.id);

  const totalVolunteers = events.reduce(
    (sum, item) =>
      sum + (Array.isArray(item.participants) ? item.participants.length : 0),
    0
  );

  return (
    <div className="mx-auto max-w-7xl space-y-8">
      {/* Header & Summary */}
      <div className="flex flex-col justify-between gap-6 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:flex-row sm:items-center sm:p-8">
        <div>
          <span className="inline-block rounded-full bg-[#1688D4]/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#1688D4]">
            Organizer Dashboard
          </span>
          <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-[#092C5C]">
            Manage Your Events
          </h1>
          <p className="mt-1.5 text-sm text-slate-600">
            Update details, monitor volunteer sign-ups, or remove events you have created.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-4">
          {!loadingEvents && !fetchError && (
            <div className="flex items-center gap-4 rounded-2xl bg-slate-50 px-4 py-2.5 text-center">
              <div>
                <p className="text-lg font-extrabold text-[#092C5C]">
                  {events.length}
                </p>
                <p className="text-[11px] font-medium text-slate-500">
                  Created
                </p>
              </div>
              <div className="h-8 w-px bg-slate-200" />
              <div>
                <p className="text-lg font-extrabold text-[#1688D4]">
                  {totalVolunteers}
                </p>
                <p className="text-[11px] font-medium text-slate-500">
                  Joined
                </p>
              </div>
            </div>
          )}

          <Link
            href="/events/create"
            prefetch={false}
            className="rounded-full bg-[#092C5C] px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-[#1688D4]"
          >
            + Create Event
          </Link>
        </div>
      </div>

      {/* Event List */}
      {loadingEvents ? (
        <div className="space-y-4">
          {Array.from({ length: 3 }).map((_, index) => (
            <div
              key={index}
              className="h-32 w-full animate-pulse rounded-2xl border border-slate-200 bg-white"
            />
          ))}
        </div>
      ) : fetchError ? (
        <div className="rounded-3xl border border-dashed border-slate-300 bg-white p-10 text-center">
          <p className="text-base font-semibold text-[#092C5C]">
            Unable to load your events right now.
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
            onClick={refreshMyEvents}
            className="mt-4 rounded-full bg-[#092C5C] px-5 py-2 text-xs font-semibold text-white transition hover:bg-[#1688D4]"
          >
            Retry
          </button>
        </div>
      ) : events.length === 0 ? (
        <div className="rounded-3xl border border-dashed border-[#1688D4]/40 bg-white p-12 text-center shadow-sm">
          <h2 className="text-lg font-bold text-[#092C5C]">
            You haven&apos;t created any events yet
          </h2>
          <p className="mx-auto mt-2 max-w-md text-sm text-slate-600">
            Launch your first social development or community-service event to start welcoming volunteers.
          </p>
          <Link
            href="/events/create"
            prefetch={false}
            className="mt-6 inline-block rounded-full bg-[#092C5C] px-7 py-3 text-sm font-semibold text-white transition hover:bg-[#1688D4]"
          >
            Create Your First Event
          </Link>
        </div>
      ) : (
        <div className="space-y-4">
          {events.map((eventItem) => {
            const joinedCount = Array.isArray(eventItem.participants)
              ? eventItem.participants.length
              : 0;
            const capacity = Number(eventItem.capacity) || 100;

            return (
              <article
                key={eventItem._id}
                className="flex flex-col justify-between gap-5 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:border-[#1688D4]/50 md:flex-row md:items-center"
              >
                <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
                  <div className="relative h-24 w-full shrink-0 overflow-hidden rounded-xl bg-gradient-to-br from-[#092C5C] via-[#1688D4] to-[#F5A000] sm:w-36">
                    {eventItem.imageUrl ? (
                      <Image
                        src={eventItem.imageUrl}
                        alt={eventItem.title}
                        fill
                        unoptimized
                        sizes="144px"
                        className="object-cover"
                      />
                    ) : (
                      <div className="flex h-full w-full items-center justify-center p-2 text-center text-xs font-bold text-white">
                        {eventItem.category || "Event"}
                      </div>
                    )}
                  </div>

                  <div className="space-y-1.5">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="rounded-full bg-[#1688D4]/10 px-2.5 py-0.5 text-xs font-semibold text-[#1688D4]">
                        {eventItem.category || "General"}
                      </span>
                      <span className="rounded-full bg-[#F5A000]/20 px-2.5 py-0.5 text-xs font-bold text-[#092C5C]">
                        {formatEventDate(eventItem.date)}
                      </span>
                      <span className="text-xs font-medium text-slate-500">
                        {joinedCount} / {capacity} joined
                      </span>
                    </div>

                    <h2 className="text-lg font-bold text-[#092C5C]">
                      {eventItem.title}
                    </h2>

                    <p className="text-sm text-slate-600">
                      {eventItem.location}
                      {eventItem.time ? ` • ${eventItem.time}` : ""}
                      {" • "}
                      {Number(eventItem.price) > 0
                        ? `$${eventItem.price}`
                        : "Free Entry"}
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2.5 md:shrink-0">
                  <Link
                    href={`/events/${eventItem._id}`}
                    className="rounded-full border border-slate-300 px-4 py-2 text-xs font-semibold text-[#092C5C] transition hover:border-[#1688D4] hover:text-[#1688D4]"
                  >
                    View
                  </Link>
                  <button
                    type="button"
                    onClick={() => openEditModal(eventItem)}
                    className="rounded-full bg-[#1688D4] px-4 py-2 text-xs font-semibold text-white transition hover:bg-[#092C5C]"
                  >
                    Update
                  </button>
                  <button
                    type="button"
                    onClick={() => setDeletingEvent(eventItem)}
                    className="rounded-full border border-rose-200 bg-rose-50 px-4 py-2 text-xs font-semibold text-rose-600 transition hover:bg-rose-600 hover:text-white"
                  >
                    Delete
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      )}

      {/* Edit Event Modal */}
      {editingEvent && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="edit-event-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-sm"
        >
          <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-slate-200 bg-white p-6 shadow-2xl sm:p-8">
            <div className="mb-6 flex items-center justify-between border-b border-slate-100 pb-4">
              <div>
                <h2
                  id="edit-event-title"
                  className="text-xl font-bold text-[#092C5C]"
                >
                  Update Event
                </h2>
                <p className="text-xs text-slate-500">
                  Modify your event details and save changes.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setEditingEvent(null)}
                aria-label="Close update modal"
                className="rounded-lg p-2 text-slate-500 hover:bg-slate-100"
              >
                &times;
              </button>
            </div>

            <form onSubmit={handleSaveEdit} className="space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="sm:col-span-2">
                  <label
                    htmlFor="edit-title"
                    className="mb-1 block text-xs font-semibold text-[#092C5C]"
                  >
                    Event Title *
                  </label>
                  <input
                    id="edit-title"
                    type="text"
                    required
                    value={editForm.title}
                    onChange={(e) =>
                      setEditForm((prev) => ({ ...prev, title: e.target.value }))
                    }
                    className="w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm text-[#092C5C] outline-none focus:border-[#1688D4]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="edit-category"
                    className="mb-1 block text-xs font-semibold text-[#092C5C]"
                  >
                    Category *
                  </label>
                  <select
                    id="edit-category"
                    value={editForm.category}
                    onChange={(e) =>
                      setEditForm((prev) => ({
                        ...prev,
                        category: e.target.value,
                      }))
                    }
                    className="w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm text-[#092C5C] outline-none focus:border-[#1688D4]"
                  >
                    {EVENT_CATEGORIES.map((cat) => (
                      <option key={cat} value={cat}>
                        {cat}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="edit-location"
                    className="mb-1 block text-xs font-semibold text-[#092C5C]"
                  >
                    Location *
                  </label>
                  <input
                    id="edit-location"
                    type="text"
                    required
                    value={editForm.location}
                    onChange={(e) =>
                      setEditForm((prev) => ({
                        ...prev,
                        location: e.target.value,
                      }))
                    }
                    className="w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm text-[#092C5C] outline-none focus:border-[#1688D4]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="edit-date"
                    className="mb-1 block text-xs font-semibold text-[#092C5C]"
                  >
                    Date *
                  </label>
                  <input
                    id="edit-date"
                    type="date"
                    required
                    value={editForm.date}
                    onChange={(e) =>
                      setEditForm((prev) => ({ ...prev, date: e.target.value }))
                    }
                    className="w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm text-[#092C5C] outline-none focus:border-[#1688D4]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="edit-time"
                    className="mb-1 block text-xs font-semibold text-[#092C5C]"
                  >
                    Time
                  </label>
                  <input
                    id="edit-time"
                    type="text"
                    value={editForm.time}
                    onChange={(e) =>
                      setEditForm((prev) => ({ ...prev, time: e.target.value }))
                    }
                    className="w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm text-[#092C5C] outline-none focus:border-[#1688D4]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="edit-price"
                    className="mb-1 block text-xs font-semibold text-[#092C5C]"
                  >
                    Entry Fee ($)
                  </label>
                  <input
                    id="edit-price"
                    type="number"
                    min="0"
                    value={editForm.price}
                    onChange={(e) =>
                      setEditForm((prev) => ({ ...prev, price: e.target.value }))
                    }
                    className="w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm text-[#092C5C] outline-none focus:border-[#1688D4]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="edit-capacity"
                    className="mb-1 block text-xs font-semibold text-[#092C5C]"
                  >
                    Capacity
                  </label>
                  <input
                    id="edit-capacity"
                    type="number"
                    min="1"
                    value={editForm.capacity}
                    onChange={(e) =>
                      setEditForm((prev) => ({
                        ...prev,
                        capacity: e.target.value,
                      }))
                    }
                    className="w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm text-[#092C5C] outline-none focus:border-[#1688D4]"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label
                    htmlFor="edit-image"
                    className="mb-1 block text-xs font-semibold text-[#092C5C]"
                  >
                    Thumbnail Image URL
                  </label>
                  <input
                    id="edit-image"
                    type="url"
                    value={editForm.imageUrl}
                    onChange={(e) =>
                      setEditForm((prev) => ({
                        ...prev,
                        imageUrl: e.target.value,
                      }))
                    }
                    className="w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm text-[#092C5C] outline-none focus:border-[#1688D4]"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label
                    htmlFor="edit-description"
                    className="mb-1 block text-xs font-semibold text-[#092C5C]"
                  >
                    Description *
                  </label>
                  <textarea
                    id="edit-description"
                    required
                    rows={4}
                    value={editForm.description}
                    onChange={(e) =>
                      setEditForm((prev) => ({
                        ...prev,
                        description: e.target.value,
                      }))
                    }
                    className="w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm text-[#092C5C] outline-none focus:border-[#1688D4]"
                  />
                </div>
              </div>

              <div className="flex justify-end gap-3 border-t border-slate-100 pt-4">
                <button
                  type="button"
                  onClick={() => setEditingEvent(null)}
                  disabled={savingEdit}
                  className="rounded-full border border-slate-300 px-5 py-2 text-xs font-semibold text-[#092C5C] hover:bg-slate-50"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={savingEdit}
                  className="rounded-full bg-[#092C5C] px-6 py-2 text-xs font-semibold text-white transition hover:bg-[#1688D4] disabled:opacity-60"
                >
                  {savingEdit ? "Saving..." : "Save Changes"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {deletingEvent && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="delete-event-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-sm"
        >
          <div className="w-full max-w-md rounded-3xl border border-slate-200 bg-white p-6 shadow-2xl">
            <h2
              id="delete-event-title"
              className="text-lg font-bold text-[#092C5C]"
            >
              Delete Event?
            </h2>
            <p className="mt-2 text-sm text-slate-600">
              Are you sure you want to permanently delete{" "}
              <span className="font-semibold text-[#092C5C]">
                {deletingEvent.title}
              </span>
              ? This action cannot be undone.
            </p>
            <div className="mt-6 flex justify-end gap-3">
              <button
                type="button"
                onClick={() => setDeletingEvent(null)}
                disabled={deleting}
                className="rounded-full border border-slate-300 px-5 py-2 text-xs font-semibold text-[#092C5C] hover:bg-slate-50"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleConfirmDelete}
                disabled={deleting}
                className="rounded-full bg-rose-600 px-5 py-2 text-xs font-semibold text-white transition hover:bg-rose-700 disabled:opacity-60"
              >
                {deleting ? "Deleting..." : "Confirm Delete"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
