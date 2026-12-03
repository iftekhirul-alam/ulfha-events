import Image from "next/image";
import Link from "next/link";
import { formatEventDate } from "@/app/lib/events";

export default function EventCard({ event }) {
  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-1 hover:border-[#1688D4]/50 hover:shadow-lg">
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

        <div className="mt-4 space-y-1.5 text-xs font-medium text-slate-500">
          <div className="flex items-center gap-2">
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
          {event.time && (
            <div className="flex items-center gap-2">
              <svg
                className="h-4 w-4 shrink-0 text-[#F5A000]"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                aria-hidden="true"
              >
                <circle cx="12" cy="12" r="10" />
                <path d="M12 6v6l4 2" />
              </svg>
              <span className="truncate">{event.time}</span>
            </div>
          )}
        </div>

        <div className="mt-auto flex items-center justify-between border-t border-slate-100 pt-4">
          <span className="text-xs font-semibold text-[#092C5C]">
            {Number(event.price) > 0 ? `$${event.price}` : "Free Entry"}
          </span>
          <Link
            href={`/events/${event._id}`}
            className="rounded-full bg-[#092C5C] px-4 py-1.5 text-xs font-semibold text-white transition hover:bg-[#1688D4]"
          >
            View Event
          </Link>
        </div>
      </div>
    </article>
  );
}
