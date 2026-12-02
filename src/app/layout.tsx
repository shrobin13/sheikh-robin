import type { Metadata } from "next";
import { Instrument_Serif, Inter, JetBrains_Mono } from "next/font/google";
import { SpeedInsights } from "@vercel/speed-insights/next";
import Background from "@/components/Background";
import { PageTransition } from "@/components/motion/PageTransition";
import { CommandOverlay } from "@/components/shell/CommandOverlay";
import { Footer } from "@/components/shell/Footer";
import { Nav } from "@/components/shell/Nav";
import { Timecode } from "@/components/shell/Timecode";
import { getAllPosts, getAllProjects } from "@/lib/content";
import { LenisProvider } from "@/lib/lenis";
import { ReducedMotionProvider } from "@/lib/reduced-motion";
import "./globals.css";

const instrumentSerif = Instrument_Serif({
  weight: "400",
  style: ["normal", "italic"],
  subsets: ["latin"],
  variable: "--font-instrument-serif",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Sheikh Nashid Mahmud Robin — Full-Stack & Backend Engineer",
    template: "%s — Sheikh Robin",
  },
  description:
    "Full-Stack & Backend engineer in Faridpur, Bangladesh (UTC+6). Building TypeScript APIs, PostgreSQL systems, and Next.js applications.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const projects = getAllProjects();
  const posts = getAllPosts();

  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${instrumentSerif.variable} ${inter.variable} ${jetbrainsMono.variable} h-full antialiased`}
    >
      <body
        suppressHydrationWarning
        className="min-h-full text-[#F2E9DC] font-sans"
      >
        <ReducedMotionProvider>
          <LenisProvider>
            <Background />
            <Timecode />
            <CommandOverlay projects={projects} posts={posts} />
            <div className="relative z-10 flex min-h-screen flex-col">
              <Nav />
              <main id="main-content" className="flex-1">
                <PageTransition>{children}</PageTransition>
              </main>
              <Footer />
            </div>
          </LenisProvider>
        </ReducedMotionProvider>
        <SpeedInsights />
      </body>
    </html>
  );
}
