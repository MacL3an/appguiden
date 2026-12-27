import { describe, expect, it } from "vitest";

import { filtreraAppar, guide, kanBli } from "@/lib/guide";

const app = (id: string) => {
  const found = guide.appar.find((a) => a.id === id);
  if (!found) throw new Error(id);
  return found;
};

describe("Kan bli …", () => {
  it("visas när betyget med bästa inställningar har en bättre färg", () => {
    expect(kanBli(app("youtube"))?.namn).toBe("Orange");
    expect(kanBli(app("minecraft"))?.namn).toBe("Grön");
  });

  it("visas inte när färgen är densamma, även om summan är lägre", () => {
    expect(kanBli(app("tiktok"))).toBeNull();
    expect(kanBli(app("svt-barn"))).toBeNull();
  });
});

describe("besökardata", () => {
  it("innehåller aldrig attKontrolleraForePublicering", () => {
    expect(JSON.stringify(guide)).not.toContain("attKontrolleraForePublicering");
  });
});

describe("filter", () => {
  it("filtrerar på färgen för Som installerad och på kategori", () => {
    expect(filtreraAppar(guide.appar, { farg: "gron" }).map((a) => a.id)).toEqual([
      "signal",
      "svt-barn",
    ]);
    expect(filtreraAppar(guide.appar, { kategori: "Spel", farg: "gul" }).map((a) => a.id)).toEqual([
      "minecraft",
    ]);
  });

  it("söker på namn", () => {
    expect(filtreraAppar(guide.appar, { q: "TIKTOK" }).map((a) => a.id)).toContain("tiktok");
    expect(filtreraAppar(guide.appar, { q: "finns-inte-xyz" })).toEqual([]);
  });
});
