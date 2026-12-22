// Everything on /news and in the homepage news section. Add a story here and
// it shows up in both; order doesn't matter, latestNews() sorts by date.

export type NewsCategory = "video" | "result" | "mention" | "app";

export type NewsItem = {
  /** Publication date, YYYY-MM-DD. */
  date: string;
  category: NewsCategory;
  /** Our own English headline, not a copy of the source's. */
  title: string;
  /** Full URL, or a path such as /jyly for our own pages. */
  href: string;
  /** Who published it: channel, site, podcast or "PDGA". */
  source: string;
  /** Language of the linked page when it isn't English, e.g. "German". */
  language?: string;
  /** Paid for or sponsored by dgputt. Always shown to the reader. */
  sponsored?: boolean;
  /** 16:9 picture in public/images/news: a video's own thumbnail, or one we
      have permission to use. Without one, the category's tile is shown. */
  image?: string;
};

/** Filter order and labels on /news. */
export const NEWS_CATEGORIES: { id: NewsCategory; label: string }[] = [
  { id: "video", label: "Videos" },
  { id: "result", label: "Results" },
  { id: "mention", label: "Mentions" },
  { id: "app", label: "App" },
];

export const news: NewsItem[] = [
  {
    date: "2026-12-21",
    category: "mention",
    title: "dgputt featured in Frag Fitty’s guide to disc golf apps",
    href: "https://fragfitty.de/artikel/discgolf-apps",
    source: "Frag Fitty",
    language: "German",
  },
  {
    date: "2026-03-03",
    category: "video",
    title: "Ben Howard plays Survival from 13 to 50 ft",
    href: "https://www.youtube.com/watch?v=N1doAnq7I28",
    source: "Ben Howard DG",
    image: "/images/news/ben-howard-survival.jpg",
  },
  {
    date: "2026-01-17",
    category: "video",
    title: "Anton Lindh plays StormPutt in the snow",
    href: "https://www.youtube.com/watch?v=ZeA9mAQIsuk",
    source: "Anton Lindh (dgputt team)",
    language: "Swedish",
    image: "/images/news/anton-lindh-stormputt.jpg",
  },
  {
    date: "2026-01-14",
    category: "video",
    title: "BogeyBoys picks the highlights of its 2025 coverage",
    href: "https://www.youtube.com/watch?v=ZZ9s5MJ5Yrg",
    source: "BogeyBoys",
    language: "Norwegian",
    sponsored: true,
    image: "/images/news/bogeyboys-highlights-2025.jpg",
  },
  {
    date: "2025-11-01",
    category: "video",
    title: "DGTommyD logs putts from 15 and 20 ft with dgputt",
    href: "https://www.youtube.com/watch?v=o--_Y-fAHps",
    source: "DGTommyD",
    image: "/images/news/dgtommyd-practice.jpg",
  },
  {
    date: "2025-10-14",
    category: "video",
    title: "Brando Vibes recommends dgputt and its putting leagues",
    href: "https://www.youtube.com/watch?v=NrfSKOYsg60",
    source: "Brando Vibes",
    image: "/images/news/brando-vibes.jpg",
  },
  {
    date: "2025-08-24",
    category: "video",
    title: "Ida Emilie Nesse shares a putting secret in our BogeyBoys ad",
    href: "https://www.youtube.com/watch?v=TweUO_ZVp8k",
    source: "dgputt",
    language: "Norwegian",
    image: "/images/news/bogeyboys-ad.jpg",
  },
  {
    date: "2025-07-24",
    category: "video",
    title: "Bryan Pitman shows how to practice putting with dgputt",
    href: "https://www.youtube.com/watch?v=39Mp3nzcSS0",
    source: "BP Disc Golfing Dad",
    sponsored: true,
    image: "/images/news/bryan-pitman-review.jpg",
  },
  {
    date: "2025-01-10",
    category: "video",
    title: "OM Discgolf starts the year with 100 putts from 10 m",
    href: "https://www.youtube.com/watch?v=udFR4mjUgSw",
    source: "OM Discgolf",
    language: "Norwegian",
    image: "/images/news/om-discgolf-100-putts.jpg",
  },
  {
    date: "2024-12-31",
    category: "video",
    title: "Stephen Scoggins ends the countdown to 100,000 putts",
    href: "https://www.youtube.com/watch?v=cpbt_WDHLF8",
    source: "Scoggins Disc Golf (dgputt team)",
    image: "/images/news/scoggins-final-day.jpg",
  },
  {
    date: "2024-12-26",
    category: "video",
    title: "Stephen Scoggins plays a dgputt league round",
    href: "https://www.youtube.com/watch?v=NxsN9LB-hYY",
    source: "Scoggins Disc Golf (dgputt team)",
    image: "/images/news/scoggins-day-15.jpg",
  },
  {
    date: "2024-12-25",
    category: "video",
    title: "Stephen Scoggins shows a typical putting practice",
    href: "https://www.youtube.com/watch?v=rGxPy16cbvw",
    source: "Scoggins Disc Golf (dgputt team)",
    image: "/images/news/scoggins-day-14.jpg",
  },
  {
    date: "2024-12-23",
    category: "video",
    title: "Stephen Scoggins on day 12 of 100,000 putts",
    href: "https://www.youtube.com/watch?v=-6kEF2bRz_Y",
    source: "Scoggins Disc Golf (dgputt team)",
    image: "/images/news/scoggins-day-12.jpg",
  },
  {
    date: "2024-09-27",
    category: "video",
    title: "“Probably the best putting app I’ve ever used,” says Ben Howard",
    href: "https://www.youtube.com/watch?v=A277vLEV0k4",
    source: "Ben Howard DG",
    image: "/images/news/ben-howard-review.jpg",
  },
  {
    date: "2024-02-25",
    category: "video",
    title: "Anton Lindh plays the JYLY putting game",
    href: "https://www.youtube.com/watch?v=Nlk2tDocRqg",
    source: "Anton Lindh (dgputt team)",
    language: "Swedish",
    image: "/images/news/anton-lindh-jyly.jpg",
  },
  {
    date: "2023-12-10",
    category: "video",
    title: "Robbie C’s beginner’s guide to turbo putting",
    href: "https://www.youtube.com/watch?v=rBZ5Jd9h4XY",
    source: "Robbie C Discgolf",
    sponsored: true,
    image: "/images/news/robbie-c-turbo-putting.jpg",
  },
  {
    date: "2023-04-14",
    category: "video",
    title: "Bodanza shares putting tips for beginners and beyond",
    href: "https://www.youtube.com/watch?v=9uXYyhgq9qQ",
    source: "Bodanza Disc Golf",
    sponsored: true,
    image: "/images/news/bodanza-putting-tips.jpg",
  },
];

/** Newest first, optionally only the first `limit`. */
export function latestNews(items: NewsItem[] = news, limit?: number): NewsItem[] {
  return [...items].sort((a, b) => b.date.localeCompare(a.date)).slice(0, limit);
}

/** Categories that have at least one story, in filter order. */
export function usedCategories(items: NewsItem[] = news) {
  return NEWS_CATEGORIES.filter(({ id }) => items.some(({ category }) => category === id));
}
