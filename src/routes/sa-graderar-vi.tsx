import { createFileRoute, Link } from "@tanstack/react-router";

import { LevelBadge, levelStyle, Pips } from "@/components/level";
import { guide } from "@/lib/guide";

const { regelverk } = guide;

export const Route = createFileRoute("/sa-graderar-vi")({
  head: () => {
    const title = `Så graderar vi | ${guide.webbplats.arbetsnamn}`;
    return {
      meta: [
        { title },
        { name: "description", content: regelverk.introduktion },
        { property: "og:title", content: title },
        { property: "og:description", content: regelverk.introduktion },
        { property: "og:type", content: "article" },
        { name: "twitter:card", content: "summary" },
      ],
    };
  },
  component: SaGraderarVi,
});

function SaGraderarVi() {
  return (
    <article className="mx-auto max-w-3xl px-4 py-10 sm:py-14">
      <h1 className="text-3xl font-semibold sm:text-4xl">Så graderar vi</h1>
      <p className="mt-4 text-lg leading-relaxed text-muted-foreground">{regelverk.introduktion}</p>

      <section className="mt-10">
        <h2 className="text-2xl font-semibold">Tre frågor, 0–3 poäng</h2>
        <div className="mt-4 space-y-4">
          {regelverk.kriterier.map((k) => (
            <div key={k.id} className="rounded-2xl border bg-card p-5">
              <h3 className="text-lg font-semibold">{k.namn}</h3>
              <p className="text-muted-foreground">{k.fraga}</p>
              {k.forklaring ? <p className="mt-3 leading-relaxed">{k.forklaring}</p> : null}
              <ul className="mt-4 divide-y">
                {k.skala.map((s) => (
                  <li
                    key={s.poang}
                    className="grid grid-cols-[5.5rem_minmax(0,1fr)] items-baseline gap-3 py-2.5"
                  >
                    <span className="flex items-center gap-2 font-semibold">
                      <Pips poang={s.poang} /> {s.poang}
                      <span className="sr-only"> poäng</span>
                    </span>
                    <span>{s.beskrivning}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-10">
        <h2 className="text-2xl font-semibold">Fyra nivåer</h2>
        <p className="mt-2 text-muted-foreground">Summan av poängen avgör färgen.</p>
        <ul className="mt-4 space-y-3">
          {regelverk.nivaer.map((n) => (
            <li
              key={n.id}
              style={levelStyle(n)}
              className="level-soft grid gap-2 rounded-2xl p-5 sm:grid-cols-[9rem_minmax(0,1fr)] sm:items-center"
            >
              <div>
                <LevelBadge niva={n} size="lg" outline />
              </div>
              <div>
                <p className="font-semibold">
                  {n.min}–{n.max} poäng
                </p>
                <p className="leading-relaxed">{n.betydelse}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-10">
        <h2 className="text-2xl font-semibold">Regler</h2>
        <ol className="mt-4 space-y-3">
          {regelverk.regler.map((regel, i) => (
            <li key={i} className="grid grid-cols-[auto_minmax(0,1fr)] gap-3">
              <span
                aria-hidden
                className="flex size-7 items-center justify-center rounded-full bg-secondary text-sm font-semibold text-secondary-foreground"
              >
                {i + 1}
              </span>
              <span className="pt-0.5 leading-relaxed">{regel}</span>
            </li>
          ))}
        </ol>
      </section>

      <section className="mt-10 rounded-2xl bg-muted p-5">
        <h2 className="text-xl font-semibold">Om betygen</h2>
        <p className="mt-2 leading-relaxed">{regelverk.omBetygen}</p>
      </section>

      <Link to="/" className="mt-8 inline-block font-medium text-primary underline underline-offset-4">
        Se alla appar
      </Link>
    </article>
  );
}
