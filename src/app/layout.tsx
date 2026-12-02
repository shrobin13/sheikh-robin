import type { Metadata } from "next";
import { Arvo, Geist_Mono, Rye } from "next/font/google";
import "./globals.css";

const rye = Rye({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-western-display",
  display: "swap",
});

const arvo = Arvo({
  weight: ["400", "700"],
  subsets: ["latin"],
  variable: "--font-western-serif",
  display: "swap",
});

const geistMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-geist-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Sheikh Robin | Full-Stack & Backend Developer",
  description:
    "Portfolio of Sheikh Nashid Mahmud Robin — Computer Science & Engineering student building TypeScript APIs, Next.js web apps, and full-stack systems.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${rye.variable} ${arvo.variable} ${geistMono.variable} h-full scroll-smooth antialiased`}
    >
      <body className="min-h-full bg-[#F4EAD5] text-[#2F1B10] selection:bg-[#B84A32]/25 selection:text-[#2F1B10]">
        {children}
      </body>
    </html>
  );
}
