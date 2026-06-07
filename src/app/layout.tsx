import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "NextGen Mentorship | Land Your Dream Job in the US, Canada & Australia",
  description:
    "Career mentorship for international students. Secret recruiting strategies, insider insights, and structured mentorship to land internship and full-time offers across the US, Canada, and Australia. 150+ offers in 4 years.",
  keywords: [
    "international student jobs",
    "US internship",
    "career mentorship",
    "recruiting strategies",
    "international student career",
    "job search US Canada Australia",
    "NextGen Mentorship",
  ],
  authors: [{ name: "NextGen Mentorship" }],
  openGraph: {
    title: "NextGen Mentorship | Land Your Dream Job Abroad",
    description:
      "Secret strategies to get a job in the US, Canada, and Australia. 150+ internship and full-time offers in 4 years.",
    type: "website",
    locale: "en_US",
    siteName: "NextGen Mentorship",
  },
  twitter: {
    card: "summary_large_image",
    title: "NextGen Mentorship | Land Your Dream Job Abroad",
    description:
      "Secret recruiting strategies for international students. 150+ offers landed in 4 years.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  themeColor: "#061528",
  colorScheme: "light",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} light h-full scroll-smooth antialiased`}
      style={{ colorScheme: "light" }}
    >
      <body className="min-h-full flex flex-col bg-page text-navy">
        {children}
      </body>
    </html>
  );
}
