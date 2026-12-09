// Monta a pasta dist/ com os arquivos da entrega: index.html, css/ e img/.
// Uso: npm run dist (recompila o CSS antes de copiar).
import { cpSync, rmSync, mkdirSync } from "node:fs";

const files = ["index.html", "css", "img"];

rmSync("dist", { recursive: true, force: true });
mkdirSync("dist");
for (const file of files) {
  cpSync(file, `dist/${file}`, { recursive: true });
}

console.log(`dist/ pronta: ${files.join(", ")}`);
