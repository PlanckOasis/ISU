import type { Veri } from "./veri";
import { durum, profilYukle } from "./durum";
import { planla } from "./planla";
import { puan } from "./hesap";
import { fmt, sa } from "./ortak";

const ANAHTAR = "yesilsaat.kayit.v1";
type Kayit = Record<string, Record<string, { g: number; puan: number }>>; // gün → iş anahtarı → değer
const oku = (): Kayit => { try { return JSON.parse(localStorage.getItem(ANAHTAR) || "{}"); } catch { return {}; } };
const yaz = (k: Kayit) => localStorage.setItem(ANAHTAR, JSON.stringify(k));
const bugun = () => new Date().toLocaleDateString("sv-SE");

function ardisikGun(k: Kayit): number {
  let en = 0, su = 0, onceki: Date | null = null;
  for (const g of Object.keys(k).filter((g) => Object.keys(k[g]).length).sort()) {
    const d = new Date(g + "T00:00:00");
    su = onceki && Math.round((+d - +onceki) / 864e5) === 1 ? su + 1 : 1;
    en = Math.max(en, su); onceki = d;
  }
  return en;
}

export function sayfaPlan(el: HTMLElement, v: Veri) {
  if (!durum.isler.length) profilYukle("aile");
  const engelli = new Array(24).fill(false);
  let yzNot = "", yzMetin = "";
  const yzSor = async () => {
    yzNot = "YZ okuyor…"; ciz();
    try {
      const r = await fetch("/api/plan", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ metin: yzMetin }) });
      const j = await r.json();
      if (!r.ok) throw new Error(j.hata || "HTTP " + r.status);
      engelli.fill(false);
      for (const [a, b] of j.musait_degil as [number, number][]) for (let h = a; h < b; h++) engelli[h % 24] = true;
      const yeni = (j.gorevler as { cihaz: string; sure_saat: number | null }[]).flatMap((g) => {
        const c = durum.cihazlar.find((x) => x.id === g.cihaz); if (!c) return [];
        const eski = durum.isler.find((i) => i.cihaz.id === c.id);
        return [{ cihaz: c, baslangic: eski ? eski.baslangic : 20, sure: g.sure_saat ?? c.sure_saat }];
      });
      durum.isler = yeni;
      yzNot = `YZ (${j.model}) ${yeni.length} işi ve müsait olmadığın saatleri tabloya çevirdi. Hesabı YZ değil, uygulama yapar. Evim'de saati olmayan işlerde eski saat 20.00 varsayıldı.`;
    } catch (e) { yzNot = `YZ'ye ulaşılamadı (${(e as Error).message}). Saatleri aşağıdan elle işaretleyebilirsin; plan YZ olmadan da çalışır.`; }
    ciz();
  };
  const ciz = () => {
    const isler = durum.isler.filter((i) => i.cihaz.ertelenebilir);
    const plan = planla(isler, engelli, v.yarin_tahmini.co2);
    const kayit = oku(), g = bugun(), bugunku = kayit[g] || {};
    const toplamG = Object.values(kayit).flatMap((x) => Object.values(x)).reduce((a, b) => a + b.g, 0);
    const toplamP = Object.values(kayit).flatMap((x) => Object.values(x)).reduce((a, b) => a + b.puan, 0);
    const isaret = Object.values(kayit).reduce((a, x) => a + Object.keys(x).length, 0);
    const seri = ardisikGun(kayit);
    const rozetler = [["İlk Yeşil Saat", isaret >= 1], ["Yeşil Hafta", seri >= 7], ["1 kg CO₂", toplamG >= 1000], ["10 kg CO₂", toplamG >= 10000]] as const;
    const kazanc = plan.reduce((a, p) => a + p.kacinilan, 0);
    const y0 = scrollY;
    el.innerHTML = `
      <section class="ekran"><div class="ic">
        <h1>Hangi saatlerde müsait değilsin?</h1>
        <p class="buyuk">İşaretli saatlere iş konmaz. Planı yarının tahminine (${v.yarin_tahmini.tarih}) göre yaparız. <span class="etiket-sentetik">Örnek/sentetik veri</span></p>
        <div class="saatler">${engelli.map((e, h) => `<label><input type="checkbox" data-h="${h}" ${e ? "checked" : ""}><span>${String(h).padStart(2, "0")}</span></label>`).join("")}</div>
        <p class="not" style="margin-top:12px">İşler "Evim" sayfasındaki ertelenebilir işlerdir. Plan YZ olmadan da çalışır.</p>
        <label for="yz-metin"><strong>Ya da gününü yaz, YZ tabloya çevirsin:</strong></label>
        <textarea id="yz-metin" rows="3" maxlength="1000" style="width:100%" placeholder="Örn: Bugün çamaşır ve bulaşık makinesi çalışacak, ütü 1 saat. 8-17 okuldayım, 23'ten sonra uyurum."></textarea>
        <p class="not">Ad, adres, telefon yazma. Metin kaydedilmez.</p>
        <button class="eylem" id="yz-sor">YZ ile doldur</button>
        ${yzNot ? `<p class="not" role="status">${yzNot.replace(/</g, "&lt;")}</p>` : ""}
      </div></section>
      <section class="ekran sakin"><div class="ic">
        <h2>Plan: günde <span class="mono">${fmt(kazanc, 1)} g</span> CO₂ daha az.</h2>
        <table><tr><th>İş</th><th>Eski saat</th><th>Önerilen</th><th>Kaçınılan CO₂</th><th>Yaptım</th></tr>
        ${plan.map((p, n) => { const k = `${p.is.cihaz.id}-${n}`; return `<tr><td>${p.is.cihaz.ad}</td><td class="m">${sa(p.eski)}</td>
          <td class="m">${p.yerlesti ? `<strong>${sa(p.yeni)}</strong>${p.yeni === p.eski ? " (zaten iyi)" : ""}` : "Müsait saat yok"}</td>
          <td class="m">${fmt(p.kacinilan, 1)} g</td><td><label><input type="checkbox" data-k="${k}" data-g="${p.kacinilan}" ${bugunku[k] ? "checked" : ""} ${p.yerlesti ? "" : "disabled"}> Yaptım</label></td></tr>`; }).join("") || `<tr><td colspan="5" class="not">Evim sayfasında ertelenebilir iş ekle.</td></tr>`}</table>
        <p class="not">Puan = kaçınılan CO₂ (g) ÷ 10, en az 1. Bir iş günde bir kez puan verir.</p>
      </div></section>
      <section class="ekran sakin"><div class="ic">
        <h2>Puanın: <span class="mono">${fmt(toplamP)}</span></h2>
        <p class="buyuk">Toplam kaçınılan CO₂ <strong class="mono">${fmt(toplamG, 1)} g</strong>. Seri: ${seri} gün.</p>
        <p>${rozetler.map(([a, ok]) => `<span class="rozet ${ok ? "acik" : ""}">${a}</span>`).join("")}</p>
        <p class="not">[Yaptım] işareti senin beyanındır, uygulama doğrulayamaz. Rozetler "kendi beyanı"dır. Puanlar yalnızca bu tarayıcıda durur.</p>
        <button class="eylem ikincil" id="sifirla">Sıfırla</button>
      </div></section>`;
    scrollTo({ top: y0, behavior: "instant" as ScrollBehavior });
    el.querySelectorAll<HTMLInputElement>("[data-h]").forEach((c) => (c.onchange = () => { engelli[+c.dataset.h!] = c.checked; ciz(); }));
    el.querySelectorAll<HTMLInputElement>("[data-k]").forEach((c) => (c.onchange = () => {
      const k2 = oku(); k2[g] = k2[g] || {};
      if (c.checked) k2[g][c.dataset.k!] = { g: +c.dataset.g!, puan: puan(+c.dataset.g!) };
      else delete k2[g][c.dataset.k!];
      yaz(k2); ciz();
    }));
    const kutu = el.querySelector<HTMLTextAreaElement>("#yz-metin")!;
    kutu.value = yzMetin; kutu.oninput = () => (yzMetin = kutu.value);
    el.querySelector<HTMLButtonElement>("#yz-sor")!.onclick = () => { if (yzMetin.trim()) yzSor(); };
    el.querySelector<HTMLButtonElement>("#sifirla")!.onclick = () => { localStorage.removeItem(ANAHTAR); ciz(); };
  };
  ciz();
}
