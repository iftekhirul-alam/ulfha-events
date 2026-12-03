import { Suspense } from "react";
import { Geist, Geist_Mono } from "next/font/google";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ToastProvider from "@/components/ToastProvider";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "Ulfah Events | Bringing People Together",
  description:
    "Ulfah Events — Discover upcoming social-service events, host and manage your own initiatives, and connect with your community.",
};

const THEME_INIT_SCRIPT = `(function(){try{var t=localStorage.getItem('ulfah-theme');if(t==='dark'){document.documentElement.classList.add('dark');}}catch(e){}})();`;

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
      </head>
      <body className="min-h-full flex flex-col bg-white text-[#092C5C] transition-colors dark:bg-[#061529] dark:text-slate-100">
        <ToastProvider />
        <Suspense
          fallback={
            <div className="h-[68px] border-b border-slate-200 bg-white dark:border-slate-800 dark:bg-[#0b2242]" />
          }
        >
          <Navbar />
        </Suspense>
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
