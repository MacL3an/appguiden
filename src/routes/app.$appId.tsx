import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft, ExternalLink } from "lucide-react";
import type { ReactNode } from "react";

import { LevelBadge, levelStyle, Pips, PreliminartBadge } from "@/components/level";
import type { Betyg } from "@/data/types";
import { arUtkast, formateraDatum, getNiva, guide, kriterier, skalaText } from "@/lib/guide";

export const Route = createFileRoute("/app/$appId")({
  loader: ({ params }) => {
    const app = guide.appar.find((a) => a.id === params.appId);
    if (!app) throw notFound();
    return app;
  },
  head: ({ loaderData }) => {
    if (!loaderData) {
      return { meta: [{ title: "Appen hittades inte" }, { name: "robots", content: "noindex" }] };
    }
    const title = `${loaderData.namn} – betyg och råd | ${guide.webbplats.arbetsnamn}`;
    return {
      meta: [
        { title },
        { name: "description", content: loaderData.kortBeskrivning },
        { property: "og:title", content: title },
        { property: "og:description", content: loaderData.kortBeskrivning },
        { property: "og:type", content: "article" },
        { name: "twitter:card", content: "summary" },
      ],
    };
  },
  component: AppSida,
  notFoundComponent: () => (
    <div className="mx-auto max-w-3xl px-4 py-16 text-center">
      <h1 className="text-2xl font-semibold">Appen hittades inte</h1>
      <p className="mt-2 text-muted-foreground">Vi har ingen app med den adressen i guiden.</p>
      <Link to="/" className="mt-4 inline-block font-medium text-primary underline underline-offset-4">
        Till alla appar
      </Link>
    </div>
  ),
  errorComponent: () => (
    <div className="mx-auto max-w-3xl px-4 py-16 text-center">
      <h1 className="text-2xl font-semibold">Sidan kunde inte visas</h1>
      <Link to="/" className="mt-4 inline-block font-medium text-primary underline underline-offset-4">
        Till alla appar
      </Link>
    </div>
  ),
});

function AppSida() {
  const app = Route.useLoaderData();
  const { somInstallerad, medBastaInstallningar, alternativ } = app.betyg;
  const utkast = arUtkast(app);

  return (
    <article className="mx-auto max-w-3xl px-4 py-6 sm:py-10">
      <Link
        to="/"
        className="inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground hover:text-foreground"
      >
        <ArrowLeft aria-hidden className="size-4" /> Alla appar
      </Link>

      <header className="mt-5">
        <p className="text-xs font-medium tracking-wide text-muted-foreground uppercase">
          {app.kategori}
        </p>
        <div className="mt-2 flex items-center gap-4">
          {app.logga ? <img src={app.logga} alt="" width={64} height={64} className="size-16 shrink-0 rounded-xl object-contain" /> : null}
          <h1 className="text-3xl font-semibold sm:text-4xl">{app.namn}</h1>
        </div>
        <p className="mt-3 text-lg leading-relaxed text-muted-foreground">{app.kortBeskrivning}</p>
        <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm">
          <p>
            <span className="font-medium">Åldersgräns:</span> {app.aldersgrans}
          </p>
          {utkast ? <PreliminartBadge /> : null}
        </div>
      </header>

      <section aria-labelledby="betyg" className="mt-8">
        <h2 id="betyg" className="sr-only">
          Betyg
        </h2>
        <div className="grid gap-4 sm:grid-cols-2">
          <BetygKort rubrik="Som installerad" betyg={somInstallerad} />
          <BetygKort rubrik="Med bästa inställningar" betyg={medBastaInstallningar} />
        </div>
        <p className="mt-4 leading-relaxed">{app.detaljer.sammanfattning}</p>
      </section>

      <Sektion rubrik="Poäng per kriterium">
        <p className="text-sm text-muted-foreground">
          0–3 poäng per fråga. Ju lägre poäng, desto bättre.
        </p>
        <div className="mt-4 space-y-4">
          {kriterier.map((k) => {
            const a = somInstallerad[k.id];
            const b = medBastaInstallningar[k.id];
            return (
              <div key={k.id} className="rounded-2xl border bg-card p-5">
                <h3 className="text-lg font-semibold">{k.namn}</h3>
                <p className="text-sm text-muted-foreground">{k.fraga}</p>
                <dl className="mt-4 grid gap-3 sm:grid-cols-2">
                  <PoangRad rubrik="Som installerad" poang={a} text={skalaText(k.id, a)} />
                  <PoangRad rubrik="Med bästa inställningar" poang={b} text={skalaText(k.id, b)} />
                </dl>
                <p className="mt-4 border-t pt-4 leading-relaxed">
                  <span className="font-medium">Motivering: </span>
                  {app.detaljer.motivering[k.id]}
                </p>
              </div>
            );
          })}
        </div>
      </Sektion>

      {app.detaljer.problematiskaFunktioner?.length ? (
        <Sektion rubrik="Funktioner att känna till">
          <dl className="space-y-4">
            {app.detaljer.problematiskaFunktioner.map((funktion) => (
              <div key={funktion.namn}>
                <dt className="text-lg font-semibold">{funktion.namn}</dt>
                <dd className="mt-1 leading-relaxed">{funktion.beskrivning}</dd>
              </div>
            ))}
          </dl>
        </Sektion>
      ) : null}

      <Sektion rubrik="Om appen">
        <p className="leading-relaxed">{app.detaljer.omAppen}</p>
      </Sektion>

      <Sektion rubrik="Affärsmodell">
        <p className="leading-relaxed">{app.detaljer.affarsmodell}</p>
      </Sektion>

      <Sektion rubrik="Gör så här">
        <ol className="space-y-3">
          {app.detaljer.gorSaHar.map((steg, i) => (
            <li key={i} className="grid grid-cols-[auto_minmax(0,1fr)] gap-3">
              <span
                aria-hidden
                className="flex size-7 items-center justify-center rounded-full bg-secondary text-sm font-semibold text-secondary-foreground"
              >
                {i + 1}
              </span>
              <span className="pt-0.5 leading-relaxed">{steg}</span>
            </li>
          ))}
        </ol>
      </Sektion>

      <Sektion rubrik="Lås ner appen">
        <p className="whitespace-pre-line leading-relaxed">{app.detaljer.lasNerAppen}</p>
        <Link to="/las-ner-telefonen" className="mt-4 inline-block font-medium text-primary underline underline-offset-4">
          {guide.telefonguide.titel}
        </Link>
      </Sektion>

      <Sektion rubrik="Detta kvarstår">
        <p className="rounded-2xl bg-muted p-5 leading-relaxed">{app.detaljer.dettaKvarstar}</p>
      </Sektion>

      {alternativ ? (
        <Sektion rubrik="Alternativ">
          <div
            style={levelStyle(getNiva(alternativ.niva))}
            className="level-edge rounded-2xl border bg-card p-5"
          >
            <h3 className="text-lg font-semibold">{alternativ.namn}</h3>
            <p className="mt-1 leading-relaxed">{alternativ.beskrivning}</p>
            <div className="mt-4 flex flex-wrap items-center gap-3">
              <LevelBadge niva={getNiva(alternativ.niva)} />
              <span className="text-sm text-muted-foreground">Summa {alternativ.summa} av 9</span>
            </div>
            <ul className="mt-4 space-y-2 text-sm">
              {kriterier.map((k) => (
                <li key={k.id} className="flex flex-wrap items-center gap-x-2 gap-y-1">
                  <Pips poang={alternativ[k.id]} />
                  <span className="font-medium">
                    {k.namn}: {alternativ[k.id]} av 3
                  </span>
                  <span className="text-muted-foreground">– {skalaText(k.id, alternativ[k.id])}</span>
                </li>
              ))}
            </ul>
          </div>
        </Sektion>
      ) : null}

      <Sektion rubrik="Källor">
        <ul className="space-y-2">
          {app.kallor.map((kalla) => (
            <li key={kalla.url}>
              <a
                href={kalla.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-start gap-1.5 text-primary underline underline-offset-4"
              >
                <span>{kalla.titel}</span>
                <ExternalLink aria-hidden className="mt-1 size-3.5 shrink-0" />
                <span className="sr-only">(öppnas i ny flik)</span>
              </a>
            </li>
          ))}
        </ul>
      </Sektion>

      <footer className="mt-10 border-t pt-5 text-sm text-muted-foreground">
        <p>
          Senast kontrollerad{" "}
          <time dateTime={app.granskning.senastKontrollerad}>
            {formateraDatum(app.granskning.senastKontrollerad)}
          </time>
          {utkast ? " · Preliminärt betyg" : ""}
        </p>
      </footer>
    </article>
  );
}

function Sektion({ rubrik, children }: { rubrik: string; children: ReactNode }) {
  return (
    <section className="mt-10">
      <h2 className="mb-3 text-2xl font-semibold">{rubrik}</h2>
      {children}
    </section>
  );
}

function BetygKort({ rubrik, betyg }: { rubrik: string; betyg: Betyg }) {
  const niva = getNiva(betyg.niva);
  return (
    <div style={levelStyle(niva)} className="level-soft rounded-2xl p-5">
      <p className="text-sm font-medium">{rubrik}</p>
      <div className="mt-2">
        <LevelBadge niva={niva} size="lg" outline />
      </div>
      <p className="mt-3 leading-relaxed">{niva.betydelse}</p>
      <p className="mt-2 text-sm text-muted-foreground">Summa {betyg.summa} av 9</p>
    </div>
  );
}

function PoangRad({ rubrik, poang, text }: { rubrik: string; poang: number; text: string }) {
  return (
    <div className="rounded-xl bg-muted p-3">
      <dt className="text-xs font-medium text-muted-foreground">{rubrik}</dt>
      <dd className="mt-1">
        <span className="flex items-center gap-2 font-semibold">
          <Pips poang={poang} /> {poang} av 3
        </span>
        <span className="mt-1 block text-sm">{text}</span>
      </dd>
    </div>
  );
}
