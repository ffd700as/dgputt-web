import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { JsonLd, pageMetadata, SITE_URL } from "@/lib/seo";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { AppStoreLinks } from "@/app/components/app-store-links";
import { AppScreenshot } from "../app-screenshot";
import { DATE_MODIFIED, recipes, type Recipe } from "../content";

const BASE = "/guide/stations";

// Only the recipes in content.ts exist; any other slug is a 404 through
// notFound() below. Don't set dynamicParams = false: on Cloudflare (OpenNext,
// no incremental cache) the prerendered pages are never served, so every
// recipe page would 404 in production.
export function generateStaticParams() {
  return recipes.map(({ slug }) => ({ game: slug }));
}

function findRecipe(slug: string) {
  return recipes.find((r) => r.slug === slug);
}

export async function generateMetadata(props: PageProps<"/guide/stations/[game]">): Promise<Metadata> {
  const { game } = await props.params;
  const recipe = findRecipe(game);
  if (!recipe) return {};
  return pageMetadata({
    path: `${BASE}/${recipe.slug}`,
    title: `Play ${recipe.name} in a Putting League | dgputt Stations`,
    description: `How to set up ${recipe.name} as a dgputt Stations event: the win condition, stations and settings to use. ${recipe.summary}`,
  });
}

function structuredData(recipe: Recipe) {
  const url = `${SITE_URL}${BASE}/${recipe.slug}`;
  return [
    {
      "@context": "https://schema.org",
      "@type": "HowTo",
      name: `Play ${recipe.name} as a Stations event`,
      url,
      dateModified: DATE_MODIFIED,
      step: recipe.settings.map(({ label, value }, i) => ({
        "@type": "HowToStep",
        position: i + 1,
        name: label,
        text: `${label}: ${value}`,
      })),
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "dgputt", item: SITE_URL },
        { "@type": "ListItem", position: 2, name: "League guide", item: `${SITE_URL}/guide` },
        { "@type": "ListItem", position: 3, name: "Stations", item: `${SITE_URL}${BASE}` },
        { "@type": "ListItem", position: 4, name: recipe.name, item: url },
      ],
    },
  ];
}

function Settings({ recipe }: { recipe: Recipe }) {
  return (
    <div className="min-w-0 space-y-4 rounded-3xl border bg-card p-6 sm:p-8">
      <h2>Settings</h2>
      <dl className="divide-y">
        {recipe.settings.map(({ label, value }) => (
          <div key={label} className="grid gap-1 py-3 first:pt-0 last:pb-0 sm:grid-cols-[10rem_1fr] sm:gap-4">
            <dt className="font-semibold">{label}</dt>
            <dd className="text-pretty text-foreground/80">{value}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

function Stations({ recipe }: { recipe: Recipe }) {
  return (
    <div className="min-w-0 space-y-3 rounded-3xl border bg-card p-6 sm:p-8">
      <h2>Stations</h2>
      <Table className="text-base">
        <TableHeader>
          <TableRow className="border-track">
            <TableHead scope="col">Station</TableHead>
            <TableHead scope="col">Distance</TableHead>
            <TableHead scope="col" className="text-right">Putts</TableHead>
            <TableHead scope="col" className="text-right">Points</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {recipe.stations.map((row, i) => (
            <TableRow key={`${row.station}-${i}`} className="border-muted">
              <th scope="row" className="p-2 text-left font-medium whitespace-normal">{row.station}</th>
              <TableCell className="whitespace-normal">{row.distance}</TableCell>
              <TableCell className="text-right font-display font-bold tabular-nums">{row.putts}</TableCell>
              <TableCell className="text-right tabular-nums">{row.points}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
      {recipe.stationsNote && (
        <p className="text-pretty text-sm text-foreground/80">{recipe.stationsNote}</p>
      )}
    </div>
  );
}

function OtherGames({ current }: { current: string }) {
  return (
    <nav aria-label="Other games" className="space-y-3">
      <h2 className="text-2xl">More games to set up</h2>
      <ul className="flex flex-wrap gap-2">
        {recipes
          .filter((r) => r.slug !== current)
          .map(({ slug, name }) => (
            <li key={slug}>
              <Link
                href={`${BASE}/${slug}`}
                className="inline-flex min-h-11 items-center rounded-full border bg-card px-4 font-semibold transition-colors duration-200 hover:border-primary hover:text-primary motion-reduce:transition-none"
              >
                {name}
              </Link>
            </li>
          ))}
      </ul>
    </nav>
  );
}

export default async function RecipePage(props: PageProps<"/guide/stations/[game]">) {
  const { game } = await props.params;
  const recipe = findRecipe(game);
  if (!recipe) notFound();

  return (
    <div className="space-y-10 px-4 py-8 sm:space-y-12 sm:px-8 sm:py-12 lg:px-10">
      {structuredData(recipe).map((d, i) => (
        <JsonLd key={i} data={d} />
      ))}

      <header
        className={
          recipe.screenshot
            ? "grid gap-8 md:grid-cols-[minmax(0,1fr)_minmax(12rem,16rem)] md:gap-10 lg:gap-16"
            : undefined
        }
      >
        <div className="min-w-0 space-y-4">
        <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-x-2 text-sm text-foreground/70">
          <Link href="/guide" className="inline-flex min-h-11 items-center underline-offset-4 hover:underline">
            League guide
          </Link>
          <span aria-hidden="true">/</span>
          <Link href={BASE} className="inline-flex min-h-11 items-center underline-offset-4 hover:underline">
            Stations
          </Link>
          <span aria-hidden="true">/</span>
          <span aria-current="page" className="text-foreground">{recipe.name}</span>
        </nav>
        <h1 className="tracking-tight text-balance">Play {recipe.name} as a league event</h1>
        <div className="max-w-prose space-y-2 rounded-2xl border bg-secondary/15 p-4 sm:p-5">
          <p className="flex flex-wrap items-center gap-2 text-sm font-semibold">
            In the app
            {recipe.premiumGame && (
              <span className="rounded-full bg-secondary px-2 py-0.5 text-xs font-semibold text-secondary-foreground">
                Subscription game
              </span>
            )}
          </p>
          <p className="text-pretty text-foreground/80">{recipe.inTheApp}</p>
        </div>
        <p className="max-w-prose text-pretty text-foreground/80 sm:text-lg">
          Create a Stations event and use these settings. Everything not listed
          can stay at its default.
        </p>
        </div>
        {recipe.screenshot && (
          <div className="md:pt-16">
            <AppScreenshot shot={recipe.screenshot} eager />
          </div>
        )}
      </header>

      <section className="grid gap-4 xl:grid-cols-2">
        <Settings recipe={recipe} />
        <Stations recipe={recipe} />
      </section>

      <section className="space-y-4">
        <h2>How it plays</h2>
        <ul className="max-w-prose list-disc space-y-2 pl-6">
          {recipe.plays.map((p) => (
            <li key={p} className="text-pretty">{p}</li>
          ))}
        </ul>
        <div className="max-w-prose space-y-1">
          <h3 className="text-xl">Compared with the app game</h3>
          {recipe.differences.map((d) => (
            <p key={d} className="text-pretty text-foreground/80">{d}</p>
          ))}
        </div>
        {recipe.related && (
          <Link
            href={recipe.related.href}
            className="inline-flex min-h-11 items-center font-semibold underline underline-offset-4 hover:text-primary"
          >
            {recipe.related.label}
          </Link>
        )}
      </section>

      <section className="min-w-0 space-y-3 rounded-3xl border bg-card p-6 sm:p-8">
        <h2>Save it for next week</h2>
        <p className="max-w-prose text-pretty text-foreground/80">
          Tap Save as template in the Stations editor, and {recipe.name} is one
          tap away the next time you create an event.{" "}
          <Link href={`${BASE}#win-conditions`} className="font-semibold underline underline-offset-4 hover:text-primary">
            See every Stations setting
          </Link>
          .
        </p>
        <AppStoreLinks />
      </section>

      <OtherGames current={recipe.slug} />
    </div>
  );
}
