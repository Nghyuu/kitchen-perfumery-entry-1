import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const RECIPE = `Sweet Iris Kitchen Perfume (50.0g)
An original home blend inspired by La Vie Est Belle's public notes, not its proprietary formula. Use perfumery fragrance oils/absolutes.
Top: blackcurrant 0.4g, pear 0.6g.
Heart: iris (orris) 0.8g, jasmine 1.0g, orange blossom 0.7g.
Base: praline accord 1.5g, vanilla 1.8g, patchouli 0.7g, tonka bean 1.0g.
Perfumer's alcohol (or 190-proof vodka) 41.5g. Total: 8.5g concentrate + 41.5g = 50.0g.
Weigh base into a clean glass bottle, add heart, then top, then alcohol. Cap and shake 30 seconds. Rest cool and dark for 14 days, shaking daily the first week. If cloudy, strain through a coffee filter, then funnel into a spray bottle.
Patch test first: dab your inner elbow, wait 24 hours, stop if irritation occurs. Keep away from eyes and flame.
`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}

mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, RECIPE, "utf8");
chmodSync(outPath, 0o644);
