import { useMutation } from "@tanstack/react-query";
import { Link } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { useState, type FormEvent } from "react";

import { LevelBadge, Pips } from "@/components/level";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { fragaSchema, MAX_FRAGOR_PER_DAG, MAX_NAMNLANGD, type Bedomning } from "@/lib/bedomning";
import { fragaOmApp } from "@/lib/bedomning.functions";
import { getNiva, kriterier } from "@/lib/guide";

export function FragaOmApp() {
  const [namn, setNamn] = useState("");
  const fraga = useServerFn(fragaOmApp);
  const mutation = useMutation({ mutationFn: (n: string) => fraga({ data: { namn: n } }) });
  const giltigt = fragaSchema.safeParse({ namn }).success;

  function skicka(e: FormEvent) {
    e.preventDefault();
    if (!giltigt || mutation.isPending) return;
    mutation.mutate(namn);
  }

  const svar = mutation.data;

  return (
    <section
      aria-labelledby="fraga-rubrik"
      className="mt-12 rounded-2xl border border-border bg-card p-5 sm:p-6"
    >
      <h2 id="fraga-rubrik" className="text-2xl font-semibold">
        Saknar du en app eller ett spel?
      </h2>
      <p className="mt-2 max-w-2xl leading-relaxed text-muted-foreground">
        Skriv namnet, så gör en AI en bedömning med samma tre frågor som vi använder. Svaret är
        inte granskat av oss och kan innehålla fel. Du kan ställa {MAX_FRAGOR_PER_DAG} frågor per
        dag.
      </p>
      <form onSubmit={skicka} className="mt-4 flex flex-col gap-3 sm:flex-row">
        <label htmlFor="fraga-namn" className="sr-only">
          Namn på app eller spel
        </label>
        <Input
          id="fraga-namn"
          value={namn}
          onChange={(e) => setNamn(e.target.value)}
          maxLength={MAX_NAMNLANGD}
          placeholder="Namn på app eller spel"
          autoComplete="off"
          className="h-11 bg-background text-base sm:max-w-sm"
        />
        <Button type="submit" disabled={!giltigt || mutation.isPending} className="h-11 px-6">
          {mutation.isPending ? "Bedömer …" : "Fråga"}
        </Button>
      </form>

      <div aria-live="polite" className="mt-5">
        {mutation.isPending ? (
          <p className="text-sm text-muted-foreground">Det kan ta en liten stund.</p>
        ) : mutation.isError || svar?.status === "fel" ? (
          <p className="text-sm">Det gick inte att göra en bedömning just nu. Försök igen senare.</p>
        ) : svar?.status === "grans" ? (
          <p className="text-sm">
            Du har ställt dagens {MAX_FRAGOR_PER_DAG} frågor. Välkommen tillbaka i morgon.
          </p>
        ) : svar?.status === "okand" ? (
          <p className="text-sm">
            Vi kan bara bedöma appar och spel, och den här känner AI:n inte igen. Kontrollera
            stavningen och försök igen.
          </p>
        ) : svar?.status === "finns" ? (
          <p className="text-sm">
            {svar.namn} finns redan i guiden:{" "}
            <Link
              to="/app/$appId"
              params={{ appId: svar.appId }}
              className="font-medium text-primary underline underline-offset-4"
            >
              Se vår bedömning av {svar.namn}
            </Link>
          </p>
        ) : svar?.status === "bedomd" ? (
          <BedomningKort bedomning={svar.bedomning} />
        ) : null}
      </div>
    </section>
  );
}

function BedomningKort({ bedomning }: { bedomning: Bedomning }) {
  const installerad = getNiva(bedomning.somInstallerad.niva);
  const basta = getNiva(bedomning.medBastaInstallningar.niva);
  return (
    <div className="rounded-2xl border border-dashed border-input bg-background p-5">
      <span className="inline-flex items-center rounded-full border border-dashed border-input bg-muted px-2.5 py-0.5 text-xs font-medium text-muted-foreground">
        AI-bedömning – inte granskad
      </span>
      <h3 className="mt-3 text-xl font-semibold">{bedomning.namn}</h3>
      <p className="mt-1 leading-relaxed text-muted-foreground">{bedomning.kortBeskrivning}</p>

      <dl className="mt-4 grid gap-3 sm:grid-cols-2">
        <div>
          <dt className="text-sm text-muted-foreground">Som installerad</dt>
          <dd className="mt-1">
            <LevelBadge niva={installerad} outline />
          </dd>
        </div>
        <div>
          <dt className="text-sm text-muted-foreground">Med bästa inställningar</dt>
          <dd className="mt-1">
            <LevelBadge niva={basta} />
          </dd>
        </div>
      </dl>

      <ul className="mt-5 divide-y">
        {kriterier.map((k) => {
          const i = bedomning.somInstallerad[k.id];
          const b = bedomning.medBastaInstallningar[k.id];
          return (
            <li key={k.id} className="py-3">
              <p className="flex flex-wrap items-center gap-x-3 gap-y-1 font-semibold">
                <span>{k.namn}</span>
                <span className="flex items-center gap-2 text-sm font-medium">
                  <Pips poang={i} /> {i} poäng
                  {b !== i ? <span className="text-muted-foreground">({b} med bästa inställningar)</span> : null}
                </span>
              </p>
              <p className="mt-1 leading-relaxed">{bedomning.motivering[k.id]}</p>
            </li>
          );
        })}
      </ul>
      <Link
        to="/sa-graderar-vi"
        className="mt-3 inline-block text-sm font-medium text-primary underline underline-offset-4"
      >
        Så graderar vi
      </Link>
    </div>
  );
}
