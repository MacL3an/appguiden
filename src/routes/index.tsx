import { createFileRoute, Link } from "@tanstack/react-router";
import { Search } from "lucide-react";
import { useState } from "react";

import { LevelBadge, levelStyle, PreliminartBadge } from "@/components/level";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import type { App } from "@/data/types";
import {
  arUtkast,
  filtreraAppar,
  getNiva,
  guide,
  kanBli,
  kategorier,
  nivaer,
  type Filter,
} from "@/lib/guide";
import { cn } from "@/lib/utils";

const ALLA = "alla";

export const Route = createFileRoute("/")({
  validateSearch: (search: Record<string, unknown>): Filter => {
    const out: Filter = {};
    const q = search["q"];
    const farg = search["farg"];
    const kategori = search["kategori"];
    if (typeof q === "string" && q) out.q = q;
    if (typeof farg === "string" && farg) out.farg = farg;
    if (typeof kategori === "string" && kategori) out.kategori = kategori;
    return out;
  },
  head: () => ({
    meta: [
      { title: `${guide.webbplats.arbetsnamn} – trygga appar för barn` },
      { name: "description", content: guide.webbplats.ingress },
      { property: "og:title", content: guide.webbplats.arbetsnamn },
      { property: "og:description", content: guide.webbplats.ingress },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Index,
});

function Index() {
  const search = Route.useSearch();
  const navigate = Route.useNavigate();
  const [q, setQ] = useState(search.q ?? "");

  function update(key: keyof Filter, value: string) {
    void navigate({
      to: ".",
      replace: true,
      resetScroll: false,
      search: (prev) => {
        const next: Filter = { ...prev };
        if (value) next[key] = value;
        else delete next[key];
        return next;
      },
    });
  }

  const appar = filtreraAppar(guide.appar, { ...search, q });
  const harFilter = Boolean(q || search.farg || search.kategori);

  return (
    <div className="mx-auto max-w-5xl px-4">
      <section className="py-10 sm:py-14">
        <p className="text-sm font-medium text-primary">{guide.webbplats.malgrupp}</p>
        <h1 className="mt-2 text-3xl font-semibold text-balance sm:text-4xl">
          {guide.webbplats.arbetsnamn}
        </h1>
        <p className="mt-4 max-w-2xl text-lg leading-relaxed text-muted-foreground">
          {guide.webbplats.ingress}
        </p>
        <Link
          to="/sa-graderar-vi"
          className="mt-4 inline-block text-sm font-medium text-primary underline underline-offset-4"
        >
          Så graderar vi
        </Link>
      </section>

      <section aria-label="Sök och filtrera" className="space-y-4 rounded-2xl border bg-card p-4 sm:p-5">
        <div className="grid gap-3 sm:grid-cols-[minmax(0,1fr)_16rem]">
          <div className="relative">
            <label htmlFor="sok" className="sr-only">
              Sök app
            </label>
            <Search
              aria-hidden
              className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground"
            />
            <Input
              id="sok"
              type="search"
              placeholder="Sök app"
              value={q}
              onChange={(e) => {
                setQ(e.target.value);
                update("q", e.target.value);
              }}
              className="h-11 bg-background pl-9 text-base"
            />
          </div>
          <Select
            value={search.kategori ?? ALLA}
            onValueChange={(v) => update("kategori", v === ALLA ? "" : v)}
          >
            <SelectTrigger aria-label="Kategori" className="h-11 bg-background text-base">
              <SelectValue>{search.kategori ?? "Alla kategorier"}</SelectValue>
            </SelectTrigger>
            <SelectContent>
              <SelectItem value={ALLA}>Alla kategorier</SelectItem>
              {kategorier.map((k) => (
                <SelectItem key={k} value={k}>
                  {k}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div role="group" aria-label="Färg, som installerad" className="flex flex-wrap gap-2">
          <FargKnapp aktiv={!search.farg} onClick={() => update("farg", "")}>
            Alla färger
          </FargKnapp>
          {nivaer.map((n) => (
            <FargKnapp
              key={n.id}
              aktiv={search.farg === n.id}
              onClick={() => update("farg", search.farg === n.id ? "" : n.id)}
            >
              <span aria-hidden style={levelStyle(n)} className="level-dot size-2.5 rounded-full" />
              {n.namn}
            </FargKnapp>
          ))}
        </div>
      </section>

      <section className="mt-6">
        <p aria-live="polite" className="text-sm text-muted-foreground">
          Visar {appar.length} av {guide.appar.length} appar
        </p>
        {appar.length === 0 ? (
          <div className="mt-4 rounded-2xl border border-dashed p-8 text-center text-muted-foreground">
            <p>Inga appar matchar din sökning.</p>
            {harFilter ? (
              <button
                type="button"
                onClick={() => {
                  setQ("");
                  void navigate({ to: ".", replace: true, resetScroll: false, search: {} });
                }}
                className="mt-3 text-sm font-medium text-primary underline underline-offset-4"
              >
                Rensa sökning och filter
              </button>
            ) : null}
          </div>
        ) : (
          <ul className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {appar.map((app) => (
              <li key={app.id}>
                <AppKort app={app} />
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}

function FargKnapp({
  aktiv,
  onClick,
  children,
}: {
  aktiv: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      aria-pressed={aktiv}
      onClick={onClick}
      className={cn(
        "inline-flex h-10 items-center gap-2 rounded-full border px-4 text-sm font-medium transition-colors",
        aktiv
          ? "border-primary bg-primary text-primary-foreground"
          : "border-input bg-background hover:bg-accent hover:text-accent-foreground",
      )}
    >
      {children}
    </button>
  );
}

function AppKort({ app }: { app: App }) {
  const niva = getNiva(app.betyg.somInstallerad.niva);
  const battre = kanBli(app);
  return (
    <Link
      to="/app/$appId"
      params={{ appId: app.id }}
      className="flex h-full flex-col rounded-2xl border bg-card p-5 transition-shadow hover:shadow-md focus-visible:ring-3 focus-visible:ring-ring focus-visible:outline-hidden"
    >
      <p className="text-xs font-medium tracking-wide text-muted-foreground uppercase">
        {app.kategori}
      </p>
      <h2 className="mt-1 text-xl font-semibold">{app.namn}</h2>
      <p className="mt-2 text-[0.95rem] leading-relaxed text-muted-foreground">
        {app.kortBeskrivning}
      </p>
      <p className="mt-3 text-sm">
        <span className="font-medium">Åldersgräns:</span> {app.aldersgrans}
      </p>
      <div className="mt-auto pt-4">
        <div className="space-y-2 border-t pt-4">
          <p className="text-xs font-medium text-muted-foreground">Som installerad</p>
          <div className="flex flex-wrap items-center gap-2">
            <LevelBadge niva={niva} />
            {battre ? <LevelBadge niva={battre} prefix="Kan bli" size="sm" outline /> : null}
          </div>
          {arUtkast(app) ? <PreliminartBadge /> : null}
        </div>
      </div>
    </Link>
  );
}
