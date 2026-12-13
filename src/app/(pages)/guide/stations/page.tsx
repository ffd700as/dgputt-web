import type { Metadata } from "next";
import Link from "next/link";
import { JsonLd, pageMetadata, SITE_URL } from "@/lib/seo";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { AppStoreLinks } from "@/app/components/app-store-links";
import { AppScreenshot } from "./app-screenshot";
import {
  DATE_MODIFIED,
  notPossible,
  openSteps,
  quickFacts,
  recipes,
  scoringSettings,
  shots,
  stationSettings,
  winConditions,
  type Setting,
} from "./content";

const PATH = "/guide/stations";

export const metadata: Metadata = {
  ...pageMetadata({
    path: PATH,
    title: "Stations Format Setup Guide for Putting Leagues | dgputt",
    description:
      "Build your own putting league format with Stations in dgputt: distances, putts, points, bonuses and five win conditions. Recipes for JYLY, Runsjø, Survival and more.",
  }),
  keywords: [
    "putting league format",
    "disc golf putting games",
    "custom putting game",
    "jyly league",
    "putting league ideas",
  ],
};

const structuredData = [
  {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": `${SITE_URL}${PATH}`,
    url: `${SITE_URL}${PATH}`,
    name: "Set up a Stations event",
    dateModified: DATE_MODIFIED,
    isPartOf: { "@id": `${SITE_URL}/#website` },
    publisher: { "@id": `${SITE_URL}/#organization` },
  },
  {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "dgputt", item: SITE_URL },
      { "@type": "ListItem", position: 2, name: "League guide", item: `${SITE_URL}/guide` },
      { "@type": "ListItem", position: 3, name: "Stations", item: `${SITE_URL}${PATH}` },
    ],
  },
];

function SettingList({ items }: { items: Setting[] }) {
  return (
    <dl className="divide-y">
      {items.map(({ label, value }) => (
        <div key={label} className="grid gap-1 py-3 first:pt-0 last:pb-0 sm:grid-cols-[11rem_1fr] sm:gap-4">
          <dt className="font-semibold">{label}</dt>
          <dd className="max-w-prose text-pretty text-foreground/80">{value}</dd>
        </div>
      ))}
    </dl>
  );
}

function WinConditionPicker() {
  return (
    <Tabs defaultValue={winConditions[0].name} className="gap-3">
      <TabsList
        aria-label="Win conditions"
        className="grid h-auto! w-full grid-cols-2 gap-1 rounded-xl border bg-card p-1 sm:grid-cols-5"
      >
        {winConditions.map(({ name }) => (
          <TabsTrigger
            key={name}
            value={name}
            className="min-h-11 rounded-lg px-1 data-active:bg-secondary data-active:text-secondary-foreground dark:data-active:bg-secondary dark:data-active:text-secondary-foreground"
          >
            {name}
          </TabsTrigger>
        ))}
      </TabsList>
      {winConditions.map(({ name, headline, text, options }) => (
        <TabsContent
          key={name}
          value={name}
          keepMounted
          className="space-y-5 rounded-2xl border bg-card p-4 text-base focus-visible:ring-2 focus-visible:ring-ring sm:p-6"
        >
          <div className="space-y-1 rounded-xl bg-primary-deep p-4 text-primary-deep-foreground sm:p-5">
            <p className="font-display text-3xl font-bold text-secondary-bright">{headline}</p>
            <p className="max-w-prose text-pretty text-primary-deep-foreground/90">{text}</p>
          </div>
          <SettingList items={options} />
        </TabsContent>
      ))}
    </Tabs>
  );
}

function RecipeList() {
  return (
    <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
      {recipes.map(({ slug, name, winCondition, summary }) => (
        <li key={slug}>
          <Link
            href={`${PATH}/${slug}`}
            className="group flex h-full min-h-11 flex-col gap-2 rounded-2xl border bg-card p-5 transition-colors duration-200 hover:border-primary focus-visible:outline-2 focus-visible:outline-ring motion-reduce:transition-none"
          >
            <span className="flex flex-wrap items-center justify-between gap-2">
              <span className="font-display text-xl font-bold group-hover:text-primary">{name}</span>
              <span className="rounded-full bg-track px-2.5 py-0.5 text-xs font-semibold text-subtle-foreground">
                {winCondition}
              </span>
            </span>
            <span className="text-pretty text-foreground/80">{summary}</span>
          </Link>
        </li>
      ))}
    </ul>
  );
}

export default function StationsGuidePage() {
  return (
    <div className="space-y-10 px-4 py-8 sm:space-y-12 sm:px-8 sm:py-12 lg:px-10">
      {structuredData.map((d, i) => (
        <JsonLd key={i} data={d} />
      ))}

      <header className="grid gap-8 md:grid-cols-[minmax(0,1fr)_minmax(12rem,16rem)] md:gap-10 lg:gap-16">
        <div className="min-w-0 space-y-4">
        <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-sm text-foreground/70">
          <Link href="/guide" className="inline-flex min-h-11 items-center underline-offset-4 hover:underline">
            League guide
          </Link>
          <span aria-hidden="true">/</span>
          <span aria-current="page" className="text-foreground">Stations</span>
        </nav>
        <h1 className="tracking-tight text-balance">Set up a Stations event</h1>
        <p className="max-w-prose text-pretty text-foreground/80 sm:text-lg">
          Stations lets you build any putting competition you can imagine. You
          decide the distances, how many putts each station gets, what a make
          is worth and how the round is won. Run an obstacle night, a
          long-range shootout, a knockout, or something nobody has tried yet.
          Not sure where to start? Rebuild a game your players already know
          from the app. It is the quickest way to learn the editor.
        </p>
        <dl className="grid max-w-xl grid-cols-3 divide-x rounded-2xl border bg-card py-3">
          {quickFacts.map(({ value, label }) => (
            <div key={label} className="px-3 text-center sm:px-5">
              <dt className="font-display text-xl font-bold tabular-nums sm:text-2xl">{value}</dt>
              <dd className="mt-0.5 text-xs text-subtle-foreground sm:text-sm">{label}</dd>
            </div>
          ))}
        </dl>
        </div>
        <div className="md:pt-16">
          <AppScreenshot shot={shots.createEvent} eager />
        </div>
      </header>

      <section id="open" className="scroll-mt-8 grid gap-8 md:grid-cols-[minmax(0,1fr)_minmax(12rem,16rem)] md:gap-10 lg:gap-16">
        <div className="min-w-0 space-y-4">
        <h2>Open the Stations editor</h2>
        <ol className="max-w-prose list-decimal space-y-3 pl-6 marker:font-bold">
          {openSteps.map((step) => (
            <li key={step} className="text-pretty">{step}</li>
          ))}
        </ol>
        <p className="max-w-prose text-pretty text-foreground/80">
          You can change the stations until the first score is entered. After
          that, the structure is locked so results stay fair.
        </p>
        </div>
        <AppScreenshot shot={shots.editor} />
      </section>

      <section id="win-conditions" className="scroll-mt-8 space-y-4">
        <div className="grid gap-8 md:grid-cols-[minmax(0,1fr)_minmax(12rem,16rem)] md:gap-10 lg:gap-16">
          <div className="min-w-0 space-y-4">
            <div className="space-y-2">
              <h2>Pick a win condition</h2>
              <p className="max-w-prose text-pretty text-foreground/80">
                The win condition decides how the round is played and ranked.
                Each one adds its own settings in the editor.
              </p>
            </div>
            <WinConditionPicker />
          </div>
          <AppScreenshot shot={shots.winConditions} />
        </div>
      </section>

      <section id="stations" className="scroll-mt-8 space-y-4">
        <div className="grid gap-8 rounded-3xl border bg-card p-6 sm:p-8 md:grid-cols-[minmax(0,1fr)_minmax(10rem,13rem)] md:gap-10">
          <div className="min-w-0 space-y-4">
            <h2>Build your stations</h2>
            <SettingList items={stationSettings} />
          </div>
          <AppScreenshot shot={shots.station} />
        </div>
        <div className="space-y-4 rounded-3xl border bg-card p-6 sm:p-8">
          <h2>Scoring</h2>
          <SettingList items={scoringSettings} />
        </div>
      </section>

      <section id="games" className="scroll-mt-8 space-y-4">
        <div className="space-y-2">
          <h2>Start with a game you know</h2>
          <p className="max-w-prose text-pretty text-foreground/80">
            These recipes rebuild games from the dgputt app, setting by
            setting. Because your players already know how the game should
            play, you can see exactly what each setting does. Run one as it is,
            or use it as a starting point: move a distance, add a station, swap
            the win condition, and you have a format of your own.
          </p>
        </div>
        <RecipeList />
        <p className="max-w-prose text-pretty text-sm text-foreground/70">
          Not possible as Stations:{" "}
          {notPossible.map(({ name, why }, i) => (
            <span key={name}>
              {i > 0 && "; "}
              {name}, because {why}
            </span>
          ))}
          .
        </p>
      </section>

      <section id="templates" className="scroll-mt-8 space-y-3 rounded-3xl border bg-card p-6 sm:p-8">
        <h2>Save it as a template</h2>
        <p className="max-w-prose text-pretty text-foreground/80">
          Tap Save as template and the format is ready for your next event.
          When you create an event, pick from your own templates, your
          league&apos;s templates or the global ones, or start from the last
          event&apos;s format. Saving a template doesn&apos;t change the
          event: tap Apply format for that.
        </p>
        <AppStoreLinks />
      </section>

      <p>
        <Link
          href="/guide#creating-an-event"
          className="inline-flex min-h-11 items-center font-semibold underline underline-offset-4 hover:text-primary"
        >
          Back to league event setup
        </Link>
      </p>
    </div>
  );
}
