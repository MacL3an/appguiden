import { describe, expect, it } from "vitest";

import { beraknaBetyg, fragaSchema } from "@/lib/bedomning";
import { guide } from "@/lib/guide";

const nivaer = guide.regelverk.nivaer;
const p = (pengar: number, dragningskraft: number, exponering: number) => ({
  pengar,
  dragningskraft,
  exponering,
});

describe("beraknaBetyg", () => {
  it("sätter färgen efter summan enligt regelverkets nivåer", () => {
    const b = beraknaBetyg(p(1, 2, 2), p(0, 1, 1), nivaer);
    expect(b.somInstallerad).toMatchObject({ summa: 5, niva: "orange" });
    expect(b.medBastaInstallningar).toMatchObject({ summa: 2, niva: "gron" });
  });

  it("gör appen röd när dragningskraften är 3 även med bästa inställningar", () => {
    const b = beraknaBetyg(p(0, 3, 0), p(0, 3, 0), nivaer);
    expect(b.somInstallerad.niva).toBe("rod");
    expect(b.medBastaInstallningar.niva).toBe("rod");
  });

  it("låter aldrig inställningar försämra poängen", () => {
    const b = beraknaBetyg(p(1, 1, 1), p(3, 2, 1), nivaer);
    expect(b.medBastaInstallningar).toMatchObject({ pengar: 1, dragningskraft: 1, summa: 3 });
  });

  it("ger samma betyg som guiden för redan bedömda appar", () => {
    for (const app of guide.appar) {
      const { somInstallerad: i, medBastaInstallningar: m } = app.betyg;
      const b = beraknaBetyg(i, m, nivaer);
      expect(b.somInstallerad.niva, app.id).toBe(i.niva);
      expect(b.medBastaInstallningar.niva, app.id).toBe(m.niva);
    }
  });
});

describe("fragaSchema", () => {
  it("tillåter bara korta namn", () => {
    expect(fragaSchema.safeParse({ namn: "  Pokémon   GO " }).data?.namn).toBe("Pokémon GO");
    expect(fragaSchema.safeParse({ namn: "a" }).success).toBe(false);
    expect(fragaSchema.safeParse({ namn: "x".repeat(61) }).success).toBe(false);
  });
});
