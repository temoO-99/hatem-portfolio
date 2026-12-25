import type { Metadata } from "next";
import "@fontsource/plus-jakarta-sans/400.css";
import "@fontsource/plus-jakarta-sans/400-italic.css";
import "@fontsource/plus-jakarta-sans/700.css";
import "@fontsource/jetbrains-mono/400.css";
import "@fontsource/jetbrains-mono/600.css";
import "@fontsource/space-grotesk/500.css";
import "lenis/dist/lenis.css";
import "./globals.css";
import Chrome, { Boot } from "@/components/site/Chrome";
import Footer from "@/components/site/Footer";
import Motion from "@/components/site/Motion";
import { site } from "@/data/content";

export const metadata: Metadata = {
  metadataBase: new URL(site),
  openGraph: { type: "website", siteName: "Hatem Mohamed", locale: "en_US" },
  twitter: { card: "summary_large_image" },
  title: { default: "Hatem Mohamed · Full-Stack Software Engineer (.NET & C#)", template: "%s · Hatem Mohamed" },
  description: "Full-stack software engineer in Cairo building business web applications with C#, ASP.NET Core and SQL Server.",
};

// Fetched on the server and cached for an hour, so visitors never contact GitHub.
async function lastPush(): Promise<string | null> {
  try {
    const res = await fetch("https://api.github.com/users/temoO-99/repos?sort=pushed&per_page=5", { next: { revalidate: 3600 }, signal: AbortSignal.timeout(6000) });
    if (!res.ok) return null;
    const repos: { name: string; fork: boolean }[] = await res.json();
    return repos.find((r) => !r.fork && r.name !== "temoO-99")?.name ?? null;
  } catch {
    return null;
  }
}

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <Boot />
        <a className="skip" href="#main">Skip to main content</a>
        <Chrome lastPush={await lastPush()} />
        <main id="main" tabIndex={-1}>{children}</main>
        <Footer />
        <Motion />
      </body>
    </html>
  );
}
