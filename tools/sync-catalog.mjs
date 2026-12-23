/* מסנכרן את מבנה הביומימטיקה אל src/catalog.json, כדי ששתי האפליקציות יישארו באותו סדר.
   הרצה: node tools/sync-catalog.mjs ../BIOMATIC-GH/src/data.js */
import { writeFileSync } from "node:fs";
import { pathToFileURL } from "node:url";
import { resolve } from "node:path";

const src = resolve(process.argv[2] || "../BIOMATIC-GH/src/data.js");
const { TOPICS } = await import(pathToFileURL(src).href);
const catalog = TOPICS.map(t => ({
  key: t.key, name: t.name,
  subs: t.subs.map(s => ({
    key: s.key, name: s.name,
    sources: s.sources.map(x => ({ key: x.key, kingdom: x.kingdom, name: x.name, strategy: x.strategy })),
  })),
}));
writeFileSync(new URL("../src/catalog.json", import.meta.url), JSON.stringify(catalog, null, 1) + "\n");
const n = catalog.flatMap(t => t.subs).flatMap(s => s.sources).length;
console.log(`catalog: ${catalog.length} topics, ${n} sources`);
