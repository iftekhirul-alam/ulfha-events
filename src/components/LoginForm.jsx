"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import toast from "react-hot-toast";
import { authClient } from "@/app/lib/auth-client";
import { isValidEmail } from "@/app/lib/validation";
import GoogleSignInButton from "@/components/GoogleSignInButton";

export default function LoginForm() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    setErrorMsg("");

    const trimmedEmail = email.trim();
    if (!trimmedEmail || !password) {
      const msg = "Please enter both email and password.";
      setErrorMsg(msg);
      toast.error(msg);
      return;
    }

    if (!isValidEmail(trimmedEmail)) {
      const msg = "Please enter a valid email address.";
      setErrorMsg(msg);
      toast.error(msg);
      return;
    }

    setSubmitting(true);
    try {
      const { error } = await authClient.signIn.email({
        email: trimmedEmail,
        password,
      });

      if (error) {
        const msg = error.message || "Invalid email or password.";
        setErrorMsg(msg);
        toast.error(msg);
        return;
      }

      toast.success("Welcome back! Logged in successfully.");
      router.push("/");
      router.refresh();
    } catch (err) {
      const msg = err?.message || "Something went wrong while logging in.";
      setErrorMsg(msg);
      toast.error(msg);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="mx-auto w-full max-w-md rounded-3xl border border-slate-200 bg-white p-8 shadow-xl shadow-slate-200/60">
      <div className="mb-6 text-center">
        <span className="inline-block rounded-full bg-[#1688D4]/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-[#1688D4]">
          Ulfah Events
        </span>
        <h1 className="mt-3 text-2xl font-bold text-[#092C5C]">
          Login to your account
        </h1>
        <p className="mt-1 text-sm text-slate-500">
          Sign in to create, manage, and join upcoming events.
        </p>
      </div>

      {errorMsg && (
        <div
          role="alert"
          className="mb-5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-700"
        >
          {errorMsg}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label
            htmlFor="login-email"
            className="mb-1.5 block text-sm font-semibold text-[#092C5C]"
          >
            Email
          </label>
          <input
            id="login-email"
            type="email"
            required
            autoComplete="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            className="w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm text-[#092C5C] placeholder-slate-400 outline-none transition focus:border-[#1688D4] focus:ring-2 focus:ring-[#1688D4]/20"
          />
        </div>

        <div>
          <label
            htmlFor="login-password"
            className="mb-1.5 block text-sm font-semibold text-[#092C5C]"
          >
            Password
          </label>
          <div className="relative">
            <input
              id="login-password"
              type={showPassword ? "text" : "password"}
              required
              autoComplete="current-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter your password"
              className="w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 pr-16 text-sm text-[#092C5C] placeholder-slate-400 outline-none transition focus:border-[#1688D4] focus:ring-2 focus:ring-[#1688D4]/20"
            />
            <button
              type="button"
              onClick={() => setShowPassword((prev) => !prev)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-xs font-semibold text-[#1688D4] hover:text-[#092C5C]"
            >
              {showPassword ? "Hide" : "Show"}
            </button>
          </div>
        </div>

        <button
          type="submit"
          disabled={submitting}
          className="w-full rounded-xl bg-[#092C5C] px-4 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-[#1688D4] disabled:cursor-not-allowed disabled:opacity-60"
        >
          {submitting ? "Logging in..." : "Login"}
        </button>
      </form>

      <div className="my-6 flex items-center gap-3">
        <div className="h-px flex-1 bg-slate-200" />
        <span className="text-xs font-medium uppercase tracking-wider text-slate-400">
          or
        </span>
        <div className="h-px flex-1 bg-slate-200" />
      </div>

      <GoogleSignInButton disabled={submitting} />

      <p className="mt-6 text-center text-sm text-slate-600">
        Don&apos;t have an account?{" "}
        <Link
          href="/register"
          className="font-semibold text-[#1688D4] hover:text-[#F5A000] hover:underline"
        >
          Register
        </Link>
      </p>
    </div>
  );
}
