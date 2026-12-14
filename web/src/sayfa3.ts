import type { Veri, Cihaz } from "./veri";

import { durum, profilYukle } from "./durum";
import { planla } from "./planla";
import { puan } from "./hesap";
import { fmt, sa, co2Renk } from "./ortak";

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
  const {gorevler, engelli} = durum;
  let hazir = false, acik = false;
  const aktif = () => el.querySelector(".pl") === sayfa;
  let sayfa: Element | null = null;
  let yzNot = "", yzMetin = "";
  const yzSor = async () => {
    if (!hazir) return;
    yzNot = "YZ okuyor…"; ciz();
    try {
      const r = await fetch("/api/plan", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ metin: yzMetin }) });
      if (!aktif()) return;
      if (r.status === 429 || r.status >= 500) throw new Error();
      const j = await r.json();
      if (!r.ok) throw new Error(j.hata || "HTTP " + r.status);
      engelli.fill(false);
      for (const [a, b] of j.musait_degil as [number, number][]) for (let h = a; h < b; h++) engelli[h % 24] = true;
      const yeni = (j.gorevler as { cihaz: string; sure_saat: number | null }[]).flatMap((g) => {
        const c = durum.cihazlar.find((x) => x.id === g.cihaz && x.ertelenebilir); if (!c) return [];
        const eski = gorevler.find((i) => i.cihaz.id === c.id);
        return [{ cihaz: c, baslangic: eski ? eski.baslangic : 19, sure: g.sure_saat ?? c.sure_saat }];
      });
      gorevler.splice(0, gorevler.length, ...yeni);
      yzNot = `YZ (${j.model}) ${yeni.length} işi ve müsait olmadığın saatleri tabloya çevirdi. Hesabı YZ değil, uygulama yapar. Listede olmayan işlerde "şu an düşündüğün saat" 19.00 varsayıldı.`;
    } catch {
      if (!aktif()) return;
      hazir = false; acik = false; yzNot = "";
    }
    ciz();
  };
  let sonImza = "";
  const ornekler = [
    "Çamaşır ve bulaşık makinesi çalışacak, ütü 1 saat. 8-17 okuldayım, 23'ten sonra uyurum.",
    "Arabayı 4 saat şarja takacağım, kurutma makinesi de çalışacak. Gece 1-7 uyuyorum.",
    "Akşam 18-20 antrenmandayım. Bulaşık makinesi ve süpürge bir ara çalışacak.",
  ];
  const IKON_GONDER = `<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M4 10h11M11 5l5 5-5 5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
  const IKON_SIL = `<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M6 6l8 8M14 6l-8 8" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>`;
  const yuzde = (h: number) => `${(h / 24) * 100}%`;
  const genislik = (bas: number, sure: number) => `${(Math.min(sure, 24 - bas) / 24) * 100}%`; // shortcut: gece yarısını aşan iş çizgide 24.00'te kesilir
  const ciz = () => {
    const isler = gorevler;
    const co2 = durum.tahmin ? v.yarin_tahmini.co2 : v.ortalama_saatlik.map(s => s.co2), mn = Math.min(...co2), mx = Math.max(...co2);
    const plan = planla(isler, engelli, co2);
    const kayit = oku(), g = bugun(), bugunku = kayit[g] || {};
    const toplamG = Object.values(kayit).flatMap((x) => Object.values(x)).reduce((a, b) => a + b.g, 0);
    const toplamP = Object.values(kayit).flatMap((x) => Object.values(x)).reduce((a, b) => a + b.puan, 0);
    const isaret = Object.values(kayit).reduce((a, x) => a + Object.keys(x).length, 0);
    const seri = ardisikGun(kayit);
    const rozetler = [["İlk Yeşil Saat", isaret >= 1], ["Yeşil Hafta", seri >= 7], ["1 kg CO₂e", toplamG >= 1000], ["10 kg CO₂e", toplamG >= 10000]] as const;
    const kazanc = plan.reduce((a, p) => a + p.kacinilan, 0);
    const imza = plan.map((p) => `${p.is.cihaz.id}${p.eski}${p.yeni}`).join("|");
    const oynat = imza !== sonImza; sonImza = imza;
    const okuyor = yzNot === "YZ okuyor…";
    const y0 = scrollY;
    el.innerHTML = `
      <section class="ekran pl"><div class="ic">
        <header class="pl-bas">
          <h1>Gününü planla</h1>
          <p class="buyuk">Bu örnek plan ${v.yarin_tahmini.tarih} tarihli tahmini kullanır. İşlerini ve müsait olmadığın saatleri girerek farklı başlangıçları karşılaştır.</p>
        </header>
        <div class="pl-izgara">
          <div class="pl-kur">
            <details class="pl-blok yz-sec" ${acik ? "open" : ""}>
              <summary>Gününü YZ ile anlat <span class="not">${hazir ? "" : "· Şu anda kapalı"}</span></summary>
              <fieldset ${hazir ? "" : "disabled"}>
              <div class="yz-kutu${okuyor ? " okuyor" : ""}">
                <textarea aria-label="Gününü anlat" id="yz-metin" rows="3" maxlength="500" placeholder="Örn: Çamaşır ve bulaşık makinesi çalışacak, ütü 1 saat. 8-17 okuldayım." ${okuyor ? "disabled" : ""}></textarea>
                <div class="yz-alt">
                  <span class="not">Kişisel bilgi yazma. YZ ile doldururken metin sunucuya ve etkinse harici YZ sağlayıcılarına gider. Elle giriş yapabilirsin.</span>
                  <button class="yz-gonder" id="yz-sor" ${okuyor ? "disabled" : ""}><span>${okuyor ? "YZ okuyor" : "YZ ile doldur"}</span>${IKON_GONDER}</button>
                </div>
              </div>
              <div class="ornek-satir" aria-label="Örnek cümleler">${ornekler.map((o, n) => `<button class="ornek" data-ornek="${n}">${o.split(".")[0]}</button>`).join("")}</div>
              </fieldset><p class="not pl-durum" role="status" aria-live="polite">${okuyor ? "" : yzNot.replace(/</g, "&lt;")}</p>
            </details>

            <div class="pl-blok">
              <div class="pl-baslik-satir"><span class="pl-baslik">İşler</span><button class="metin-dugme" id="g-evim">Evim'deki işleri al</button></div>
              <ul class="is-listesi">${gorevler.map((g, n) => `<li><span class="is-ad">${g.cihaz.ad}</span><span class="is-bilgi mono">${sa(g.baslangic)} · ${fmt(g.sure, 1)} sa</span><button class="ikon-dugme" data-sil="${n}" aria-label="${g.cihaz.ad} işini sil">${IKON_SIL}</button></li>`).join("") || `<li class="bos">Cihazını ve planladığın saati seç.</li>`}</ul>
              <div class="is-ekle">
                <label><span>İş</span><select id="g-cihaz">${durum.cihazlar.filter((c) => c.ertelenebilir).map((c) => `<option value="${c.id}">${c.ad}</option>`).join("")}</select></label>
                <label><span>Düşündüğün saat</span><select id="g-saat">${Array.from({ length: 24 }, (_, h) => `<option value="${h}" ${h === 19 ? "selected" : ""}>${sa(h)}</option>`).join("")}</select></label>
                <button class="eylem" id="g-ekle">Ekle</button>
              </div>
            </div>

            <div class="pl-blok">
              <div class="pl-baslik-satir"><span class="pl-baslik">Müsait olmadığın saatler</span><span class="etiket-sentetik">${durum.tahmin ? v.yarin_tahmini.tarih + " tahmini" : "Genel ortalama"}</span></div>
              <div class="saat-serit" role="group" aria-label="Müsait olmadığın saatler, dokununca işaretlenir">${engelli.map((e, h) => `<button class="saat-hucre" data-h="${h}" aria-pressed="${e}" aria-label="${sa(h)}${e ? ", müsait değil" : ""}" style="--renk:${co2Renk(co2[h], mn, mx)}"><span>${String(h).padStart(2, "0")}</span></button>`).join("")}</div>
              <p class="not">Renk: örnek günün (${v.yarin_tahmini.tarih}) saatlik CO₂e tahmini, yeşil en temiz. İşaretlediğin saatlere iş konmaz.</p>
            </div>
          </div>

          <aside class="pl-sonuc" aria-live="polite">
            <p class="pl-baslik">Plan</p>
            ${plan.length ? `<p class="pl-kazanc"><span class="mono">${fmt(Math.abs(kazanc), 1)}</span> g CO₂e <span>günde ${kazanc < 0 ? "daha fazla" : "daha az"}</span></p>` : ""}
            <ol class="plan-satirlari">${plan.map((p, n) => { const k = `${p.is.cihaz.id}-${n}`; const ayni = p.yeni === p.eski; return `
              <li class="plan-satir${p.yerlesti ? "" : " yerlesmedi"}">
                <div class="ps-ust"><span class="is-ad">${p.is.cihaz.ad}</span>
                  <span class="ps-saat mono">${p.yerlesti ? (ayni ? `${sa(p.eski)} <em>zaten iyi</em>` : `<s>${sa(p.eski)}</s> → <b>${sa(p.yeni)}</b>`) : "Müsait saat yok"}</span></div>
                <div class="ps-cizgi" aria-hidden="true">
                  <span class="ps-eski" style="left:${yuzde(p.eski)};width:${genislik(p.eski, p.is.sure)}"></span>
                  ${p.yerlesti ? `<span class="ps-yeni${oynat && !ayni ? " kay" : ""}" style="left:${yuzde(p.yeni)};width:${genislik(p.yeni, p.is.sure)};--bas:${yuzde(p.eski)}"></span>` : ""}
                </div>
                <div class="ps-alt"><span class="mono">${p.kacinilan>0?"−":p.kacinilan<0?"+":""}${fmt(Math.abs(p.kacinilan), 1)} g CO₂e</span>
                  <label class="yaptim"><input type="checkbox" data-k="${k}" data-g="${Math.max(0,p.kacinilan)}" ${bugunku[k] ? "checked" : ""} ${p.yerlesti ? "" : "disabled"}> Yaptım</label></div>
              </li>`; }).join("") || `<li class="bos">İş eklediğinde önerilen saatleri ve tahmini CO₂e farkını burada göreceksin.</li>`}</ol>
            <div class="ps-eksen mono" aria-hidden="true" ${plan.length ? "" : "hidden"}><span>00</span><span>06</span><span>12</span><span>18</span><span>24</span></div>
            <p class="not">Cihaz güçleri tahmini değerlerdir (kaynak: takım notu, doğrulanmadı). Hesabı YZ değil, uygulama yapar. Puan = tahmini fark (g) ÷ 10, en az 1; bir iş günde bir kez puan verir.</p>
          </aside>
        </div>
      </div></section>
      <section class="ekran sakin pl-puan"><div class="ic">
        <div class="puan-izgara">
          <div><p class="pl-baslik">Puanın</p><p class="puan-sayi mono">${fmt(toplamP)}</p></div>
          <div><p class="pl-baslik">Tahmini CO₂e farkı</p><p class="puan-sayi mono">${fmt(toplamG, 1)} <small>g</small></p></div>
          <div><p class="pl-baslik">Seri</p><p class="puan-sayi mono">${seri} <small>gün</small></p></div>
        </div>
        <p class="not">Puan için kaçındığın CO₂ miktarını gram cinsinden 10’a bölüp yuvarlıyoruz. Tamamlanan her iş en az 1 puan kazandırır.</p>
        <div class="rozetler">${rozetler.map(([a, ok]) => `<span class="rozet ${ok ? "acik" : ""}">${a}</span>`).join("")}</div>
        <p class="not">"Yaptım" işareti senin beyanındır, uygulama doğrulayamaz. Rozetler "kendi beyanı"dır. Puanlar yalnızca bu tarayıcıda durur.</p>
        <button class="eylem ikincil" id="sifirla">Sıfırla</button>
      </div></section>`;
    sayfa = el.querySelector(".pl");
    const yz = el.querySelector<HTMLDetailsElement>(".yz-sec")!;
    yz.ontoggle = () => { if(yz.isConnected) acik = yz.open; };
    scrollTo({ top: y0, behavior: "instant" as ScrollBehavior });
    el.querySelector<HTMLButtonElement>("#g-ekle")!.onclick = () => {
      const c = durum.cihazlar.find((x) => x.id === el.querySelector<HTMLSelectElement>("#g-cihaz")!.value) as Cihaz;
      if (c) { gorevler.push({ cihaz: c, baslangic: +el.querySelector<HTMLSelectElement>("#g-saat")!.value, sure: c.sure_saat }); ciz(); }
    };
    el.querySelector<HTMLButtonElement>("#g-evim")!.onclick = () => {
      if (!durum.profil) profilYukle("aile");
      gorevler.splice(0, gorevler.length, ...durum.isler.filter((i) => i.cihaz.ertelenebilir)); ciz();
    };
    el.querySelectorAll<HTMLButtonElement>("[data-sil]").forEach((b) => (b.onclick = () => { gorevler.splice(+b.dataset.sil!, 1); ciz(); }));
    el.querySelectorAll<HTMLButtonElement>("[data-h]").forEach((c) => (c.onclick = () => { engelli[+c.dataset.h!] = !engelli[+c.dataset.h!]; ciz(); el.querySelector<HTMLButtonElement>(`[data-h="${c.dataset.h}"]`)!.focus({preventScroll:true}); }));
    el.querySelectorAll<HTMLInputElement>("[data-k]").forEach((c) => (c.onchange = () => {
      const k2 = oku(); k2[g] = k2[g] || {};
      if (c.checked) k2[g][c.dataset.k!] = { g: +c.dataset.g!, puan: puan(+c.dataset.g!) };
      else delete k2[g][c.dataset.k!];
      yaz(k2); ciz();
    }));
    const kutu = el.querySelector<HTMLTextAreaElement>("#yz-metin")!;
    kutu.value = yzMetin; kutu.oninput = () => (yzMetin = kutu.value);
    kutu.onkeydown = (e) => { if (e.key === "Enter" && (e.ctrlKey || e.metaKey) && yzMetin.trim()) yzSor(); };
    el.querySelectorAll<HTMLButtonElement>("[data-ornek]").forEach((b) => (b.onclick = () => { yzMetin = ornekler[+b.dataset.ornek!]; kutu.value = yzMetin; kutu.focus(); }));
    el.querySelector<HTMLButtonElement>("#yz-sor")!.onclick = () => { if (yzMetin.trim()) yzSor(); else kutu.focus(); };
    el.querySelector<HTMLButtonElement>("#sifirla")!.onclick = () => { localStorage.removeItem(ANAHTAR); ciz(); };
  };
  ciz();
  fetch("/api/durum", {cache:"no-store"})
    .then(r => r.ok && r.headers.get("content-type")?.includes("application/json") ? r.json() : null)
    .then(d => {
      if (!aktif() || !d?.hazir) return;
      hazir = true;
      el.querySelector("fieldset")!.disabled = false;
      el.querySelector(".yz-sec summary span")!.textContent = "";
    }).catch(() => { /* Elle planlama her zaman kullanılabilir. */ });
}
