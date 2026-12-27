import { Link } from "@tanstack/react-router";

import { formateraDatum, guide } from "@/lib/guide";

export function SiteHeader() {
  return (
    <header className="border-b bg-card/80">
      <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-x-6 gap-y-2 px-4 py-3">
        <Link to="/" className="flex min-w-0 items-center gap-2.5 font-display text-lg font-semibold">
          <span
            aria-hidden
            className="flex h-8 w-5 shrink-0 flex-col items-center justify-center gap-0.5 rounded-full bg-primary"
          >
            <span className="size-1.5 rounded-full bg-primary-foreground/45" />
            <span className="size-1.5 rounded-full bg-primary-foreground/70" />
            <span className="size-1.5 rounded-full bg-primary-foreground" />
          </span>
          <span className="truncate">{guide.webbplats.arbetsnamn}</span>
        </Link>
        <nav aria-label="Huvudmeny" className="flex flex-wrap gap-1 text-sm font-medium">
          <Link
            to="/"
            activeOptions={{ exact: true }}
            className="rounded-full px-3 py-1.5 text-muted-foreground hover:bg-accent hover:text-accent-foreground data-[status=active]:bg-secondary data-[status=active]:text-secondary-foreground"
          >
            Alla appar
          </Link>
          <Link
            to="/sa-graderar-vi"
            className="rounded-full px-3 py-1.5 text-muted-foreground hover:bg-accent hover:text-accent-foreground data-[status=active]:bg-secondary data-[status=active]:text-secondary-foreground"
          >
            Så graderar vi
          </Link>
          <Link
            to="/las-ner-telefonen"
            className="rounded-full px-3 py-1.5 text-muted-foreground hover:bg-accent hover:text-accent-foreground data-[status=active]:bg-secondary data-[status=active]:text-secondary-foreground"
          >
            {guide.telefonguide.titel}
          </Link>
        </nav>
      </div>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="mt-16 border-t bg-card/60">
      <div className="mx-auto max-w-5xl space-y-2 px-4 py-8 text-sm text-muted-foreground">
        <p className="max-w-2xl">{guide.regelverk.omBetygen}</p>
        <p>
          Uppdaterad {formateraDatum(guide.uppdaterad)} ·{" "}
          <Link to="/sa-graderar-vi" className="underline underline-offset-4 hover:text-foreground">
            Så graderar vi
          </Link>
        </p>
      </div>
    </footer>
  );
}
