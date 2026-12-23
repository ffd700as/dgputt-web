import Image from "next/image";
import Link from "next/link";
import { ChampionIcon, News01Icon, PlayIcon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import type { NewsItem } from "@/app/(pages)/news/content";
import { cn } from "@/lib/utils";

const dateFormat = new Intl.DateTimeFormat("en-GB", {
  day: "numeric",
  month: "short",
  year: "numeric",
  timeZone: "UTC",
});

const TILE = "grid aspect-video w-full place-items-center rounded-xl";

/** The story's picture, or a coloured tile for its category. */
function Thumbnail({ item: { category, image } }: { item: NewsItem }) {
  if (image) {
    return (
      <span className="relative block">
        <Image
          src={image}
          alt=""
          width={336}
          height={189}
          className="aspect-video w-full rounded-xl object-cover"
        />
        {category === "video" && (
          <span className="absolute bottom-2 left-2 grid size-7 place-items-center rounded-full bg-primary-deep text-primary-deep-foreground">
            <HugeiconsIcon icon={PlayIcon} size={14} />
          </span>
        )}
      </span>
    );
  }
  if (category === "app") {
    return (
      <span className={cn(TILE, "bg-secondary")}>
        <Image src="/images/logo-mark.svg" alt="" width={36} height={36} className="size-1/2" />
      </span>
    );
  }
  const [icon, colours] = {
    result: [ChampionIcon, "bg-primary-deep text-secondary"] as const,
    mention: [News01Icon, "bg-brand-green/15 text-success-strong"] as const,
    video: [PlayIcon, "bg-primary/20 text-primary-deep"] as const,
  }[category];
  return (
    <span className={cn(TILE, colours)}>
      <HugeiconsIcon icon={icon} size={32} strokeWidth={1.5} />
    </span>
  );
}

function NewsRow({ item, heading: Heading }: { item: NewsItem; heading: "h2" | "h3" }) {
  const { date, title, href, source, language, sponsored } = item;
  const external = !href.startsWith("/");
  const meta = [source, language && `In ${language}`, sponsored && "Sponsored by dgputt"]
    .filter(Boolean)
    .join(" · ");
  const time = <time dateTime={date}>{dateFormat.format(new Date(date))}</time>;

  return (
    <li className="border-b">
      <Link
        href={href}
        {...(external && { target: "_blank", rel: "noopener noreferrer" })}
        className="group flex items-center gap-4 py-5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring sm:gap-9 sm:py-7"
      >
        <span aria-hidden="true" className="w-28 shrink-0 sm:w-42">
          <Thumbnail item={item} />
        </span>
        <span className="min-w-0 flex-1 space-y-1.5">
          <Heading className="text-lg/snug! tracking-tight text-balance transition-colors group-hover:text-primary sm:text-xl/snug!">
            {title}
          </Heading>
          <span className="block text-sm text-subtle-foreground">{meta}</span>
          <span className="block text-sm text-subtle-foreground sm:hidden">{time}</span>
        </span>
        <span className="hidden shrink-0 text-sm text-subtle-foreground sm:block">{time}</span>
        {external && <span className="sr-only">(opens in a new tab)</span>}
      </Link>
    </li>
  );
}

export function NewsList({
  items,
  heading = "h2",
  className,
}: {
  items: NewsItem[];
  /** Level of each headline: h2 under a page title, h3 under a section title. */
  heading?: "h2" | "h3";
  className?: string;
}) {
  return (
    <ul className={className}>
      {items.map((item) => (
        <NewsRow key={`${item.date} ${item.href}`} item={item} heading={heading} />
      ))}
    </ul>
  );
}
