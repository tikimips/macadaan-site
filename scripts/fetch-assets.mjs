// One-time: pull every image from the Webflow CDN into /assets and fill in the
// Dropbox video links from the live site. Run from the build folder:
//   node scripts/fetch-assets.mjs
// Run it BEFORE cancelling Webflow.
import { readFileSync, writeFileSync, mkdirSync, existsSync, readdirSync, statSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const CDN = "https://cdn.prod.website-files.com/656a71225904047f5ca7c538/";
mkdirSync(join(root, "assets"), { recursive: true });

const names = readFileSync(join(root, "scripts/assets.txt"), "utf8").split("\n").filter(Boolean);
let ok = 0, fail = [];
for (const n of names) {
  const dest = join(root, "assets", decodeURIComponent(n));
  if (existsSync(dest)) { ok++; continue; }
  const r = await fetch(CDN + n);
  if (!r.ok) { fail.push(`${r.status} ${n}`); continue; }
  writeFileSync(dest, Buffer.from(await r.arrayBuffer()));
  ok++;
}
console.log(`images: ${ok}/${names.length} saved`);
if (fail.length) console.log("FAILED:\n" + fail.join("\n"));

// Videos: read the full Dropbox links off the live pages.
const live = {};
for (const p of ["/", "/facebook", "/meta", "/thisisground"]) {
  const html = await (await fetch("https://www.macadaan.com" + p)).text();
  for (const m of html.matchAll(/https:\/\/dl\.dropboxusercontent\.com\/[^"'\s<>]+/g)) {
    const url = m[0].replace(/&amp;/g, "&");
    const file = url.split("?")[0].split("/").pop();
    live[file] = url;
  }
}
const walk = (d) => readdirSync(d).flatMap((f) => {
  const p = join(d, f);
  if (f === "assets" || f === "node_modules") return [];
  return statSync(p).isDirectory() ? walk(p) : p.endsWith(".html") ? [p] : [];
});
let missing = new Set();
for (const f of walk(root)) {
  let s = readFileSync(f, "utf8");
  s = s.replace(/__VIDEO__([^_][^"]*?)__/g, (all, file) => {
    if (!live[file]) { missing.add(file); return all; }
    return live[file].replace(/&/g, "&amp;");
  });
  writeFileSync(f, s);
}
console.log(`videos linked: ${Object.keys(live).length}` + (missing.size ? `, MISSING: ${[...missing].join(", ")}` : ""));
