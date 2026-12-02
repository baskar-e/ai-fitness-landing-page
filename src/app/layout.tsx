import type { Metadata } from "next";
import { Analytics } from "@vercel/analytics/next";
import { Geist_Mono, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { cn } from "@/lib/utils";

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-plus-jakarta",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://spiritarc.fit"),
  title: "SpiritArc — AI Workouts, Nutrition & Progress",
  description:
    "Personalized AI workout programs, food and macro tracking, and progress on Android. Free starter tier, monthly Pro and Elite plans on Google Play, and referral rewards. Open beta for adults 18+.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "SpiritArc — AI Workouts, Nutrition & Progress",
    description:
      "AI workout programs, food tracking, progress, and monthly Pro/Elite plans on Android. Open beta for adults aged 18+ in India.",
    type: "website",
    siteName: "SpiritArc",
    url: "https://spiritarc.fit",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={cn(
        "h-full antialiased",
        plusJakartaSans.variable,
        geistMono.variable,
        "font-sans"
      )}
    >
      <body className="min-h-full flex flex-col">
        {children}
        <Analytics />
      </body>
    </html>
  );
}
