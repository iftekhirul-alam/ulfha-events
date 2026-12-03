import ProfileView from "@/components/profile/ProfileView";

export const metadata = {
  title: "My Profile | Ulfah Events",
  description: "View and update your Ulfah Events display name and profile picture.",
};

export default function ProfilePage() {
  return (
    <section className="min-h-[calc(100vh-12rem)] bg-slate-50 px-4 py-12 sm:px-6 lg:px-8">
      <ProfileView />
    </section>
  );
}
