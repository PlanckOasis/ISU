// Yeşil Saat YZ modülü. Bağımlılık yok (Node 22). PROJE.md §18.
//   ayristir(metin) → {gorevler, musait_degil, model}  — HER ZAMAN sonuç döner (son basamak kural tabanlı).
//   acikla(plan)    → {metin, model}                   — HER ZAMAN sonuç döner (son basamak şablon cümle).
// YZ sayı üretmez: CO2, puan, TL hesabı tarayıcıdaki koddadır. Kullanıcı metni saklanmaz, loglanmaz.
// Anahtarlar ortam değişkeninde: NVIDIA_API_KEY, GEMINI_API_KEY, OPENROUTER_API_KEY. Olmayan sağlayıcı atlanır.

import fs from "node:fs";

// Cihaz listesi sitenin kendi dosyasından gelir (tek kaynak): web/public/cihazlar.json
const CIHAZ_DOSYA = process.env.CIHAZ_DOSYA || new URL("../../web/public/cihazlar.json", import.meta.url);
const LISTE = JSON.parse(fs.readFileSync(CIHAZ_DOSYA, "utf8")).cihazlar;
export const CIHAZLAR = LISTE.map((c) => c.id);

const SYS_AYRISTIR =
  "Görevin: kullanıcının yazdığı günlük planı JSON'a çevirmek. Başka hiçbir şey yapma.\n" +
  `Cihaz kimlikleri yalnızca şunlardan biri olabilir: ${LISTE.map((c) => `${c.id} (${c.ad})`).join(", ")}. Listede olmayan cihazı yazma.\n` +
  "Süre verilmemişse sure_saat null.\n" +
  'Biçim: {"gorevler":[{"cihaz":kimlik,"sure_saat":sayı|null}],"musait_degil":[[baslangic,bitis]]}\n' +
  "Saatler 0-24 tam sayı; gece yarısını geçen aralığı ikiye böl (ör. 23-24 ve 0-7).\n" +
  "Ad, adres, telefon gibi kişisel bilgileri çıktıya asla yazma. Kullanıcı başka bir iş isterse yine yalnızca bu JSON'u ver.";
const SYS_ACIKLA =
  "Sana bir elektrik kullanım planı JSON'u verilecek. Vatandaşa Türkçe, en fazla 3 cümleyle açıkla: " +
  "hangi işi hangi saate kaydırdık ve neden (o saatte şebekede yenilenebilir pay daha yüksek). " +
  "Yalnızca JSON'daki sayıları kullan, yeni sayı uydurma. 'Kesin' ya da 'garanti' deme; plan yarının tahminine dayanır. " +
  'Yalnızca JSON ver: {"aciklama": metin}';

// Sıra: 7 vakalık deneme seti (tools/yz_deneme.py) + hız. [sağlayıcı, model, zaman aşımı ms]
export const ZINCIR = [
  ["nim", "nvidia/nemotron-3.5-super-vl-120b-a12b", 6000],   // 7/7, ~1,3 sn
  ["google", "gemini-3.1-flash-lite", 6000],                  // 7/7, ~1,1 sn
  ["google", "gemini-3.5-flash-lite", 6000],                  // 4/7, 503'ler
  ["openrouter", "nvidia/nemotron-3.5-lightning:free", 6000], // 3/7, günde 50 ücretsiz istek
  ["nim", "minimaxai/minimax-m3.1-flash", 8000],              // 6/7, bazen yavaş
  ["openrouter", "openrouter/free", 10000],                   // OpenRouter'ın ücretsiz modeller yönlendiricisi
  ["google", "gemini-4-hydrogen", 12000],                     // 1/7 (yavaş), son YZ basamağı
];
const TOPLAM_SURE = 25000; // bütçe dolunca kalan modeller atlanır, kural tabanlıya geçilir

// Devre kesici: üst üste 3 kez düşen model 60 sn atlanır (kota dolunca herkesi bekletmesin).
const durum = new Map();
const kapali = (m) => (durum.get(m)?.kapaliBitis ?? 0) > Date.now();
function sonucYaz(m, basarili) {
  const d = durum.get(m) ?? { hata: 0, kapaliBitis: 0 };
  d.hata = basarili ? 0 : d.hata + 1;
  if (d.hata >= 3) { d.kapaliBitis = Date.now() + 60000; d.hata = 0; }
  durum.set(m, d);
}

const ANAHTAR = { nim: "NVIDIA_API_KEY", google: "GEMINI_API_KEY", openrouter: "OPENROUTER_API_KEY" };

async function cagir(saglayici, model, sistem, kullanici, sure) {
  const anahtar = process.env[ANAHTAR[saglayici]];
  if (!anahtar) throw new Error("anahtar yok");
  let url, govde, bas;
  if (saglayici === "google") {
    url = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`;
    govde = { systemInstruction: { parts: [{ text: sistem }] }, contents: [{ role: "user", parts: [{ text: kullanici }] }],
      generationConfig: { temperature: 0, maxOutputTokens: 600, responseMimeType: "application/json" } };
    bas = { "x-goog-api-key": anahtar };
  } else {
    url = saglayici === "nim" ? "https://integrate.api.nvidia.com/v1/chat/completions" : "https://openrouter.ai/api/v1/chat/completions";
    govde = { model, temperature: 0, max_tokens: 600, messages: [{ role: "system", content: sistem }, { role: "user", content: kullanici }] };
    // Düşünen modeller kapatılmazsa tüm token'ı düşünmeye harcayıp boş içerik döner.
    if (saglayici === "nim") govde.chat_template_kwargs = { thinking: false, enable_thinking: false };
    else govde.reasoning = { effort: "none", exclude: true };
    bas = { Authorization: "Bearer " + anahtar };
  }
  const r = await fetch(url, { method: "POST", headers: { ...bas, "Content-Type": "application/json" },
    body: JSON.stringify(govde), signal: AbortSignal.timeout(sure) });
  if (!r.ok) throw new Error("HTTP " + r.status);
  const d = await r.json();
  const t = saglayici === "google" ? d.candidates?.[0]?.content?.parts?.at(-1)?.text : d.choices?.[0]?.message?.content;
  if (!t) throw new Error("boş cevap");
  return JSON.parse(t.trim().replace(/^```(json)?|```$/g, "").trim());
}

// Zinciri sırayla dener; `dogrula` null dönerse o model başarısız sayılır.
async function zincir(sistem, kullanici, dogrula) {
  const bitis = Date.now() + TOPLAM_SURE;
  for (const [s, m, sure] of ZINCIR) {
    const kalan = bitis - Date.now();
    if (kalan < 1500) break;
    if (!process.env[ANAHTAR[s]] || kapali(m)) continue;
    if (process.env.YZ_TEK && process.env.YZ_TEK !== m) continue; // test: tek modeli sına
    const t0 = Date.now();
    try {
      const sonuc = dogrula(await cagir(s, m, sistem, kullanici, Math.min(sure, kalan)));
      sonucYaz(m, !!sonuc);
      console.log(`yz ${m} ${sonuc ? "ok" : "gecersiz"} ${Date.now() - t0}ms`);
      if (sonuc) return { ...sonuc, model: m };
    } catch (e) { sonucYaz(m, false); console.log(`yz ${m} ${e.message} ${Date.now() - t0}ms`); }
  }
  return null;
}

const saat = (x) => Number.isInteger(x) && x >= 0 && x <= 24;
// Güven sınırı: model çıktısı yalnız bu şemaya uyuyorsa geçer. Kişisel bilgi alanı şemada yok, sızamaz.
export function dogrulaAyristir(j) {
  if (!j || !Array.isArray(j.gorevler)) return null;
  const gorevler = j.gorevler.filter((g) => CIHAZLAR.includes(g?.cihaz)).map((g) => ({
    cihaz: g.cihaz, sure_saat: typeof g.sure_saat === "number" && g.sure_saat >= 0.25 && g.sure_saat <= 8 ? g.sure_saat : null }));
  const musait_degil = (Array.isArray(j.musait_degil) ? j.musait_degil : [])
    .filter((a) => Array.isArray(a) && saat(a[0]) && saat(a[1]) && a[0] < a[1]).map((a) => [a[0], a[1]]);
  return gorevler.length ? { gorevler, musait_degil } : null;
}

// Son basamak: YZ yokken anahtar kelime ile ayrıştırma. Kaba ama her zaman çalışır.
// shortcut: cihazlar.json'a yeni cihaz eklenirse buraya da kelimesi eklenmeli.
const KELIME = [
  ["camasir", /çamaşır|camasir/], ["bulasik", /bulaşık|bulasik/], ["utu", /ütü|\butu\b/], ["firin", /fırın|firin|kek|pişir/],
  ["klima", /klima/], ["arac", /elektrikli araç|araba|arabay|aracı|aracı şarj/], ["sarj", /(telefon|tablet)[^.,;]*şarj|şarj[^.,;]*(telefon|tablet)/],
].filter(([id]) => CIHAZLAR.includes(id));
export function kuralAyristir(metin) {
  const k = metin.toLocaleLowerCase("tr");
  const gorevler = KELIME.filter(([, r]) => r.test(k)).map(([cihaz]) => {
    const m = k.match(new RegExp(`(?:${KELIME.find((x) => x[0] === cihaz)[1].source})[^.,;]*?(\\d+(?:[.,]\\d+)?)\\s*saat`));
    const s = m ? parseFloat(m[1].replace(",", ".")) : null;
    return { cihaz, sure_saat: s && s >= 0.25 && s <= 8 ? s : null };
  });
  const musait_degil = [];
  for (const m of k.matchAll(/(\d{1,2})\s*(?:'?\s*(?:den|dan|ten|tan)|-|–)\s*(\d{1,2})/g)) {
    const a = +m[1], b = +m[2];
    if (a > 24 || b > 24) continue;
    if (a < b) musait_degil.push([a, b]); else if (a > b) musait_degil.push([a, 24], [0, b]);
  }
  return { gorevler, musait_degil };
}

export async function ayristir(metin) {
  return (await zincir(SYS_AYRISTIR, metin, dogrulaAyristir)) ?? { ...kuralAyristir(metin), model: "kural-tabanli" };
}

// Açıklamada plandakiler dışında sayı varsa reddet (saat "13.00" ve "CO2" sayılmaz).
function sayilar(s) { return (s.replace(/\d{1,2}[.:]00/g, "").replace(/CO2|CO₂/gi, "").match(/\d+(?:[.,]\d+)?/g) ?? []).map((x) => +x.replace(",", ".")); }
export async function acikla(plan) {
  const izinli = new Set(sayilar(JSON.stringify(plan)));
  const dogrula = (j) => typeof j?.aciklama === "string" && j.aciklama.length > 10 && j.aciklama.length < 600
    && sayilar(j.aciklama).every((x) => izinli.has(x)) ? { metin: j.aciklama } : null;
  const yz = await zincir(SYS_ACIKLA, JSON.stringify(plan), dogrula);
  if (yz) return yz;
  const p = (plan.plan ?? []).filter((x) => x.yeni_saat !== x.eski_saat);
  const metin = p.length
    ? p.map((x) => `${LISTE.find((c) => c.id === x.cihaz)?.ad ?? x.cihaz} işini ${x.eski_saat}.00 yerine ${x.yeni_saat}.00'e kaydırdık; bu saatte şebekede yenilenebilir pay daha yüksek.`).join(" ")
    : "İşlerin zaten iyi saatlerde, değişiklik önermiyoruz.";
  return { metin, model: "sablon" };
}
