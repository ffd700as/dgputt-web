"use client";

import { useState } from "react";
import {
  usedCategories,
  type NewsCategory,
  type NewsItem,
} from "@/app/(pages)/news/content";
import { cn } from "@/lib/utils";
import { NewsList } from "./news-list";

/** Title band with the category filter, and the filtered list below it. */
export function NewsFeed({ title, items }: { title: string; items: NewsItem[] }) {
  const [filter, setFilter] = useState<NewsCategory | "all">("all");
  const categories = usedCategories(items);
  const visible = filter === "all" ? items : items.filter(({ category }) => category === filter);

  return (
    <div className="px-4 sm:px-8 lg:px-10">
      {/* The shadow carries the band's colour to the screen edges without
          adding width, so the page never scrolls sideways. */}
      <header className="bg-(--band) pt-9 shadow-[0_0_0_100vmax_var(--band)] [--band:color-mix(in_oklab,var(--secondary)_30%,var(--background))] [clip-path:inset(0_-100vmax)] sm:pt-14">
        <div className="space-y-4 pb-3 sm:space-y-5">
          <h1 className="text-[2.25rem]/[1.05]! tracking-tight text-balance sm:text-[3.25rem]/[1.05]!">
            {title}
          </h1>
          {/* A filter with one choice is noise, so it appears with the second category. */}
          {categories.length > 1 ? (
            <div role="group" aria-label="Filter news" className="flex flex-wrap gap-x-4.5 sm:gap-x-7">
              {[{ id: "all" as const, label: "All" }, ...categories].map(({ id, label }) => (
                <button
                  key={id}
                  type="button"
                  aria-pressed={filter === id}
                  onClick={() => setFilter(id)}
                  className="group min-h-11 cursor-pointer text-sm font-medium focus-visible:outline-2 focus-visible:outline-ring sm:text-base"
                >
                  <span
                    className={cn(
                      "inline-block border-b-3 py-1 transition-colors motion-reduce:transition-none",
                      filter === id
                        ? "border-primary-deep text-primary-deep"
                        : "border-transparent text-subtle-foreground group-hover:text-foreground",
                    )}
                  >
                    {label}
                  </span>
                </button>
              ))}
            </div>
          ) : (
            <p className="max-w-[44ch] pb-3 text-pretty text-foreground/80 sm:text-lg">
              Videos, results, mentions and app news from dgputt.
            </p>
          )}
        </div>
      </header>
      <NewsList items={visible} className="pb-10 sm:pb-14" />
    </div>
  );
}
