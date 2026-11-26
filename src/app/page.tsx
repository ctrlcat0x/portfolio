import { connection } from "next/server";
import { HomePortfolio } from "@/components/portfolio/HomePortfolio";
import { getAllPosts } from "@/lib/posts";

export default async function HomePage() {
  await connection();
  return <HomePortfolio posts={getAllPosts()} />;
}
