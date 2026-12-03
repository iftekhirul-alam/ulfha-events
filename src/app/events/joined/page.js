import JoinedEventsView from "@/components/events/JoinedEventsView";

export const metadata = {
  title: "Joined Events | Ulfah Events",
  description:
    "View and manage the community-service events you have joined on Ulfah Events.",
};

export default function JoinedEventsPage() {
  return (
    <section className="min-h-[calc(100vh-12rem)] bg-slate-50 px-4 py-10 sm:px-6 lg:px-8">
      <JoinedEventsView />
    </section>
  );
}
