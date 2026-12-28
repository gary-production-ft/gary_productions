import type { Metadata } from "next";
import { Bodoni_Moda, Jost, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { CustomCursor } from "@/components/CustomCursor";
import { OrbitCanvas } from "@/components/orbit/OrbitCanvas";

const bodoni = Bodoni_Moda({
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  variable: "--font-bodoni",
  display: "swap",
});

const manrope = Jost({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-manrope",
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-jetbrains",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://gary-productions.vercel.app"),
  title: {
    default: "GARY PRODUCTION — Technology & Digital Product Studio",
    template: "%s | GARY PRODUCTION",
  },
  description:
    "Independent technology and digital product studio delivering custom web applications, AI/ML systems, Flutter mobile apps, SaaS platforms, and interactive digital experiences.",
  openGraph: {
    title: "GARY PRODUCTION — Technology & Digital Product Studio",
    description:
      "We combine intelligent engineering, product thinking and exceptional digital experiences to build technology that moves businesses forward.",
    type: "website",
    locale: "en_US",
    siteName: "GARY PRODUCTION",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const orgJsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "GARY PRODUCTION",
    url: "https://gary-productions.vercel.app",
    sameAs: ["https://github.com/gary-production-ft"],
    description:
      "Independent technology and digital product studio building custom websites, AI/ML systems, Flutter mobile apps, and SaaS platforms.",
  };

  return (
    <html
      lang="en"
      dir="ltr"
      className={`${bodoni.variable} ${manrope.variable} ${jetbrains.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-[#000000] text-[#FFFFFF]">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }}
        />
        <CustomCursor />
        <OrbitCanvas />
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
