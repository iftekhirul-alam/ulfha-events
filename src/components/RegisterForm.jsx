"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import toast from "react-hot-toast";
import { authClient } from "@/app/lib/auth-client";
import {
  isValidEmail,
  isValidHttpUrl,
  validatePassword,
} from "@/app/lib/validation";
import GoogleSignInButton from "@/components/GoogleSignInButton";

export default function RegisterForm() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [photoURL, setPhotoURL] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const passwordState = validatePassword(password);

  async function handleSubmit(event) {
    event.preventDefault();
    setErrorMsg("");

    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedPhoto = photoURL.trim();

    if (!trimmedName || !trimmedEmail) {
      const msg = "Please enter your name and email address.";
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

    if (!isValidHttpUrl(trimmedPhoto)) {
      const msg = "Please enter a valid Photo URL starting with http:// or https://.";
      setErrorMsg(msg);
      toast.error(msg);
      return;
    }

    if (!passwordState.valid) {
      setErrorMsg(passwordState.error);
      toast.error(passwordState.error);
      return;
    }

    setSubmitting(true);
    try {
      const { error } = await authClient.signUp.email({
        name: trimmedName,
        email: trimmedEmail,
        password,
        image: trimmedPhoto || undefined,
      });

      if (error) {
        const msg = error.message || "Registration failed. Please try again.";
        setErrorMsg(msg);
        toast.error(msg);
        return;
      }

      toast.success("Account created successfully!");
      router.push("/");
      router.refresh();
    } catch (err) {
      const msg = err?.message || "Something went wrong during registration.";
      setErrorMsg(msg);
      toast.error(msg);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="mx-auto w-full max-w-md rounded-3xl border border-slate-200 bg-white p-8 shadow-xl shadow-slate-200/60">
      <div className="mb-6 text-center">
        <span className="inline-block rounded-full bg-[#F5A000]/15 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-[#092C5C]">
          Join Ulfah Events
        </span>
        <h1 className="mt-3 text-2xl font-bold text-[#092C5C]">
          Create an account
        </h1>
        <p className="mt-1 text-sm text-slate-500">
          Start organizing and joining community events today.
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
            htmlFor="register-name"
            className="mb-1.5 block text-sm font-semibold text-[#092C5C]"
          >
            Name
          </label>
          <input
            id="register-name"
            type="text"
            required
            autoComplete="name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your full name"
            className="w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm text-[#092C5C] placeholder-slate-400 outline-none transition focus:border-[#1688D4] focus:ring-2 focus:ring-[#1688D4]/20"
          />
        </div>

        <div>
          <label
            htmlFor="register-email"
            className="mb-1.5 block text-sm font-semibold text-[#092C5C]"
          >
            Email
          </label>
          <input
            id="register-email"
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
            htmlFor="register-photo"
            className="mb-1.5 block text-sm font-semibold text-[#092C5C]"
          >
            Photo URL
          </label>
          <input
            id="register-photo"
            type="url"
            value={photoURL}
            onChange={(e) => setPhotoURL(e.target.value)}
            placeholder="https://example.com/photo.jpg"
            className="w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm text-[#092C5C] placeholder-slate-400 outline-none transition focus:border-[#1688D4] focus:ring-2 focus:ring-[#1688D4]/20"
          />
        </div>

        <div>
          <label
            htmlFor="register-password"
            className="mb-1.5 block text-sm font-semibold text-[#092C5C]"
          >
            Password
          </label>
          <div className="relative">
            <input
              id="register-password"
              type={showPassword ? "text" : "password"}
              required
              autoComplete="new-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Create a strong password"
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

          <ul className="mt-2.5 space-y-1 text-xs">
            <li
              className={
                passwordState.checks.hasUppercase
                  ? "font-medium text-emerald-600"
                  : "text-slate-500"
              }
            >
              {passwordState.checks.hasUppercase ? "✓" : "•"} At least 1 uppercase letter
            </li>
            <li
              className={
                passwordState.checks.hasLowercase
                  ? "font-medium text-emerald-600"
                  : "text-slate-500"
              }
            >
              {passwordState.checks.hasLowercase ? "✓" : "•"} At least 1 lowercase letter
            </li>
            <li
              className={
                passwordState.checks.minLength
                  ? "font-medium text-emerald-600"
                  : "text-slate-500"
              }
            >
              {passwordState.checks.minLength ? "✓" : "•"} At least 6 characters
            </li>
          </ul>
        </div>

        <button
          type="submit"
          disabled={submitting}
          className="w-full rounded-xl bg-[#092C5C] px-4 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-[#1688D4] disabled:cursor-not-allowed disabled:opacity-60"
        >
          {submitting ? "Creating account..." : "Register"}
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
        Already have an account?{" "}
        <Link
          href="/login"
          className="font-semibold text-[#1688D4] hover:text-[#F5A000] hover:underline"
        >
          Login
        </Link>
      </p>
    </div>
  );
}
