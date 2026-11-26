import type { MetadataRoute } from "next";
import { projects } from "@/components/portfolio/projects";
import { getAllPosts } from "@/lib/posts";
import { siteUrl } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    "/",
    "/about",
    "/career",
    "/playground",
    ...projects.map(({ slug }) => `/work/${slug}`),
    ...getAllPosts().map(({ slug }) => `/blog/${slug}`),
  ].map((path) => ({ url: new URL(path, siteUrl).href }));
}
