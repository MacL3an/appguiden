import { createFileRoute, Link } from "@tanstack/react-router";
import { Search } from "lucide-react";

import { FragaOmApp } from "@/components/fraga-om-app";
import { LevelBadge, PreliminartBadge } from "@/components/level";
import { Input } from "@/components/ui/input";
import type { App } from "@/data/types";
import {
  arUtkast,
  filtreraAppar,
  getNiva,
  guide,
} from "@/lib/guide";

export const Route = createFileRoute("/")({
  validateSearch: (search: Record<string, unknown>): { q?: string } => {
    const out: { q?: string } = {};
    const q = search["q"];
    if (typeof q === "string" && q) out.q = q;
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
  const q = search.q ?? "";

  function update(value: string) {
    void navigate({
      to: ".",
      replace: true,
      resetScroll: false,
      search: value ? { q: value } : {},
    });
  }

  const appar = filtreraAppar(guide.appar, { q });

  return (
    <div className="mx-auto max-w-5xl px-4">
      <section className="py-10 sm:py-14">
        <h1 className="text-3xl font-semibold text-balance sm:text-4xl">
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

      <section aria-label="Sök appar" className="rounded-2xl border border-border bg-card p-4 sm:p-5">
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
            onChange={(e) => update(e.target.value)}
            className="h-11 bg-background pl-9 text-base"
          />
        </div>
      </section>

      <section className="mt-6">
        <p aria-live="polite" className="text-sm text-muted-foreground">
          Visar {appar.length} av {guide.appar.length} appar
        </p>
        {appar.length === 0 ? (
          <div className="mt-4 rounded-2xl border border-dashed p-8 text-center text-muted-foreground">
            <p>Inga appar matchar din sökning.</p>
            {q ? (
              <button
                type="button"
                onClick={() => {
                  void navigate({ to: ".", replace: true, resetScroll: false, search: {} });
                }}
                className="mt-3 text-sm font-medium text-primary underline underline-offset-4"
              >
                Rensa sökning
              </button>
            ) : null}
          </div>
        ) : (
          <div
            role="region"
            aria-label="Appöversikt"
            tabIndex={0}
            className="mt-4 overflow-x-auto rounded-2xl border border-border bg-card focus-visible:ring-3 focus-visible:ring-ring focus-visible:outline-hidden"
          >
            <table className="w-full min-w-[720px] table-fixed text-left text-sm">
              <caption className="sr-only">Appar och betyg</caption>
              <thead className="bg-muted/60">
                <tr className="border-b border-border">
                  <th scope="col" className="w-[23%] px-5 py-4 font-semibold">App</th>
                  <th scope="col" className="w-[35%] px-5 py-4 font-semibold">Kort beskrivning</th>
                  <th scope="col" className="w-[20%] px-5 py-4 font-semibold">Som installerad</th>
                  <th scope="col" className="w-[22%] px-5 py-4 font-semibold">Med bästa inställningar</th>
                </tr>
              </thead>
              <tbody>
                {appar.map((app) => <AppRad key={app.id} app={app} />)}
              </tbody>
            </table>
          </div>
        )}
      </section>

      <FragaOmApp />
    </div>
  );
}

function AppRad({ app }: { app: App }) {
  const installerad = getNiva(app.betyg.somInstallerad.niva);
  const basta = getNiva(app.betyg.medBastaInstallningar.niva);
  return (
    <tr className="border-b border-border align-top transition-colors last:border-b-0 hover:bg-muted/40">
      <th scope="row" className="px-5 py-5 font-normal">
        <Link
          to="/app/$appId"
          params={{ appId: app.id }}
          className="flex items-center gap-2 text-base font-semibold text-primary underline underline-offset-4 focus-visible:ring-3 focus-visible:ring-ring focus-visible:outline-hidden"
        >
          {app.logga ? <img src={app.logga} alt="" width={32} height={32} loading="lazy" className="size-8 shrink-0 rounded-lg object-contain" /> : null}
          <span>{app.namn}</span>
        </Link>
        <p className="mt-1 text-xs text-muted-foreground">{app.kategori}</p>
        <p className="mt-2 text-xs text-muted-foreground">Åldersgräns: {app.aldersgrans}</p>
        {arUtkast(app) ? <div className="mt-2"><PreliminartBadge /></div> : null}
      </th>
      <td className="px-5 py-5 leading-relaxed text-muted-foreground">{app.kortBeskrivning}</td>
      <td className="px-5 py-5"><LevelBadge niva={installerad} size="sm" outline /></td>
      <td className="px-5 py-5"><LevelBadge niva={basta} size="sm" /></td>
    </tr>
  );
}
