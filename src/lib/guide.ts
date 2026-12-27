import { guide } from "@/data/appguiden.generated";
import type { App, Niva, NivaId } from "@/data/types";

export { guide };

export const nivaer = guide.regelverk.nivaer;
export const kriterier = guide.regelverk.kriterier;
export const kategorier = Array.from(new Set(guide.appar.map((a) => a.kategori))).sort((a, b) =>
  a.localeCompare(b, "sv"),
);

export function getNiva(id: NivaId): Niva {
  const niva = nivaer.find((n) => n.id === id);
  if (!niva) throw new Error(`Okänd nivå: ${id}`);
  return niva;
}

/** Lägre rang = bättre färg (ordningen kommer från regelverket). */
function rang(id: NivaId): number {
  return getNiva(id).min;
}

/** Nivån appen kan nå med bästa inställningar – bara om den färgen är bättre än "Som installerad". */
export function kanBli(app: App): Niva | null {
  const { somInstallerad, medBastaInstallningar } = app.betyg;
  return rang(medBastaInstallningar.niva) < rang(somInstallerad.niva)
    ? getNiva(medBastaInstallningar.niva)
    : null;
}

export function arUtkast(app: App): boolean {
  return app.granskning.status === "utkast";
}

export type Filter = { q?: string; farg?: string; kategori?: string };

export function filtreraAppar(appar: App[], filter: Filter): App[] {
  const q = filter.q?.trim().toLocaleLowerCase("sv") ?? "";
  return appar.filter((app) => {
    if (filter.farg && app.betyg.somInstallerad.niva !== filter.farg) return false;
    if (filter.kategori && app.kategori !== filter.kategori) return false;
    if (!q) return true;
    return [app.namn, app.kortBeskrivning, app.kategori].some((t) =>
      t.toLocaleLowerCase("sv").includes(q),
    );
  });
}

export function skalaText(kriteriumId: string, poang: number): string {
  const k = kriterier.find((x) => x.id === kriteriumId);
  return k?.skala.find((s) => s.poang === poang)?.beskrivning ?? "";
}

const MANADER = [
  "januari", "februari", "mars", "april", "maj", "juni",
  "juli", "augusti", "september", "oktober", "november", "december",
];

/** "2026-12-27" -> "27 december 2026" */
export function formateraDatum(iso: string): string {
  const [ar, manad, dag] = iso.split("-");
  const namn = MANADER[Number(manad) - 1];
  if (!ar || !dag || !namn) return iso;
  return `${Number(dag)} ${namn} ${ar}`;
}
