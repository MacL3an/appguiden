// Bygger src/data/appguiden.generated.ts från data/appguiden.json.
// Tar bort interna fält (attKontrolleraForePublicering) så att de aldrig når besökare.
import { readFileSync, writeFileSync } from "node:fs";

const guide = JSON.parse(readFileSync(new URL("../data/appguiden.json", import.meta.url), "utf8"));
for (const app of guide.appar) {
  delete app.granskning.attKontrolleraForePublicering;
}
const out = `// GENERERAD FIL – ändra data/appguiden.json och kör: bun scripts/build-data.mjs
import type { Appguide } from "./types";

export const guide: Appguide = ${JSON.stringify(guide, null, 2)};
`;
writeFileSync(new URL("../src/data/appguiden.generated.ts", import.meta.url), out);
