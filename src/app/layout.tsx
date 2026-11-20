import type { Metadata, Viewport } from "next";
import "./globals.css";
import { ThemeProvider } from "@/components/ThemeProvider";
import { profileData } from "@/data/profile";

export const metadata: Metadata = {
  metadataBase: new URL("https://vighneshkulkarni.dev"),
  title: `${profileData.name} | ${profileData.title}`,
  description: `${profileData.name} - ${profileData.headline}. Computer Engineering student, Full-Stack & AI Developer specializing in Next.js, React, FastAPI, Python, and Cybersecurity solutions.`,
  keywords: [
    "Vighnesh Kulkarni",
    "Computer Engineering",
    "AI Developer",
    "Full-Stack Developer",
    "PromptShield",
    "RentHub",
    "FinNews AI",
    "Cybersecurity",
    "FastAPI",
    "Next.js Portfolio",
    "Pune Developer"
  ],
  authors: [{ name: profileData.name }],
  creator: profileData.name,
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://vighneshkulkarni.dev",
    title: `${profileData.name} | ${profileData.title}`,
    description: profileData.headline,
    siteName: `${profileData.name} Portfolio`,
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: `${profileData.name} - Portfolio`
      }
    ]
  },
  twitter: {
    card: "summary_large_image",
    title: `${profileData.name} | ${profileData.title}`,
    description: profileData.headline,
    creator: "@vighneshkulkarni"
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#090d16" },
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
  ],
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark scroll-smooth" suppressHydrationWarning>
      <body className="antialiased min-h-screen bg-[#090d16] text-[#f1f5f9] selection:bg-blue-600/30 selection:text-white">
        <ThemeProvider>
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}

