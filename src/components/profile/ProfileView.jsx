"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { authClient } from "@/app/lib/auth-client";
import { isValidHttpUrl } from "@/app/lib/validation";

function getInitials(name, email) {
  const source = (name || email || "U").trim();
  const parts = source.split(/\s+/);
  if (parts.length >= 2) {
    return `${parts[0][0]}${parts[1][0]}`.toUpperCase();
  }
  return source.slice(0, 2).toUpperCase();
}

export default function ProfileView() {
  const router = useRouter();
  const { data: session, isPending, refetch } = authClient.useSession();
  const user = session?.user;

  const [nameInput, setNameInput] = useState(null);
  const [imageInput, setImageInput] = useState(null);
  const [failedPreviewSrc, setFailedPreviewSrc] = useState(null);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (!isPending && !user) {
      router.replace("/login");
    }
  }, [isPending, user, router]);

  if (isPending || !user) {
    return (
      <div className="mx-auto max-w-2xl rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
        <div className="space-y-4">
          <div className="h-20 w-20 animate-pulse rounded-full bg-slate-200" />
          <div className="h-6 w-48 animate-pulse rounded bg-slate-200" />
          <div className="h-12 w-full animate-pulse rounded-xl bg-slate-100" />
          <div className="h-12 w-full animate-pulse rounded-xl bg-slate-100" />
        </div>
      </div>
    );
  }

  const name = nameInput ?? user.name ?? "";
  const image = imageInput ?? user.image ?? "";
  const trimmedImage = image.trim();
  const showPreviewImage =
    Boolean(trimmedImage) &&
    isValidHttpUrl(trimmedImage) &&
    failedPreviewSrc !== trimmedImage;

  async function handleSubmit(event) {
    event.preventDefault();

    const trimmedName = name.trim();
    if (!trimmedName) {
      toast.error("Display name cannot be empty.");
      return;
    }

    if (!isValidHttpUrl(trimmedImage)) {
      toast.error(
        "Please enter a valid profile picture URL starting with http:// or https://."
      );
      return;
    }

    setSaving(true);
    try {
      const { error } = await authClient.updateUser({
        name: trimmedName,
        image: trimmedImage || undefined,
      });

      if (error) {
        toast.error(error.message || "Failed to update profile.");
        return;
      }

      await refetch({ query: { disableCookieCache: true } });
      toast.success("Profile updated successfully!");
      router.refresh();
    } catch (err) {
      toast.error(err?.message || "Something went wrong updating your profile.");
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="mx-auto max-w-2xl rounded-3xl border border-slate-200 bg-white p-6 shadow-xl shadow-slate-200/60 sm:p-10">
      <div className="mb-8 flex flex-col items-center gap-5 border-b border-slate-100 pb-6 sm:flex-row">
        <div className="flex h-20 w-20 shrink-0 items-center justify-center overflow-hidden rounded-full border-4 border-[#F5A000] bg-gradient-to-br from-[#092C5C] to-[#1688D4] text-xl font-bold text-white shadow-md">
          {showPreviewImage ? (
            <Image
              src={trimmedImage}
              alt={name || user.email || "User profile"}
              width={80}
              height={80}
              unoptimized
              referrerPolicy="no-referrer"
              onError={() => setFailedPreviewSrc(trimmedImage)}
              className="h-full w-full object-cover"
            />
          ) : (
            <span>{getInitials(name, user.email)}</span>
          )}
        </div>

        <div className="text-center sm:text-left">
          <span className="inline-block rounded-full bg-[#1688D4]/10 px-3 py-0.5 text-xs font-semibold uppercase tracking-wider text-[#1688D4]">
            Account Profile
          </span>
          <h1 className="mt-2 text-2xl font-bold text-[#092C5C]">
            {user.name || "Community Member"}
          </h1>
          <p className="text-sm text-slate-500">{user.email}</p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-5">
        <div>
          <label
            htmlFor="profile-name"
            className="mb-1.5 block text-sm font-semibold text-[#092C5C]"
          >
            Display Name <span className="text-red-500">*</span>
          </label>
          <input
            id="profile-name"
            type="text"
            required
            value={name}
            onChange={(e) => setNameInput(e.target.value)}
            placeholder="Your display name"
            className="w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm text-[#092C5C] outline-none transition focus:border-[#1688D4] focus:ring-2 focus:ring-[#1688D4]/20"
          />
        </div>

        <div>
          <label
            htmlFor="profile-email"
            className="mb-1.5 block text-sm font-semibold text-[#092C5C]"
          >
            Email Address
          </label>
          <input
            id="profile-email"
            type="email"
            disabled
            value={user.email || ""}
            className="w-full cursor-not-allowed rounded-xl border border-slate-200 bg-slate-100 px-4 py-2.5 text-sm text-slate-500"
          />
        </div>

        <div>
          <label
            htmlFor="profile-image"
            className="mb-1.5 block text-sm font-semibold text-[#092C5C]"
          >
            Profile Picture URL
          </label>
          <input
            id="profile-image"
            type="url"
            value={image}
            onChange={(e) => setImageInput(e.target.value)}
            placeholder="https://example.com/avatar.jpg"
            className="w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm text-[#092C5C] outline-none transition focus:border-[#1688D4] focus:ring-2 focus:ring-[#1688D4]/20"
          />
        </div>

        <div className="flex justify-end border-t border-slate-100 pt-5">
          <button
            type="submit"
            disabled={saving}
            className="rounded-full bg-[#092C5C] px-8 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-[#1688D4] disabled:cursor-not-allowed disabled:opacity-60"
          >
            {saving ? "Saving..." : "Update Profile"}
          </button>
        </div>
      </form>
    </div>
  );
}
