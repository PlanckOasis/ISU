// Her kullanıcı promptunu docs/prompt_gunlugu.md dosyasına saat damgasıyla ekler.
// Hata olursa sessizce çıkar: kayıt yüzünden çalışma durmasın.
import { appendFileSync } from "node:fs";
import { join } from "node:path";

let raw = "";
process.stdin.on("data", (c) => (raw += c));
process.stdin.on("end", () => {
  try {
    const { prompt = "" } = JSON.parse(raw);
    if (!prompt.trim()) return;
    const saat = new Date().toLocaleString("tr-TR", { timeZone: "Europe/Istanbul" });
    const dir = process.env.CLAUDE_PROJECT_DIR || process.cwd();
    appendFileSync(join(dir, "docs", "prompt_gunlugu.md"), `\n## ${saat} · Claude Code\n\n${prompt.trim()}\n`);
  } catch {}
});
