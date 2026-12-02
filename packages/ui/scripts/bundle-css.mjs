// Concatène les tokens puis les styles de composants dans dist/butiki.css,
// dans l'ordre déclaré par src/styles.css (une ligne @import par fichier).
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const entry = resolve(root, "src/styles.css");
const imports = [...readFileSync(entry, "utf8").matchAll(/@import\s+"(.+?)";/g)].map((m) => m[1]);
const out = imports
  .map((rel) => `/* ${rel} */\n` + readFileSync(resolve(dirname(entry), rel), "utf8"))
  .join("\n");
mkdirSync(resolve(root, "dist"), { recursive: true });
writeFileSync(resolve(root, "dist/butiki.css"), out);
console.log(`dist/butiki.css : ${imports.length} fichiers, ${(out.length / 1024).toFixed(1)} Ko`);
