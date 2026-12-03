import RegisterForm from "@/components/RegisterForm";

export const metadata = {
  title: "Register | Ulfah Events",
  description: "Create a new Ulfah Events account.",
};

export default function RegisterPage() {
  return (
    <section className="flex min-h-[calc(100vh-12rem)] items-center justify-center bg-gradient-to-b from-slate-50 to-white px-4 py-12 dark:from-[#061529] dark:to-[#0b2242]">
      <RegisterForm />
    </section>
  );
}
