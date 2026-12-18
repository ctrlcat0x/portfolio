import type { Metadata } from "next";
import "allo-font/friendly";
import { pageMetadata, person, siteUrl } from "@/lib/site";
import "./globals.css";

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
      className="bg-[#111] scroll-smooth [font-optical-sizing:auto] has-[.portfolio-shell]:bg-portfolio-canvas motion-reduce:scroll-auto"
    >
      <body className="min-w-80 bg-background font-sans text-foreground antialiased selection:bg-[#171717] selection:text-white has-[.portfolio-shell]:bg-portfolio-canvas has-[.portfolio-shell]:text-portfolio-text">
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
