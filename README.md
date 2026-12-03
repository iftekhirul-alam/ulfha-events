# Ulfah Events — Bringing People Together

**Ulfah Events** is a community-driven Social Development Events Platform where people can discover, create, join, and manage local social-service and community initiatives.

- **Live Site URL:** `https://ulfha-events.vercel.app` *(replace with your deployed client URL once hosted)*
- **Server API URL:** `https://ulfha-events-server.vercel.app` (`ulfha-events-server`, Express.js + MongoDB + JWT verification)

## Key Features

- **Social Development & Community Showcase:** Hero banner, application feature highlights, static community-service gallery, and newsletter subscription section on the home page.
- **Dynamic Recent Upcoming Events:** Automatically fetches the 6 nearest upcoming events from MongoDB using `.limit(6)` sorted by event date.
- **Browse, Search & Filter Events:** Public Upcoming Events page with live keyword search and category filters (`Cleanup`, `Plantation`, `Donation`, `Education`, `Healthcare`, `Community`, `General`), hiding past events automatically.
- **Authentication & Route Protection:** Email/password login and registration (with uppercase, lowercase, and minimum 6-character password validation), Google OAuth login, toast notifications, and Next.js Proxy session protection across private routes.
- **Full Event Lifecycle (Protected):** Authenticated users can create future-dated events, join or leave events on the Event Details page, track joined events sorted by date, and update or delete their own events on Manage Events.
- **Light / Dark Theme & Profile Management:** System-wide Light/Dark theme toggle persisted in `localStorage`, loading skeletons, and a Profile page to update your display name and profile picture.

## Tech Stack

- **Client:** Next.js 16 (App Router), React 19, Tailwind CSS v4, Better Auth (`jwtClient` + `cookieCache`), `react-hot-toast`
- **Server:** Node.js, Express 5, MongoDB & Mongoose, `jose` (JWKS JWT verification)

## Running Locally

1. Start `ulfha-events-server`:
   ```bash
   npm run dev
   ```
2. Start `ulfha-events`:
   ```bash
   npm run dev
   ```
3. Open `http://localhost:3000`.
