import type { Metadata } from "next";
import { NewsFeed } from "@/app/components/news/news-feed";
import { pageMetadata } from "@/lib/seo";
import { latestNews } from "./content";

export const metadata: Metadata = pageMetadata({
  path: "/news",
  title: "Putting News - dgputt",
  description:
    "Disc golf putting news from dgputt: videos, team results, mentions in the media and what's new in the app.",
});

export default function NewsPage() {
  return <NewsFeed title="Putting news" items={latestNews()} />;
}
