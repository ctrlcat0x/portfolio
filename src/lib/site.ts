import type { Metadata } from "next";

export const siteUrl = new URL(
  process.env.SITE_URL ?? "https://sahilrana.vercel.app",
);

export const person = {
  "@type": "Person",
  "@id": new URL("/#sahil-rana", siteUrl).href,
  name: "Sahil Rana",
  jobTitle: "Design Engineer",
  url: siteUrl.href,
  homeLocation: { "@type": "Place", name: "Chandigarh, India" },
};

export function pageMetadata({
  title,
  description,
  path,
  image = "/abc.webp",
  article = false,
}: {
  title: string;
  description: string;
  path: string;
  image?: string;
  article?: boolean;
}): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title,
      description,
      url: path,
      siteName: person.name,
      type: article ? "article" : "website",
      images: [image],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [image],
    },
  };
}
