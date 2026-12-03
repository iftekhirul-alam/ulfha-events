export const EVENT_CATEGORIES = [
  "Cleanup",
  "Plantation",
  "Donation",
  "Education",
  "Healthcare",
  "Community",
  "General",
];

export function getApiUrl() {
  return (process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000").replace(
    /\/+$/,
    ""
  );
}

export function formatEventDate(dateValue) {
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

export async function fetchUpcomingEvents({ category = "All", search = "", limit } = {}) {
  const params = new URLSearchParams({ upcoming: "true" });
  if (category && category !== "All") {
    params.set("category", category);
  }
  if (search && search.trim()) {
    params.set("search", search.trim());
  }
  if (limit) {
    params.set("limit", String(limit));
  }

  try {
    const res = await fetch(`${getApiUrl()}/api/events?${params.toString()}`, {
      cache: "no-store",
    });
    if (!res.ok) {
      return { events: [], error: true };
    }
    const data = await res.json();
    return {
      events: Array.isArray(data?.events) ? data.events : [],
      error: false,
    };
  } catch {
    return { events: [], error: true };
  }
}

export async function fetchEventById(id) {
  try {
    const res = await fetch(`${getApiUrl()}/api/events/${encodeURIComponent(id)}`, {
      cache: "no-store",
    });
    if (res.status === 404 || res.status === 400) {
      return { event: null, notFound: true, error: false };
    }
    if (!res.ok) {
      return { event: null, notFound: false, error: true };
    }
    const data = await res.json();
    return {
      event: data?.event || null,
      notFound: !data?.event,
      error: false,
    };
  } catch {
    return { event: null, notFound: false, error: true };
  }
}
