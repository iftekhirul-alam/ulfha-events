"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { useEffect, useState, useSyncExternalStore } from "react";
import toast from "react-hot-toast";
import { authClient } from "@/app/lib/auth-client";

const EVENT_CATEGORIES = [
  "Cleanup",
  "Plantation",
  "Donation",
  "Education",
  "Healthcare",
  "Community",
  "General",
];

function getTodayInputDate() {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

const emptySubscribe = () => () => {};

export default function CreateEventForm() {
  const router = useRouter();
  const { data: session, isPending } = authClient.useSession();

  const minDate = useSyncExternalStore(
    emptySubscribe,
    getTodayInputDate,
    () => ""
  );
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("Community");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [location, setLocation] = useState("");
  const [imageUrl, setImageUrl] = useState("");
  const [price, setPrice] = useState("0");
  const [capacity, setCapacity] = useState("100");
  const [description, setDescription] = useState("");
  const [errorMsg, setErrorMsg] = useState("");
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (!isPending && !session?.user) {
      router.replace("/login");
    }
  }, [isPending, session, router]);

  async function handleSubmit(event) {
    event.preventDefault();
    setErrorMsg("");

    const trimmedTitle = title.trim();
    const trimmedLocation = location.trim();
    const trimmedDescription = description.trim();
    const trimmedImage = imageUrl.trim();

    if (!trimmedTitle || !trimmedLocation || !trimmedDescription || !date) {
      const msg = "Please fill in all required event fields.";
      setErrorMsg(msg);
      toast.error(msg);
      return;
    }

    if (minDate && date < minDate) {
      const msg = "Please choose today or a future date for the event.";
      setErrorMsg(msg);
      toast.error(msg);
      return;
    }

    const parsedPrice = Number(price);
    const parsedCapacity = Number(capacity);
    if (Number.isNaN(parsedPrice) || parsedPrice < 0) {
      const msg = "Price must be 0 or greater.";
      setErrorMsg(msg);
      toast.error(msg);
      return;
    }
    if (Number.isNaN(parsedCapacity) || parsedCapacity < 1) {
      const msg = "Capacity must be at least 1.";
      setErrorMsg(msg);
      toast.error(msg);
      return;
    }

    setSubmitting(true);
    try {
      const { data: tokenData, error: tokenError } = await authClient.token();
      if (tokenError || !tokenData?.token) {
        const msg =
          tokenError?.message || "Your session expired. Please log in again.";
        setErrorMsg(msg);
        toast.error(msg);
        return;
      }

      const apiUrl =
        process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000";
      const response = await fetch(`${apiUrl}/api/events`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${tokenData.token}`,
        },
        body: JSON.stringify({
          title: trimmedTitle,
          description: trimmedDescription,
          category,
          date: new Date(`${date}T12:00:00`).toISOString(),
          time: time.trim(),
          location: trimmedLocation,
          imageUrl: trimmedImage,
          price: parsedPrice,
          capacity: parsedCapacity,
          organizerName: session?.user?.name || "",
          organizerEmail: session?.user?.email || "",
        }),
      });

      const data = await response.json();
      if (!response.ok) {
        const msg = data?.message || "Failed to create event.";
        setErrorMsg(msg);
        toast.error(msg);
        return;
      }

      toast.success("Event created successfully!");
      router.push("/");
      router.refresh();
    } catch (err) {
      const msg = err?.message || "Could not connect to the event server.";
      setErrorMsg(msg);
      toast.error(msg);
    } finally {
      setSubmitting(false);
    }
  }

  if (isPending || !session?.user) {
    return (
      <div className="mx-auto max-w-3xl rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
        <div className="space-y-4">
          <div className="h-7 w-48 animate-pulse rounded bg-slate-200" />
          <div className="h-4 w-72 animate-pulse rounded bg-slate-100" />
          <div className="h-12 w-full animate-pulse rounded-xl bg-slate-100" />
          <div className="h-12 w-full animate-pulse rounded-xl bg-slate-100" />
          <div className="h-28 w-full animate-pulse rounded-xl bg-slate-100" />
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-3xl rounded-3xl border border-slate-200 bg-white p-6 shadow-xl shadow-slate-200/60 sm:p-10">
      <div className="mb-8 border-b border-slate-100 pb-6">
        <span className="inline-block rounded-full bg-[#1688D4]/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#1688D4]">
          Organizer Studio
        </span>
        <h1 className="mt-3 text-3xl font-bold tracking-tight text-[#092C5C]">
          Create Community Event
        </h1>
        <p className="mt-1.5 text-sm text-slate-600">
          Publish a new social development or community-service event for neighbors to discover and join.
        </p>
      </div>

      {errorMsg && (
        <div
          role="alert"
          className="mb-6 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-700"
        >
          {errorMsg}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid gap-6 sm:grid-cols-2">
          <div className="sm:col-span-2">
            <label
              htmlFor="event-title"
              className="mb-1.5 block text-sm font-semibold text-[#092C5C]"
            >
              Event Title <span className="text-red-500">*</span>
            </label>
            <input
              id="event-title"
              type="text"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g., Dhanmondi Lake Cleanup & Tree Plantation"
              className="w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm text-[#092C5C] placeholder-slate-400 outline-none transition focus:border-[#1688D4] focus:ring-2 focus:ring-[#1688D4]/20"
            />
          </div>

          <div>
            <label
              htmlFor="event-category"
              className="mb-1.5 block text-sm font-semibold text-[#092C5C]"
            >
              Event Type / Category <span className="text-red-500">*</span>
            </label>
            <select
              id="event-category"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm text-[#092C5C] outline-none transition focus:border-[#1688D4] focus:ring-2 focus:ring-[#1688D4]/20"
            >
              {EVENT_CATEGORIES.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label
              htmlFor="event-location"
              className="mb-1.5 block text-sm font-semibold text-[#092C5C]"
            >
              Location <span className="text-red-500">*</span>
            </label>
            <input
              id="event-location"
              type="text"
              required
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              placeholder="e.g., Rabindra Sarobar, Dhaka"
              className="w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm text-[#092C5C] placeholder-slate-400 outline-none transition focus:border-[#1688D4] focus:ring-2 focus:ring-[#1688D4]/20"
            />
          </div>

          <div>
            <label
              htmlFor="event-date"
              className="mb-1.5 block text-sm font-semibold text-[#092C5C]"
            >
              Event Date <span className="text-red-500">*</span>
            </label>
            <input
              id="event-date"
              type="date"
              required
              min={minDate || undefined}
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm text-[#092C5C] outline-none transition focus:border-[#1688D4] focus:ring-2 focus:ring-[#1688D4]/20"
            />
          </div>

          <div>
            <label
              htmlFor="event-time"
              className="mb-1.5 block text-sm font-semibold text-[#092C5C]"
            >
              Time
            </label>
            <input
              id="event-time"
              type="text"
              value={time}
              onChange={(e) => setTime(e.target.value)}
              placeholder="e.g., 9:00 AM - 12:30 PM"
              className="w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm text-[#092C5C] placeholder-slate-400 outline-none transition focus:border-[#1688D4] focus:ring-2 focus:ring-[#1688D4]/20"
            />
          </div>

          <div>
            <label
              htmlFor="event-price"
              className="mb-1.5 block text-sm font-semibold text-[#092C5C]"
            >
              Entry Fee ($)
            </label>
            <input
              id="event-price"
              type="number"
              min="0"
              step="1"
              value={price}
              onChange={(e) => setPrice(e.target.value)}
              className="w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm text-[#092C5C] outline-none transition focus:border-[#1688D4] focus:ring-2 focus:ring-[#1688D4]/20"
            />
          </div>

          <div>
            <label
              htmlFor="event-capacity"
              className="mb-1.5 block text-sm font-semibold text-[#092C5C]"
            >
              Volunteer / Seat Capacity
            </label>
            <input
              id="event-capacity"
              type="number"
              min="1"
              step="1"
              value={capacity}
              onChange={(e) => setCapacity(e.target.value)}
              className="w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm text-[#092C5C] outline-none transition focus:border-[#1688D4] focus:ring-2 focus:ring-[#1688D4]/20"
            />
          </div>

          <div className="sm:col-span-2">
            <label
              htmlFor="event-image"
              className="mb-1.5 block text-sm font-semibold text-[#092C5C]"
            >
              Thumbnail Image URL
            </label>
            <input
              id="event-image"
              type="url"
              value={imageUrl}
              onChange={(e) => setImageUrl(e.target.value)}
              placeholder="https://example.com/event-banner.jpg"
              className="w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm text-[#092C5C] placeholder-slate-400 outline-none transition focus:border-[#1688D4] focus:ring-2 focus:ring-[#1688D4]/20"
            />
            {imageUrl.trim() && (
              <div className="relative mt-3 h-40 w-full overflow-hidden rounded-2xl border border-slate-200 bg-slate-50">
                <Image
                  src={imageUrl.trim()}
                  alt="Event thumbnail preview"
                  fill
                  unoptimized
                  className="object-cover"
                />
              </div>
            )}
          </div>

          <div className="sm:col-span-2">
            <label
              htmlFor="event-description"
              className="mb-1.5 block text-sm font-semibold text-[#092C5C]"
            >
              Description <span className="text-red-500">*</span>
            </label>
            <textarea
              id="event-description"
              required
              rows={4}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Share the goal of this initiative, what volunteers should bring, and how the community will benefit..."
              className="w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm text-[#092C5C] placeholder-slate-400 outline-none transition focus:border-[#1688D4] focus:ring-2 focus:ring-[#1688D4]/20"
            />
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-slate-100 pt-6">
          <p className="text-xs text-slate-500">
            Publishing as{" "}
            <span className="font-semibold text-[#092C5C]">
              {session.user.name || session.user.email}
            </span>
          </p>

          <button
            type="submit"
            disabled={submitting}
            className="rounded-full bg-[#092C5C] px-8 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-[#1688D4] disabled:cursor-not-allowed disabled:opacity-60"
          >
            {submitting ? "Creating Event..." : "Create Event"}
          </button>
        </div>
      </form>
    </div>
  );
}
