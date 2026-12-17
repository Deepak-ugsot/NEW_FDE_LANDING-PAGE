import type { Metadata, Viewport } from "next";
import { Inter, Sora } from "next/font/google";
import { site } from "@/lib/site";
import "./globals.css";
import "lenis/dist/lenis.css";
import SmoothScroll from "@/components/SmoothScroll";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

// Display face for every title (h1–h4); body copy stays Inter.
const sora = Sora({
  variable: "--font-sora",
  weight: "600",
  subsets: ["latin"],
  display: "swap",
});


export const metadata: Metadata = {
  metadataBase: new URL(`${site.url}/`),
  title: {
    default: site.title,
    template: `%s | ${site.name}`,
  },
  description: site.description,
  applicationName: site.name,
  keywords: [
    "Forward Deployed Engineer",
    "FDE course",
    "AI engineering course",
    "LLM course",
    "RAG",
    "AI agents",
    "MCP",
    "LLMOps",
    "upGrad School of Technology",
    "Vishwa Mohan",
  ],
  authors: [{ name: site.mentor.name, url: site.mentor.linkedin }],
  creator: site.org.name,
  publisher: site.org.name,
  alternates: { canonical: "./" },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "./",
    siteName: site.org.name,
    title: site.title,
    description: site.description,
    images: [{ url: site.org.logo, width: 2000, height: 640, alt: site.org.name }],
  },
  twitter: {
    card: "summary_large_image",
    title: site.title,
    description: site.description,
    images: [site.org.logo],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
  },
  formatDetection: { telephone: false },
};

export const viewport: Viewport = {
  themeColor: "#ffffff",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${inter.variable} ${sora.variable}`}>
      <body className="min-h-dvh">
        <SmoothScroll />
        {children}
      </body>
    </html>
  );
}
