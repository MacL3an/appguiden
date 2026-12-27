import { createFileRoute, Link } from "@tanstack/react-router";

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

import type { GuideAvsnitt, TelefonPlattform } from "@/data/types";
import { formateraDatum, guide } from "@/lib/guide";

const telefon = guide.telefonguide;

export const Route = createFileRoute("/las-ner-telefonen")({
  validateSearch: (search: Record<string, unknown>): { telefon?: string } =>
    typeof search["telefon"] === "string" ? { telefon: search["telefon"] } : {},
  head: () => {
    const title = `${telefon.titel} | ${guide.webbplats.arbetsnamn}`;
    return {
      meta: [
        { title },
        { name: "description", content: telefon.ingress },
        { property: "og:title", content: title },
        { property: "og:description", content: telefon.ingress },
        { property: "og:type", content: "article" },
        { name: "twitter:card", content: "summary" },
      ],
    };
  },
  component: TelefonGuideSida,
});

function TelefonGuideSida() {
  const search = Route.useSearch();
  const navigate = Route.useNavigate();
  const valdTelefon = search.telefon === "android" ? "android" : "iphone";
  return (
    <article className="mx-auto max-w-3xl px-4 py-10 sm:py-14">
      <h1 className="text-3xl font-semibold sm:text-4xl">{telefon.titel}</h1>
      <p className="mt-4 text-lg leading-relaxed text-muted-foreground">{telefon.ingress}</p>
      <nav aria-label="På denna sida" className="mt-6 flex flex-wrap gap-3 text-sm font-medium text-primary">
        <a href="#dns" className="underline underline-offset-4">{telefon.dns.titel}</a>
      </nav>

      <section className="mt-8 rounded-2xl border border-border bg-card p-5">
        <h2 className="text-xl font-semibold">Viktigast</h2>
        <ul className="mt-3 list-disc space-y-2 pl-5 leading-relaxed">
          {telefon.viktigast.map((text) => <li key={text}>{text}</li>)}
        </ul>
      </section>

      <Tabs
        value={valdTelefon}
        onValueChange={(value) => {
          void navigate({ to: ".", replace: true, resetScroll: false, search: { telefon: value } });
        }}
        className="mt-8"
      >
        <TabsList aria-label="Välj telefon" className="grid h-12 w-full grid-cols-2">
          <TabsTrigger value="iphone" className="h-full text-base">{telefon.iphone.titel}</TabsTrigger>
          <TabsTrigger value="android" className="h-full text-base">{telefon.android.titel}</TabsTrigger>
        </TabsList>
        <TabsContent value="iphone"><Plattform id="iphone" plattform={telefon.iphone} /></TabsContent>
        <TabsContent value="android"><Plattform id="android" plattform={telefon.android} /></TabsContent>
      </Tabs>

      <section id="dns" className="mt-12 scroll-mt-6">
        <h2 className="text-2xl font-semibold">{telefon.dns.titel}</h2>
        <p className="mt-3 leading-relaxed">{telefon.dns.vadArDet}</p>
        <p className="mt-4 rounded-2xl bg-muted p-5 leading-relaxed">{telefon.dns.viktigtAttVeta}</p>
        <p className="mt-4 leading-relaxed text-muted-foreground">{telefon.dns.pris}</p>
        <a href={telefon.dns.webbplats} target="_blank" rel="noopener noreferrer" className="mt-3 inline-block text-primary underline underline-offset-4">
          {telefon.dns.webbplats}<span className="sr-only"> (öppnas i ny flik)</span>
        </a>
        <Avsnitt avsnitt={telefon.dns.avsnitt} />
        <h3 className="mt-6 text-lg font-semibold">Om något inte fungerar</h3>
        <p className="mt-2 leading-relaxed">{telefon.dns.omNagotInteFungerar}</p>
      </section>

      <section className="mt-10 rounded-2xl bg-muted p-5">
        <h2 className="text-xl font-semibold">Prata med barnet</h2>
        <p className="mt-3 leading-relaxed">{telefon.prataMedBarnet}</p>
      </section>
      <section className="mt-10">
        <h2 className="text-2xl font-semibold">Källor</h2>
        <ul className="mt-4 space-y-3">
          {telefon.kallor.map((kalla) => (
            <li key={kalla.url}>
              <a href={kalla.url} target="_blank" rel="noopener noreferrer" className="text-primary underline underline-offset-4">
                {kalla.titel}<span className="sr-only"> (öppnas i ny flik)</span>
              </a>
            </li>
          ))}
        </ul>
      </section>
      <footer className="mt-10 border-t border-border pt-5 text-sm text-muted-foreground">
        <p>Senast kontrollerad <time dateTime={telefon.granskning.senastKontrollerad}>{formateraDatum(telefon.granskning.senastKontrollerad)}</time></p>
        <Link to="/" className="mt-4 inline-block text-primary underline underline-offset-4">Se alla appar</Link>
      </footer>
    </article>
  );
}

function Plattform({ id, plattform }: { id: string; plattform: TelefonPlattform }) {
  return (
    <section id={id} className="mt-6 scroll-mt-6">
      <h2 className="text-2xl font-semibold">{plattform.titel}</h2>
      <p className="mt-3 leading-relaxed text-muted-foreground">{plattform.version}</p>
      <Avsnitt avsnitt={plattform.avsnitt} />
      <div className="mt-5 rounded-2xl bg-muted p-5">
        <h3 className="text-lg font-semibold">Begränsningar</h3>
        <p className="mt-2 leading-relaxed">{plattform.begransningar}</p>
      </div>
    </section>
  );
}

function Avsnitt({ avsnitt }: { avsnitt: GuideAvsnitt[] }) {
  return (
    <div className="mt-5 space-y-4">
      {avsnitt.map((del) => (
        <section key={del.rubrik} className="rounded-2xl border border-border bg-card p-5">
          <h3 className="text-lg font-semibold">{del.rubrik}</h3>
          <ol className="mt-3 list-decimal space-y-3 pl-5 leading-relaxed">
            {del.steg.map((steg, i) => <li key={i} className="pl-1">{steg}</li>)}
          </ol>
          {del.tips ? <p className="mt-4 border-t border-border pt-4 leading-relaxed text-muted-foreground"><span className="font-medium">Tips: </span>{del.tips}</p> : null}
        </section>
      ))}
    </div>
  );
}
