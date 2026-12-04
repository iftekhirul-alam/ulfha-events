import Image from "next/image";
import Link from "next/link";

const EXPLORE_LINKS = [
  { href: "/", label: "Home" },
  { href: "/events", label: "Upcoming Events" },
  { href: "/login", label: "Login" },
];

const ORGANIZER_LINKS = [
  { href: "/events/create", label: "Create Event" },
  { href: "/events/manage", label: "Manage Events" },
  { href: "/events/joined", label: "Joined Events" },
];

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-[#092C5C] text-slate-200">
      {/* Brand accent gradient bar */}
      <div className="h-1.5 w-full bg-gradient-to-r from-[#1688D4] via-[#F5A000] to-[#1688D4]" />

      {/* Subtle ambient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/4 h-64 w-64 rounded-full bg-[#1688D4]/20 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 right-1/4 h-64 w-64 rounded-full bg-[#F5A000]/15 blur-3xl"
      />

      <div className="relative mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand Column */}
          <div className="space-y-4">
            <Link
              href="/"
              className="inline-block rounded-2xl bg-white p-2.5 shadow-md transition-transform hover:scale-[1.02]"
            >
              <Image
                src="/logo.jpg"
                alt="Ulfah Events - Bringing People Together"
                width={150}
                height={100}
                className="h-14 w-auto object-contain"
              />
            </Link>
            <p className="max-w-xs text-sm leading-relaxed text-slate-200/85">
              <span className="font-semibold text-[#F5A000]">
                Bringing People Together
              </span>{" "}
              — discover, host, and join workshops, community gatherings, and unforgettable events.
            </p>
          </div>

          {/* Explore Links */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-[#F5A000]">
              Explore
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {EXPLORE_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-slate-200/80 transition-colors hover:text-[#F5A000]"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Organizer & Member Links */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-[#F5A000]">
              Manage &amp; Join
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {ORGANIZER_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    prefetch={false}
                    className="text-slate-200/80 transition-colors hover:text-[#1688D4]"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Community Info */}
          <div className="space-y-3">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-[#F5A000]">
              Get in Touch
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-slate-200/80">
              <li>Email: hello@ulfahevents.com</li>
              <li>Support: Sun – Thu, 9:00 AM – 6:00 PM</li>
              <li>Location: Dhaka &amp; Virtual Worldwide</li>
            </ul>
            <div className="flex items-center gap-3 pt-2">
              <a
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/15 bg-white/10 text-white transition hover:border-[#F5A000] hover:bg-[#F5A000] hover:text-[#092C5C]"
              >
                <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M12 2C6.48 2 2 6.58 2 12.23c0 4.52 2.87 8.35 6.84 9.7.5.1.68-.22.68-.49 0-.24-.01-.88-.01-1.73-2.78.62-3.37-1.37-3.37-1.37-.45-1.18-1.11-1.5-1.11-1.5-.91-.64.07-.63.07-.63 1 .07 1.53 1.06 1.53 1.06.89 1.56 2.34 1.11 2.91.85.09-.66.35-1.11.63-1.36-2.22-.26-4.56-1.14-4.56-5.06 0-1.12.39-2.03 1.03-2.75-.1-.26-.45-1.3.1-2.71 0 0 .84-.28 2.75 1.05A9.35 9.35 0 0 1 12 6.84c.85 0 1.71.12 2.51.35 1.91-1.33 2.75-1.05 2.75-1.05.55 1.41.2 2.45.1 2.71.64.72 1.03 1.63 1.03 2.75 0 3.93-2.34 4.8-4.57 5.05.36.32.68.94.68 1.9 0 1.37-.01 2.48-.01 2.82 0 .27.18.6.69.49A10.22 10.22 0 0 0 22 12.23C22 6.58 17.52 2 12 2Z" />
                </svg>
              </a>
              <a
                href="https://x.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="X"
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/15 bg-white/10 text-white transition hover:border-[#1688D4] hover:bg-[#1688D4] hover:text-white"
              >
                <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231 5.451-6.231Zm-1.161 17.52h1.833L7.084 4.126H5.117L17.083 19.77Z" />
                </svg>
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/15 bg-white/10 text-white transition hover:border-[#F5A000] hover:bg-[#F5A000] hover:text-[#092C5C]"
              >
                <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M6.94 8.5H3.56V19.5H6.94V8.5ZM5.25 3.5C4.14 3.5 3.25 4.39 3.25 5.5C3.25 6.6 4.14 7.5 5.25 7.5C6.35 7.5 7.25 6.6 7.25 5.5C7.25 4.39 6.35 3.5 5.25 3.5ZM20.44 13.02C20.44 9.88 18.76 8.22 16.16 8.22C14.37 8.22 13.48 9.2 13.02 9.93V8.5H9.65C9.7 9.48 9.65 19.5 9.65 19.5H13.02V13.36C13.02 13.02 13.05 12.69 13.15 12.45C13.42 11.78 14.03 11.09 15.07 11.09C16.41 11.09 17.06 12.11 17.06 13.6V19.5H20.44V13.02Z" />
                </svg>
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/15 pt-8 text-xs text-slate-300/80 sm:flex-row">
          <p>&copy; 2026 Ulfah Events. All rights reserved.</p>
          <p>
            <span className="text-[#F5A000]">Ulfah Events</span> &bull; Bringing People Together
          </p>
        </div>
      </div>
    </footer>
  );
}
