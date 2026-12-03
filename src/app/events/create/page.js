import CreateEventForm from "@/components/events/CreateEventForm";

export const metadata = {
  title: "Create Event | Ulfah Events",
  description:
    "Host a new social development or community-service event on Ulfah Events.",
};

export default function CreateEventPage() {
  return (
    <section className="bg-gradient-to-b from-slate-50 to-white px-4 py-12 dark:from-[#061529] dark:to-[#0b2242] sm:px-6 lg:px-8">
      <CreateEventForm />
    </section>
  );
}
