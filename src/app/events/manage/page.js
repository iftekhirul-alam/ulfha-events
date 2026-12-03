import ManageEventsView from "@/components/events/ManageEventsView";

export const metadata = {
  title: "Manage Events | Ulfah Events",
  description:
    "View, update, and delete community events you have created on Ulfah Events.",
};

export default function ManageEventsPage() {
  return (
    <section className="min-h-[calc(100vh-12rem)] bg-slate-50 px-4 py-10 sm:px-6 lg:px-8">
      <ManageEventsView />
    </section>
  );
}
