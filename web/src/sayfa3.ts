import type { Veri, Cihaz } from "./veri";
import type { Is } from "./hesap";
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
  const gorevler: Is[] = [];
  const engelli = new Array(24).fill(false);
  const ciz = () => {
    const isler = gorevler;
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
        <h1>Bugün hangi işleri yapacaksın?</h1>
        <p class="buyuk">Yüksek elektrik harcayan işleri ekle. Hangi saate koyarsan en az CO₂ salacağını planlayıcı bulur.</p>
        <div class="satir">
          <label>İş <select id="g-cihaz">${durum.cihazlar.filter((c) => c.ertelenebilir).map((c) => `<option value="${c.id}">${c.ad}</option>`).join("")}</select></label>
          <label>Şu an yapmayı düşündüğün saat <select id="g-saat">${Array.from({ length: 24 }, (_, h) => `<option value="${h}" ${h === 19 ? "selected" : ""}>${sa(h)}</option>`).join("")}</select></label>
          <button class="eylem" id="g-ekle">Ekle</button>
          <button class="eylem ikincil" id="g-evim">Evim'deki işleri al</button>
        </div>
        <ul class="gorevler">${gorevler.map((g, n) => `<li>${g.cihaz.ad}, ${sa(g.baslangic)}, ${g.sure} saat <button class="ikincil" data-sil="${n}" aria-label="Sil">Sil</button></li>`).join("") || "<li class='not'>Henüz iş yok.</li>"}</ul>
        <label class="yz">Ya da bugünü kendi cümlenle anlat (YZ ile)
          <textarea disabled rows="2" placeholder="YZ sunucusu bağlı değil, şimdilik işleri yukarıdan ekle"></textarea></label>
        <p class="not">Ad, adres, telefon yazma. Kişisel veri toplanmaz.</p>
      </div></section>
      <section class="ekran"><div class="ic">
        <h1>Hangi saatlerde müsait değilsin?</h1>
        <p class="buyuk">İşaretli saatlere iş konmaz. Planı yarının tahminine (${v.yarin_tahmini.tarih}) göre yaparız. <span class="etiket-sentetik">Örnek/sentetik veri</span></p>
        <div class="saatler">${engelli.map((e, h) => `<label><input type="checkbox" data-h="${h}" ${e ? "checked" : ""}><span>${String(h).padStart(2, "0")}</span></label>`).join("")}</div>
        <p class="not" style="margin-top:12px">Plan YZ olmadan da çalışır.</p>
      </div></section>
      <section class="ekran sakin"><div class="ic">
        <h2>${plan.length ? "" : "Önce iş ekle. "}Plan: günde <span class="mono">${fmt(kazanc, 1)} g</span> CO₂ daha az.</h2>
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
    el.querySelector<HTMLButtonElement>("#g-ekle")!.onclick = () => {
      const c = durum.cihazlar.find((x) => x.id === el.querySelector<HTMLSelectElement>("#g-cihaz")!.value) as Cihaz;
      if (c) { gorevler.push({ cihaz: c, baslangic: +el.querySelector<HTMLSelectElement>("#g-saat")!.value, sure: c.sure_saat }); ciz(); }
    };
    el.querySelector<HTMLButtonElement>("#g-evim")!.onclick = () => {
      if (!durum.isler.length) profilYukle("aile");
      gorevler.splice(0, gorevler.length, ...durum.isler.filter((i) => i.cihaz.ertelenebilir)); ciz();
    };
    el.querySelectorAll<HTMLButtonElement>("[data-sil]").forEach((b) => (b.onclick = () => { gorevler.splice(+b.dataset.sil!, 1); ciz(); }));
    el.querySelectorAll<HTMLInputElement>("[data-h]").forEach((c) => (c.onchange = () => { engelli[+c.dataset.h!] = c.checked; ciz(); }));
    el.querySelectorAll<HTMLInputElement>("[data-k]").forEach((c) => (c.onchange = () => {
      const k2 = oku(); k2[g] = k2[g] || {};
      if (c.checked) k2[g][c.dataset.k!] = { g: +c.dataset.g!, puan: puan(+c.dataset.g!) };
      else delete k2[g][c.dataset.k!];
      yaz(k2); ciz();
    }));
    el.querySelector<HTMLButtonElement>("#sifirla")!.onclick = () => { localStorage.removeItem(ANAHTAR); ciz(); };
  };
  ciz();
}
