import { describe, expect, it } from "vitest";
import {
  latestNews,
  news,
  usedCategories,
  type NewsItem,
} from "@/app/(pages)/news/content";

const item = (date: string, category: NewsItem["category"]): NewsItem => ({
  date,
  category,
  title: date,
  href: "/news",
  source: "dgputt",
});

describe("news", () => {
  const items = [item("2026-01-02", "app"), item("2026-03-01", "video"), item("2026-02-01", "app")];

  it("sorts newest first and limits", () => {
    expect(latestNews(items).map(({ date }) => date)).toEqual([
      "2026-03-01",
      "2026-02-01",
      "2026-01-02",
    ]);
    expect(latestNews(items, 1)).toHaveLength(1);
  });

  it("lists only categories with stories, in filter order", () => {
    expect(usedCategories(items).map(({ id }) => id)).toEqual(["video", "app"]);
    expect(usedCategories([])).toEqual([]);
  });

  it("has valid dates and links in the published stories", () => {
    for (const { date, href } of news) {
      expect(date).toMatch(/^\d{4}-\d{2}-\d{2}$/);
      expect(Number.isNaN(Date.parse(date))).toBe(false);
      expect(href).toMatch(/^(https:\/\/|\/)/);
    }
  });
});
