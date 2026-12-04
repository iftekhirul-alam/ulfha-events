"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { EVENT_CATEGORIES, fetchUpcomingEvents } from "@/app/lib/events";
import EventCard from "@/components/events/EventCard";
import EventsGridSkeleton from "@/components/events/EventsGridSkeleton";

const FILTER_OPTIONS = ["All", ...EVENT_CATEGORIES];

export default function UpcomingEventsBrowser({ initialEvents, initialError }) {
  const [events, setEvents] = useState(initialEvents);
  const [error, setError] = useState(initialError);
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [loading, setLoading] = useState(false);

  const debounceRef = useRef(null);
  const requestIdRef = useRef(0);

  useEffect(() => {
    return () => {
      if (debounceRef.current) {
        clearTimeout(debounceRef.current);
      }
    };
  }, []);

  async function runFilterFetch(category, search) {
    const requestId = ++requestIdRef.current;
    setLoading(true);
    const result = await fetchUpcomingEvents({ category, search });
    if (requestId !== requestIdRef.current) {
      return;
    }
    setEvents(result.events);
    setError(result.error);
    setLoading(false);
  }

  function handleCategorySelect(category) {
    if (debounceRef.current) {
      clearTimeout(debounceRef.current);
    }
    setSelectedCategory(category);
    runFilterFetch(category, searchQuery);
  }

  function handleSearchChange(event) {
    const value = event.target.value;
    setSearchQuery(value);

    if (debounceRef.current) {
      clearTimeout(debounceRef.current);
    }
    debounceRef.current = setTimeout(() => {
      runFilterFetch(selectedCategory, value);
    }, 300);
  }

  function handleResetFilters() {
    if (debounceRef.current) {
      clearTimeout(debounceRef.current);
    }
    setSelectedCategory("All");
    setSearchQuery("");
    runFilterFetch("All", "");
  }

  const hasActiveFilters =
    selectedCategory !== "All" || searchQuery.trim().length > 0;

  return (
    <div className="space-y-8">
      {/* Search & Category Filter Controls */}
      <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          {/* Search Input */}
          <div className="relative flex-1 lg:max-w-md">
            <label htmlFor="upcoming-search" className="sr-only">
              Search upcoming events
            </label>
            <svg
              className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              aria-hidden="true"
            >
              <circle cx="11" cy="11" r="8" />
              <path d="m21 21-4.3-4.3" />
            </svg>
            <input
              id="upcoming-search"
              type="search"
              value={searchQuery}
              onChange={handleSearchChange}
              placeholder="Search by event title, description, or location..."
              className="w-full rounded-full border border-slate-300 bg-slate-50 py-2.5 pl-11 pr-4 text-sm text-[#092C5C] placeholder-slate-400 outline-none transition focus:border-[#1688D4] focus:bg-white focus:ring-2 focus:ring-[#1688D4]/20"
            />
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              {loading
                ? "Updating..."
                : `${events.length} Upcoming ${events.length === 1 ? "Event" : "Events"}`}
            </span>
            {hasActiveFilters && (
              <button
                type="button"
                onClick={handleResetFilters}
                className="rounded-full border border-[#F5A000] bg-[#F5A000]/10 px-3.5 py-1.5 text-xs font-semibold text-[#092C5C] transition hover:bg-[#F5A000]/25"
              >
                Reset Filters
              </button>
            )}
          </div>
        </div>

        {/* Category Filter Pills */}
        <div className="mt-5 flex flex-wrap gap-2">
          {FILTER_OPTIONS.map((category) => {
            const isActive = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => handleCategorySelect(category)}
                className={`rounded-full px-4 py-1.5 text-xs font-semibold transition ${
                  isActive
                    ? "bg-[#092C5C] text-white shadow-sm"
                    : "border border-slate-200 bg-white text-[#092C5C] hover:border-[#1688D4] hover:text-[#1688D4]"
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>
      </div>

      {/* Results Area */}
      {loading ? (
        <EventsGridSkeleton count={6} />
      ) : error ? (
        <div className="rounded-3xl border border-dashed border-slate-300 bg-white p-10 text-center">
          <p className="text-base font-semibold text-[#092C5C]">
            Unable to load upcoming events right now.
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
            onClick={() => runFilterFetch(selectedCategory, searchQuery)}
            className="mt-4 rounded-full bg-[#092C5C] px-5 py-2 text-xs font-semibold text-white transition hover:bg-[#1688D4]"
          >
            Retry
          </button>
        </div>
      ) : events.length === 0 ? (
        <div className="rounded-3xl border border-dashed border-[#1688D4]/40 bg-white p-12 text-center shadow-sm">
          <h2 className="text-lg font-bold text-[#092C5C]">
            {hasActiveFilters
              ? "No upcoming events match your search"
              : "No upcoming events found"}
          </h2>
          <p className="mx-auto mt-2 max-w-md text-sm text-slate-600">
            {hasActiveFilters
              ? "Try choosing a different category or clearing your search keywords."
              : "Be the first to schedule a community initiative on Ulfah Events."}
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            {hasActiveFilters && (
              <button
                type="button"
                onClick={handleResetFilters}
                className="rounded-full border border-slate-300 px-6 py-2.5 text-sm font-semibold text-[#092C5C] transition hover:border-[#1688D4] hover:text-[#1688D4]"
              >
                Clear Filters
              </button>
            )}
            <Link
              href="/events/create"
              prefetch={false}
              className="rounded-full bg-[#092C5C] px-6 py-2.5 text-sm font-semibold text-white transition hover:bg-[#1688D4]"
            >
              Create Event
            </Link>
          </div>
        </div>
      ) : (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {events.map((event) => (
            <EventCard key={event._id} event={event} />
          ))}
        </div>
      )}
    </div>
  );
}
