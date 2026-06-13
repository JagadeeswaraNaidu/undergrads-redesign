import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "UnderGrads Media | Marketing, Technology & Growth Consulting",
  description:
    "From branding and media production to software development and business consulting, we help businesses grow through strategic execution and measurable results.",
  keywords: [
    "UnderGrads Media",
    "marketing agency",
    "branding",
    "software development",
    "business consulting",
    "growth consulting",
    "digital marketing",
    "UI/UX design",
    "HR services",
  ],
  authors: [{ name: "UnderGrads Media" }],
  icons: {
    icon: "/logo.svg",
  },
  openGraph: {
    title: "UnderGrads Media | Marketing, Technology & Growth Consulting",
    description:
      "Helping businesses scale through marketing, technology & growth consulting. End-to-end solutions for startups, SMEs, and growing enterprises.",
    url: "https://undergradsmedia.com",
    siteName: "UnderGrads Media",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "UnderGrads Media | Marketing, Technology & Growth Consulting",
    description:
      "Helping businesses scale through marketing, technology & growth consulting.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-[#09090B] text-[#FAFAFA]`}
      >
        {children}
        <Toaster />
      </body>
    </html>
  );
}
