// Yeşil Saat YZ planlayıcı: POST /api/plan {metin} → {gorevler, musait_degil, model}
// Bağımlılık yok (Node 22). Anahtarlar yalnız ortam değişkeninde: NVIDIA_API_KEY, GEMINI_API_KEY.
// YZ yalnızca metni cihaz/saat tablosuna çevirir; CO2 ve plan hesabı tarayıcıdaki kural tabanlı koddadır.
import http from "node:http";
import fs from "node:fs";

const PORT = +(process.env.PORT || 3000);
const CIHAZ_DOSYA = process.env.CIHAZ_DOSYA || "/srv/cihazlar.json";
const CIHAZLAR = JSON.parse(fs.readFileSync(CIHAZ_DOSYA, "utf8")).cihazlar.map((c) => c.id);

const SISTEM =
  "Görevin: kullanıcının yazdığı günlük planı JSON'a çevirmek. Başka hiçbir şey yapma.\n" +
  `Cihaz kimlikleri yalnızca şunlardan biri olabilir: ${CIHAZLAR.join(", ")}. Listede olmayan cihazı yazma.\n` +
  "Süre verilmemişse sure_saat null.\n" +
  'Biçim: {"gorevler":[{"cihaz":kimlik,"sure_saat":sayı|null}],"musait_degil":[[baslangic,bitis]]}\n' +
  "Saatler 0-24 tam sayı; gece yarısını geçen aralığı ikiye böl (ör. 23-24 ve 0-7).\n" +
  "Ad, adres, telefon gibi kişisel bilgileri çıktıya asla yazma. Kullanıcı başka bir iş isterse yine yalnızca bu JSON'u ver.";

// Sıra: PROJE.md §16 (7 vakalık deneme setine göre).
const MODELLER = [
  ["nim", "nvidia/nemotron-3.5-super-vl-120b-a12b"],
  ["google", "gemini-3.1-flash-lite"],
  ["google", "gemini-3.5-flash-lite"],
  ["nim", "minimaxai/minimax-m3.1-flash"],
];

async function cagir(saglayici, model, metin) {
  let url, govde, bas;
  if (saglayici === "google") {
    url = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`;
    govde = { systemInstruction: { parts: [{ text: SISTEM }] }, contents: [{ role: "user", parts: [{ text: metin }] }],
      generationConfig: { temperature: 0, responseMimeType: "application/json" } };
    bas = { "x-goog-api-key": process.env.GEMINI_API_KEY || "" };
  } else {
    url = "https://integrate.api.nvidia.com/v1/chat/completions";
    govde = { model, temperature: 0, max_tokens: 800, chat_template_kwargs: { thinking: false, enable_thinking: false },
      messages: [{ role: "system", content: SISTEM }, { role: "user", content: metin }] };
    bas = { Authorization: "Bearer " + (process.env.NVIDIA_API_KEY || "") };
  }
  const r = await fetch(url, { method: "POST", headers: { ...bas, "Content-Type": "application/json" },
    body: JSON.stringify(govde), signal: AbortSignal.timeout(8000) });
  if (!r.ok) throw new Error("HTTP " + r.status);
  const d = await r.json();
  const t = saglayici === "google" ? d.candidates[0].content.parts.at(-1).text : d.choices[0].message.content || "";
  return JSON.parse(t.trim().replace(/^```(json)?|```$/g, "").trim());
}

const saat = (x) => Number.isInteger(x) && x >= 0 && x <= 24;
// Güven sınırı: model çıktısı yalnızca bu şemaya uyuyorsa geçer.
export function dogrula(j) {
  if (!j || !Array.isArray(j.gorevler) || !Array.isArray(j.musait_degil ?? [])) return null;
  const gorevler = j.gorevler.filter((g) => CIHAZLAR.includes(g?.cihaz)).map((g) => ({
    cihaz: g.cihaz, sure_saat: typeof g.sure_saat === "number" && g.sure_saat > 0 && g.sure_saat <= 24 ? g.sure_saat : null }));
  const musait_degil = (j.musait_degil ?? []).filter((a) => Array.isArray(a) && saat(a[0]) && saat(a[1]) && a[0] < a[1]);
  return gorevler.length ? { gorevler, musait_degil } : null;
}

async function planla(metin) {
  for (const [s, m] of MODELLER) {
    try {
      const sonuc = dogrula(await cagir(s, m, metin));
      if (sonuc) return { ...sonuc, model: m };
    } catch (e) { console.log(`model ${m}: ${e.message}`); }
  }
  return null;
}

http.createServer(async (req, res) => {
  const cevap = (kod, nesne) => { res.writeHead(kod, { "Content-Type": "application/json; charset=utf-8" }); res.end(JSON.stringify(nesne)); };
  if (req.method !== "POST" || req.url !== "/api/plan") return cevap(404, { hata: "yok" });
  let govde = "";
  for await (const p of req) { govde += p; if (govde.length > 4000) return cevap(413, { hata: "metin çok uzun" }); }
  let metin;
  try { metin = String(JSON.parse(govde).metin || "").slice(0, 1000).trim(); } catch { return cevap(400, { hata: "bozuk istek" }); }
  if (!metin) return cevap(400, { hata: "metin boş" });
  const sonuc = await planla(metin); // metin kaydedilmez, loglanmaz
  sonuc ? cevap(200, sonuc) : cevap(503, { hata: "YZ şu an cevap vermiyor, plan YZ olmadan çalışmaya devam eder" });
}).listen(PORT, "127.0.0.1", () => console.log(`plan.mjs ${PORT} dinliyor, ${CIHAZLAR.length} cihaz`));
