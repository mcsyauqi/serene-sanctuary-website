import type { Metadata } from "next";
import "./globals.css";
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { SmoothScrollProvider } from "@/components/SmoothScrollProvider";

export const metadata: Metadata = {
  title: "Serene Sanctuary | Luxury Eco-Resort & Wellness Retreat",
  description:
    "Escape to serenity at Serene Sanctuary. A luxury eco-resort where nature meets luxury. Experience restorative wellness, sustainable living, and exclusive escape.",
  keywords: [
    "luxury resort",
    "eco-resort",
    "wellness retreat",
    "spa resort",
    "sustainable travel",
    "honeymoon destination",
    "nature retreat",
  ],
  openGraph: {
    title: "Serene Sanctuary | Escape to Serenity",
    description: "Where Nature Meets Luxury - A Restorative Wellness Experience",
    type: "website",
    locale: "en_US",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Cormorant:wght@300;400;500;600;700&family=Nunito+Sans:wght@300;400;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="antialiased bg-cream text-charcoal">
        <SmoothScrollProvider>
          <Navigation />
          <main>{children}</main>
          <Footer />
        </SmoothScrollProvider>
      </body>
    </html>
  );
}
