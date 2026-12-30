import { z } from "zod";

import type { Betyg, KriteriumId, Niva } from "@/data/types";

export const KRITERIE_IDN = ["pengar", "dragningskraft", "exponering"] as const;

export const MAX_NAMNLANGD = 60;

/** Högsta antal AI-frågor per IP-adress och dag. */
export const MAX_FRAGOR_PER_DAG = 10;

/** Det enda besökaren får skicka in: ett kort namn på en app eller ett spel. */
export const fragaSchema = z.object({
  namn: z
    .string()
    .transform((s) => s.replace(/\s+/g, " ").trim())
    .pipe(z.string().min(2).max(MAX_NAMNLANGD)),
});

export type Poang = Record<KriteriumId, number>;

export type Bedomning = {
  namn: string;
  kortBeskrivning: string;
  somInstallerad: Betyg;
  medBastaInstallningar: Betyg;
  motivering: Record<KriteriumId, string>;
};

export type BedomningSvar =
  | { status: "bedomd"; bedomning: Bedomning }
  | { status: "finns"; appId: string; namn: string }
  | { status: "okand" }
  | { status: "grans" }
  | { status: "fel" };

function summera(poang: Poang): number {
  return poang.pengar + poang.dragningskraft + poang.exponering;
}

function nivaForSumma(summa: number, nivaer: Niva[]): Niva {
  const niva = nivaer.find((n) => summa >= n.min && summa <= n.max);
  if (!niva) throw new Error(`Ingen nivå för summan ${summa}`);
  return niva;
}

/**
 * Räknar ut summa och färg enligt regelverket. Färgen bestäms alltid här, aldrig av AI:n.
 * - Inställningar kan bara förbättra poängen, aldrig försämra dem.
 * - Är dragningskraften fortfarande 3 med bästa inställningar är appen alltid röd.
 */
export function beraknaBetyg(
  installerad: Poang,
  basta: Poang,
  nivaer: Niva[],
): { somInstallerad: Betyg; medBastaInstallningar: Betyg } {
  const samst = nivaer.reduce((a, b) => (b.min > a.min ? b : a));
  const forbattrad: Poang = {
    pengar: Math.min(basta.pengar, installerad.pengar),
    dragningskraft: Math.min(basta.dragningskraft, installerad.dragningskraft),
    exponering: Math.min(basta.exponering, installerad.exponering),
  };
  const alltidRod = forbattrad.dragningskraft === 3;
  const betyg = (poang: Poang): Betyg => {
    const summa = summera(poang);
    return { ...poang, summa, niva: alltidRod ? samst.id : nivaForSumma(summa, nivaer).id };
  };
  return { somInstallerad: betyg(installerad), medBastaInstallningar: betyg(forbattrad) };
}
