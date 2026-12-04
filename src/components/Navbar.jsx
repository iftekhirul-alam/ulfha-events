"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { authClient } from "@/app/lib/auth-client";
import ThemeToggle from "@/components/ThemeToggle";

const PROTECTED_LINKS = [
  { href: "/profile", label: "My Profile" },
  { href: "/events/create", label: "Create Event" },
  { href: "/events/manage", label: "Manage Events" },
  { href: "/events/joined", label: "Joined Events" },
];

function getInitials(name, email) {
  const source = (name || email || "U").trim();
  const parts = source.split(/\s+/);
  if (parts.length >= 2) {
    return `${parts[0][0]}${parts[1][0]}`.toUpperCase();
  }
  return source.slice(0, 2).toUpperCase();
}

function UserAvatar({ user, displayName, failedImageSrc, onImageError, size = 40 }) {
  const showImage = Boolean(user?.image) && failedImageSrc !== user.image;

  if (showImage) {
    return (
      <Image
        src={user.image}
        alt={displayName}
        width={size}
        height={size}
        unoptimized
        referrerPolicy="no-referrer"
        onError={() => onImageError(user.image)}
        className="h-full w-full object-cover"
      />
    );
  }

  return <span>{getInitials(user?.name, user?.email)}</span>;
}

export default function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const { data: session, isPending } = authClient.useSession();

  const [openMenuKey, setOpenMenuKey] = useState(null);
  const [signingOut, setSigningOut] = useState(false);
  const [failedImageSrc, setFailedImageSrc] = useState(null);
  const dropdownRef = useRef(null);

  const user = session?.user;
  const displayName = user?.name || user?.email || "User";
  const dropdownKey = `dropdown:${pathname}`;
  const mobileKey = `mobile:${pathname}`;
  const dropdownOpen = openMenuKey === dropdownKey;
  const mobileMenuOpen = openMenuKey === mobileKey;

  useEffect(() => {
    function handleClickOutside(event) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setOpenMenuKey((prev) => (prev === dropdownKey ? null : prev));
      }
    }

    function handleKeyDown(event) {
      if (event.key === "Escape") {
        setOpenMenuKey(null);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [dropdownKey]);

  async function handleLogout() {
    setSigningOut(true);
    try {
      await authClient.signOut();
      setOpenMenuKey(null);
      router.push("/");
      router.refresh();
    } finally {
      setSigningOut(false);
    }
  }

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/90 bg-white/95 backdrop-blur-md">
      <div className="h-1 w-full bg-gradient-to-r from-[#092C5C] via-[#1688D4] to-[#F5A000]" />
      <nav
        aria-label="Main navigation"
        className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8"
      >
        {/* App Logo / Name */}
        <Link
          href="/"
          className="flex items-center gap-3 transition-opacity hover:opacity-90"
        >
          <Image
            src="/logo.jpg"
            alt="Ulfah Events - Bringing People Together"
            width={132}
            height={88}
            priority
            className="h-12 w-auto object-contain"
          />
          <span className="hidden text-lg font-bold tracking-tight text-[#092C5C] sm:inline">
            Ulfah <span className="text-[#F5A000]">Events</span>
          </span>
        </Link>

        {/* Desktop Links & Auth Controls */}
        <div className="hidden items-center gap-5 md:flex">
          <Link
            href="/events"
            className={`text-sm font-semibold transition-colors ${
              pathname === "/events"
                ? "text-[#1688D4]"
                : "text-[#092C5C]/80 hover:text-[#1688D4]"
            }`}
          >
            Upcoming Events
          </Link>

          <ThemeToggle />

          {isPending ? (
            <div className="h-9 w-24 animate-pulse rounded-full bg-slate-200" />
          ) : user ? (
            <div className="flex items-center gap-3">
              {/* Profile Picture + Hover Display Name + Dropdown */}
              <div className="relative" ref={dropdownRef}>
                <div className="group relative">
                  <button
                    type="button"
                    onClick={() =>
                      setOpenMenuKey((prev) => (prev === dropdownKey ? null : dropdownKey))
                    }
                    aria-expanded={dropdownOpen}
                    aria-haspopup="menu"
                    aria-label={`${displayName} account menu`}
                    title={displayName}
                    className="flex h-10 w-10 items-center justify-center overflow-hidden rounded-full border-2 border-[#F5A000] bg-gradient-to-br from-[#092C5C] to-[#1688D4] text-xs font-semibold text-white shadow-sm ring-2 ring-transparent transition hover:ring-[#F5A000]/35 focus:outline-none focus:ring-[#1688D4]/50"
                  >
                    <UserAvatar
                      user={user}
                      displayName={displayName}
                      failedImageSrc={failedImageSrc}
                      onImageError={setFailedImageSrc}
                      size={40}
                    />
                  </button>

                  {/* Hover tooltip showing user's display name */}
                  <span
                    role="tooltip"
                    className="pointer-events-none absolute left-1/2 top-full z-50 mt-2 -translate-x-1/2 whitespace-nowrap rounded-lg bg-[#092C5C] px-2.5 py-1 text-xs font-medium text-white opacity-0 shadow-lg transition-all duration-150 group-hover:opacity-100"
                  >
                    {displayName}
                  </span>
                </div>

                {/* Profile Picture Dropdown */}
                {dropdownOpen && (
                  <div
                    role="menu"
                    className="absolute right-0 mt-3 w-56 origin-top-right rounded-2xl border border-slate-200 bg-white p-2 shadow-xl"
                  >
                    <div className="border-b border-slate-100 px-3 py-2.5">
                      <p className="truncate text-sm font-semibold text-[#092C5C]">
                        {displayName}
                      </p>
                      {user.email && (
                        <p className="truncate text-xs text-slate-500">
                          {user.email}
                        </p>
                      )}
                    </div>

                    <div className="mt-1 space-y-1">
                      {PROTECTED_LINKS.map((item) => {
                        const active = pathname === item.href;
                        return (
                          <Link
                            key={item.href}
                            href={item.href}
                            prefetch={false}
                            role="menuitem"
                            onClick={() => setOpenMenuKey(null)}
                            className={`flex items-center justify-between rounded-xl px-3 py-2 text-sm font-medium transition-colors ${
                              active
                                ? "bg-[#1688D4]/10 text-[#1688D4]"
                                : "text-[#092C5C] hover:bg-slate-100"
                            }`}
                          >
                            <span>{item.label}</span>
                          </Link>
                        );
                      })}
                    </div>
                  </div>
                )}
              </div>

              <button
                type="button"
                onClick={handleLogout}
                disabled={signingOut}
                className="rounded-full border border-[#092C5C]/25 px-4 py-2 text-sm font-semibold text-[#092C5C] transition hover:border-[#F5A000] hover:bg-[#F5A000]/10 hover:text-[#092C5C] disabled:opacity-60"
              >
                {signingOut ? "Logging out..." : "Logout"}
              </button>
            </div>
          ) : (
            <Link
              href="/login"
              className="rounded-full bg-[#092C5C] px-5 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-[#1688D4]"
            >
              Login
            </Link>
          )}
        </div>

        {/* Mobile Controls */}
        <div className="flex items-center gap-2 md:hidden">
          <ThemeToggle />
          <button
            type="button"
            onClick={() =>
              setOpenMenuKey((prev) => (prev === mobileKey ? null : mobileKey))
            }
            aria-expanded={mobileMenuOpen}
            aria-label="Toggle navigation menu"
            className="inline-flex items-center justify-center rounded-lg p-2 text-[#092C5C] hover:bg-slate-100"
          >
            <svg
              className="h-6 w-6"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              {mobileMenuOpen ? (
                <path d="M18 6 6 18M6 6l12 12" />
              ) : (
                <path d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>
      </nav>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="border-t border-slate-200 bg-white px-4 py-4 md:hidden">
          <div className="flex flex-col space-y-2">
            <Link
              href="/events"
              onClick={() => setOpenMenuKey(null)}
              className={`rounded-xl px-3 py-2 text-sm font-semibold ${
                pathname === "/events"
                  ? "bg-[#1688D4]/10 text-[#1688D4]"
                  : "text-[#092C5C] hover:bg-slate-100"
              }`}
            >
              Upcoming Events
            </Link>

            {isPending ? (
              <div className="h-9 w-full animate-pulse rounded-xl bg-slate-200" />
            ) : user ? (
              <>
                <div className="my-1 flex items-center gap-3 rounded-xl bg-slate-50 px-3 py-2.5">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center overflow-hidden rounded-full border border-[#F5A000] bg-gradient-to-br from-[#092C5C] to-[#1688D4] text-xs font-semibold text-white">
                    <UserAvatar
                      user={user}
                      displayName={displayName}
                      failedImageSrc={failedImageSrc}
                      onImageError={setFailedImageSrc}
                      size={36}
                    />
                  </div>
                  <div className="min-w-0">
                    <p className="truncate text-sm font-semibold text-[#092C5C]">
                      {displayName}
                    </p>
                    {user.email && (
                      <p className="truncate text-xs text-slate-500">
                        {user.email}
                      </p>
                    )}
                  </div>
                </div>

                {PROTECTED_LINKS.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    prefetch={false}
                    onClick={() => setOpenMenuKey(null)}
                    className={`rounded-xl px-3 py-2 text-sm font-medium ${
                      pathname === item.href
                        ? "bg-[#1688D4]/10 text-[#1688D4]"
                        : "text-[#092C5C] hover:bg-slate-100"
                    }`}
                  >
                    {item.label}
                  </Link>
                ))}

                <button
                  type="button"
                  onClick={handleLogout}
                  disabled={signingOut}
                  className="mt-2 rounded-xl border border-[#F5A000]/60 bg-[#F5A000]/10 px-3 py-2 text-left text-sm font-semibold text-[#092C5C] transition hover:bg-[#F5A000]/20 disabled:opacity-60"
                >
                  {signingOut ? "Logging out..." : "Logout"}
                </button>
              </>
            ) : (
              <Link
                href="/login"
                onClick={() => setOpenMenuKey(null)}
                className="mt-2 rounded-xl bg-[#092C5C] px-4 py-2.5 text-center text-sm font-semibold text-white hover:bg-[#1688D4]"
              >
                Login
              </Link>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
