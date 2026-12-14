// Yeşil Saat sunucusu: POST /api/plan {metin} → {gorevler, musait_degil, model}; POST /api/acikla {plan} → {metin, model}
// Bağımlılık yok (Node 22). YZ mantığı server/yz/yz.mjs'te (model zinciri, doğrulama, kural tabanlı son basamak).
// YZ yalnızca metni cihaz/saat tablosuna çevirir; CO2 ve plan hesabı tarayıcıdaki koddadır.
import http from "node:http";
import { ayristir, acikla, CIHAZLAR } from "./yz/yz.mjs";

const PORT = +(process.env.PORT || 3000);

// Tüm site için dakikada 30 istek (kota korunur). myRouter kapıcısı ziyaretçi IP'sini iletmediği için herkes aynı IP görünür; sayaç tek.
// shortcut: bellekte sayaç, tek süreç için yeterli; kapıcıda proxy protocol açılırsa IP başına sınıra dönülebilir.
const sayac = new Map();
function izin(ip) {
  const d = Math.floor(Date.now() / 60000), k = sayac.get(ip);
  if (!k || k.d !== d) { if (sayac.size > 5000) sayac.clear(); sayac.set(ip, { d, n: 1 }); return true; }
  return ++k.n <= 30;
}

http.createServer(async (req, res) => {
  const cevap = (kod, nesne) => { res.writeHead(kod, { "Content-Type": "application/json; charset=utf-8" }); res.end(JSON.stringify(nesne)); };
  if (req.method === "GET" && req.url === "/api/durum") {
    const k = sayac.get("site");
    res.setHeader("Cache-Control","no-store");
    return cevap(200, { hazir: !k || k.d !== Math.floor(Date.now()/60000) || k.n < 30 });
  }
  if (req.method !== "POST" || !["/api/plan", "/api/acikla"].includes(req.url)) return cevap(404, { hata: "yok" });
  if (!izin("site")) return cevap(429, { hata: "Çok hızlı, bir dakika sonra dene" });
  let bayt = 0;
  const parcalar = [];
  for await (const p of req) {
    bayt += p.length;
    if (bayt > 4000) return cevap(413, { hata: "metin çok uzun" });
    parcalar.push(p);
  }
  const govde = Buffer.concat(parcalar).toString("utf8");
  let j;
  try { j = JSON.parse(govde); } catch { return cevap(400, { hata: "bozuk istek" }); }
  if (req.url === "/api/acikla") {
    if (!Array.isArray(j?.plan?.plan)) return cevap(400, { hata: "plan yok" });
    return cevap(200, await acikla(j.plan));
  }
  const metin = String(j?.metin || "").trim();
  if (metin.length > 500) return cevap(413, { hata: "metin çok uzun" });
  if (!metin) return cevap(400, { hata: "metin boş" });
  cevap(200, await ayristir(metin)); // her zaman sonuç döner; metin kaydedilmez, loglanmaz
}).listen(PORT, "127.0.0.1", () => console.log(`plan.mjs ${PORT} dinliyor, ${CIHAZLAR.length} cihaz`));
