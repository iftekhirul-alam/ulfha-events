import Link from "next/link";
import { Suspense } from "react";
import HeroBanner from "@/components/home/HeroBanner";
import FeaturesSection from "@/components/home/FeaturesSection";
import RecentUpcomingEvents from "@/components/home/RecentUpcomingEvents";
import EventsGridSkeleton from "@/components/events/EventsGridSkeleton";
import GallerySection from "@/components/home/GallerySection";
import NewsletterSection from "@/components/home/NewsletterSection";

export default function Home() {
  return (
    <div>
      {/* 1. Banner Section */}
      <HeroBanner />

      {/* 2. Feature Section */}
      <FeaturesSection />

      {/* 3. Recent Upcoming Events Section (Dynamic - 6 events via MongoDB .limit()) */}
      <section className="bg-slate-50 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="inline-block rounded-full bg-[#1688D4]/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#1688D4]">
                Happening Soon
              </span>
              <h2 className="mt-3 text-3xl font-bold tracking-tight text-[#092C5C] sm:text-4xl">
                Recent Upcoming Events
              </h2>
              <p className="mt-2 text-base text-slate-600">
                Join the next community initiatives scheduled by our organizers.
              </p>
            </div>
            <Link
              href="/events"
              className="inline-flex items-center gap-2 self-start rounded-full border border-[#092C5C]/20 bg-white px-5 py-2.5 text-sm font-semibold text-[#092C5C] transition hover:border-[#1688D4] hover:text-[#1688D4] sm:self-auto"
            >
              <span>See All Events</span>
              <span aria-hidden="true">&rarr;</span>
            </Link>
          </div>

          <Suspense fallback={<EventsGridSkeleton />}>
            <RecentUpcomingEvents />
          </Suspense>
        </div>
      </section>

      {/* 4. Gallery Section (Static) */}
      <GallerySection />

      {/* 5. Newsletter Section */}
      <NewsletterSection />
    </div>
  );
}
