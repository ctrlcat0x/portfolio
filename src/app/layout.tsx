import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { pageMetadata, person, siteUrl } from "@/lib/site";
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
  metadataBase: siteUrl,
  ...pageMetadata({
    title: "Sahil Rana — Design Engineer and Frontend Developer",
    description:
      "Sahil Rana is a design engineer in Chandigarh, India. Explore product design, frontend development, animated UI components, and writing on web interaction.",
    path: "/",
  }),
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${geistSans.variable} ${geistMono.variable}`}
    >
      <body className="font-sans antialiased">
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            ...person,
          }).replace(/</g, "\\u003c")}
        </script>
        {children}
      </body>
    </html>
  );
}
