import { fmt, sa, co2Renk, reduce } from "./ortak";

const M = 270, R1 = 224, R0 = 148, GAP = 2;
const pt = (r: number, a: number) => [M + r * Math.cos(a), M + r * Math.sin(a)];
const rad = (d: number) => (d * Math.PI) / 180;

function dilimYolu(h: number) {
  const a0 = rad(h * 15 - 90 + GAP / 2), a1 = rad((h + 1) * 15 - 90 - GAP / 2);
  const [x0, y0] = pt(R1, a0), [x1, y1] = pt(R1, a1), [x2, y2] = pt(R0, a1), [x3, y3] = pt(R0, a0);
  return `M${x0},${y0} A${R1},${R1} 0 0 1 ${x1},${y1} L${x2},${y2} A${R0},${R0} 0 0 0 ${x3},${y3}Z`;
}

function kivilcimSac(kap: HTMLElement, x: number, y: number) {
  if (reduce()) return;
  for (let i = 0; i < 8; i++) {
    const dot = document.createElement("i");
    dot.className = "kivilcim";
    dot.style.left = `${x}px`;
    dot.style.top = `${y}px`;
    kap.append(dot);
    const a = (Math.PI * 2 * i) / 8 + Math.random() * 0.4;
    const dist = 26 + Math.random() * 34;
    dot.animate(
      [
        { transform: "translate(-50%,-50%) scale(1)", opacity: 0.95 },
        { transform: `translate(calc(-50% + ${Math.cos(a) * dist}px), calc(-50% + ${Math.sin(a) * dist}px)) scale(0)`, opacity: 0 },
      ],
      { duration: 540, easing: "cubic-bezier(.16,1,.3,1)" },
    ).onfinish = () => dot.remove();
  }
}

export interface KadranDurum {
  co2: number[];
  yesil: number[];
  yesilSaatler: number[];
}

export function kadranCiz(el: HTMLElement, d: KadranDurum) {
  const mn = Math.min(...d.co2), mx = Math.max(...d.co2), simdi = new Date().getHours();
  const ys = new Set(d.yesilSaatler);
  const aralik = `${sa(Math.min(...d.yesilSaatler))}–${sa(Math.max(...d.yesilSaatler) + 1)}`;
  const etiket = [0, 3, 6, 9, 12, 15, 18, 21]
    .map((h) => {
      const [x, y] = pt(R1 + 22, rad(h * 15 - 90 + 7.5));
      return `<text x="${x}" y="${y}" text-anchor="middle" dominant-baseline="middle">${String(h).padStart(2, "0")}</text>`;
    })
    .join("");
  const [sx, sy] = pt(R0 - 16, rad(simdi * 15 - 90 + 7.5));
  const enTemiz = Math.min(...d.co2);
  const enTemizSaat = d.co2.indexOf(enTemiz);

  el.innerHTML = `<svg viewBox="0 0 540 540" role="group" aria-label="24 saatlik CO₂ kadranı">
    <circle cx="${M}" cy="${M}" r="${R1 + 10}" fill="none" stroke="rgba(238,243,240,0.08)" stroke-dasharray="2 6" />
    <circle cx="${M}" cy="${M}" r="${R0 - 6}" fill="none" stroke="rgba(238,243,240,0.10)" />
    <g class="kadran-tarayici" id="k-tarayici" style="transform: rotate(${enTemizSaat * 15 + 7.5}deg)">
      <line x1="${M}" y1="${M - R0 + 10}" x2="${M}" y2="${M - R1 - 12}" stroke="#00E58F" stroke-width="2" stroke-linecap="round" />
      <circle cx="${M}" cy="${M - R1 - 12}" r="3.5" fill="#00E58F" />
    </g>
    ${d.co2
      .map(
        (c, h) =>
          `<path class="dilim ${ys.has(h) ? "yesil-saat" : ""}" d="${dilimYolu(h)}" fill="${co2Renk(c, mn, mx)}" tabindex="0" data-h="${h}" data-imlec="${sa(h)}" role="img" aria-label="${sa(h)}: ${fmt(c)} gram CO₂ kWh başına, yüzde ${fmt(d.yesil[h] * 100)} yenilenebilir"/>`,
      )
      .join("")}
    ${etiket}
    <circle cx="${sx}" cy="${sy}" r="4.5" fill="#EEF3F0" />
    <text x="${sx}" y="${sy + 16}" text-anchor="middle" class="simdi">ŞİMDİ</text>
    <g class="orta" text-anchor="middle">
      <text class="orta-alt2" x="${M}" y="${M - 42}">EN YEŞİL PENCERE</text>
      <text class="orta-saat" x="${M}" y="${M + 6}">${aralik}</text>
      <text class="orta-alt" x="${M}" y="${M + 34}">${fmt(enTemiz)} g CO₂/kWh</text>
      <text class="orta-alt2" x="${M}" y="${M + 58}">SAAT TARAMAK İÇİN GEZDİR</text>
    </g>
  </svg>`;

  const orta = el.querySelector<SVGGElement>(".orta")!;
  const tarayici = el.querySelector<SVGGElement>("#k-tarayici")!;
  const varsayilan = orta.innerHTML;
  let sonYesil = -1;

  const goster = (h: number, e?: MouseEvent) => {
    tarayici.style.transform = `rotate(${h * 15 + 7.5}deg)`;
    el.querySelectorAll(".dilim").forEach((dEl) => dEl.classList.toggle("aktif", +(dEl as HTMLElement).dataset.h! === h));
    const yesilMi = ys.has(h);
    orta.innerHTML = `<text class="orta-alt2" x="${M}" y="${M - 42}">${yesilMi ? "● YEŞİL SAAT" : "SAAT DİLİMİ"}</text>
      <text class="orta-saat" x="${M}" y="${M + 6}">${sa(h)}</text>
      <text class="orta-alt" x="${M}" y="${M + 34}">${fmt(d.co2[h])} g CO₂/kWh</text>
      <text class="orta-alt2" x="${M}" y="${M + 58}">%${fmt(d.yesil[h] * 100)} YENİLENEBİLİR</text>`;
    if (yesilMi && sonYesil !== h && e) {
      sonYesil = h;
      const r = el.getBoundingClientRect();
      kivilcimSac(el, e.clientX - r.left, e.clientY - r.top);
    }
  };

  const sifirla = () => {
    sonYesil = -1;
    tarayici.style.transform = `rotate(${enTemizSaat * 15 + 7.5}deg)`;
    el.querySelectorAll(".dilim").forEach((dEl) => dEl.classList.remove("aktif"));
    orta.innerHTML = varsayilan;
  };

  el.querySelectorAll<SVGPathElement>(".dilim").forEach((p) => {
    const h = +p.dataset.h!;
    p.addEventListener("mouseenter", (e) => goster(h, e));
    p.addEventListener("focus", () => goster(h));
    p.addEventListener("click", (e) => goster(h, e));
    p.addEventListener("mouseleave", sifirla);
    p.addEventListener("blur", sifirla);
  });
}
