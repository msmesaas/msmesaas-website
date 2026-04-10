import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://msmesaas.com"),
  title: {
    default: "MSMESaaS — One Platform. Many Business Apps.",
    template: "%s | MSMESaaS",
  },
  description:
    "MSMESaaS is a B2B SaaS platform offering a suite of specialized business apps for MSMEs. Manage events, clinics, appointments, travel, and more — all in one place.",
  keywords: [
    "MSME software",
    "business apps India",
    "SaaS platform",
    "event management software",
    "clinic management",
    "appointment booking",
    "travel expense management",
  ],
  authors: [{ name: "MSMESaaS", url: "https://msmesaas.com" }],
  creator: "MSMESaaS",
  publisher: "MSMESaaS",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "https://msmesaas.com",
    siteName: "MSMESaaS",
    title: "MSMESaaS — One Platform. Many Business Apps.",
    description:
      "A suite of specialized business apps for MSMEs. Manage events, clinics, appointments, travel, and more.",
    images: [
      {
        url: "https://msmesaas.com/og-image.png",
        width: 1200,
        height: 630,
        alt: "MSMESaaS — One Platform. Many Business Apps.",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "MSMESaaS — One Platform. Many Business Apps.",
    description:
      "A suite of specialized business apps for MSMEs across India.",
    creator: "@msmesaas",
    images: ["https://msmesaas.com/og-image.png"],
  },
  icons: {
    icon: [
      { url: "/favicon.svg", type: "image/svg+xml" },
    ],
  },
  alternates: {
    canonical: "https://msmesaas.com",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={inter.variable}>
      <body className={`${inter.className} antialiased`}>
        <Navbar />
        <main className="pt-16">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
