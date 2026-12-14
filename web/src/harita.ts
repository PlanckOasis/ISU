import { reduce } from "./ortak";

/** 81 il koordinatları (Anticore harita.js il ağı, Yeşil Saat enerji dalgası için uyarlandı). */
const ILLER: [string, number, number, number][] = [
  ["İstanbul",41.01,28.98,5],["Ankara",39.93,32.86,4],["İzmir",38.42,27.14,4],["Bursa",40.19,29.06,3],
  ["Antalya",36.89,30.71,3],["Adana",37.0,35.32,3],["Konya",37.87,32.48,3],["Gaziantep",37.07,37.38,3],
  ["Şanlıurfa",37.16,38.79,2],["Diyarbakır",37.91,40.24,2],["Kayseri",38.73,35.49,2],["Samsun",41.29,36.33,2],
  ["Trabzon",41.0,39.72,2],["Erzurum",39.9,41.27,1],["Van",38.5,43.38,2],["Malatya",38.35,38.31,1],
  ["Eskişehir",39.78,30.52,2],["Denizli",37.78,29.09,2],["Mersin",36.81,34.64,2],["Sivas",39.75,37.02,1],
  ["Hatay",36.2,36.16,2],["Kocaeli",40.77,29.92,2],["Tekirdağ",40.98,27.51,1],["Edirne",41.68,26.56,1],
  ["Çanakkale",40.15,26.41,1],["Balıkesir",39.65,27.88,1],["Muğla",37.22,28.36,1],["Afyonkarahisar",38.76,30.54,1],
  ["Zonguldak",41.45,31.79,1],["Kastamonu",41.38,33.78,1],["Sinop",42.03,35.15,1],["Ordu",40.98,37.88,1],
  ["Rize",41.02,40.52,1],["Kars",40.6,43.1,1],["Ağrı",39.72,43.05,1],["Batman",37.88,41.13,1],
  ["Mardin",37.31,40.74,1],["Elazığ",38.67,39.22,1],["Erzincan",39.75,39.49,1],["Tokat",40.31,36.55,1],
  ["Çorum",40.55,34.95,1],["Kırıkkale",39.85,33.51,1],["Aksaray",38.37,34.03,1],["Isparta",37.76,30.55,1],
  ["Kahramanmaraş",37.58,36.94,1],["Adıyaman",37.76,38.28,1],["Bitlis",38.4,42.11,1],["Hakkari",37.57,43.74,1],
  ["Şırnak",37.52,42.46,1],["Siirt",37.93,41.94,1],["Muş",38.74,41.49,1],["Bolu",40.73,31.61,1],
  ["Düzce",40.84,31.16,1],["Sakarya",40.69,30.43,1],["Yozgat",39.82,34.8,1],["Nevşehir",38.62,34.71,1],
  ["Niğde",37.97,34.68,1],["Karaman",37.18,33.22,1],["Burdur",37.72,30.29,1],["Uşak",38.68,29.4,1],
  ["Kütahya",39.42,29.98,1],["Manisa",38.61,27.43,1],["Aydın",37.85,27.84,1],["Bilecik",40.14,29.98,1],
  ["Karabük",41.2,32.62,1],["Bartın",41.64,32.34,1],["Amasya",40.65,35.83,1],["Giresun",40.91,38.39,1],
  ["Gümüşhane",40.46,39.48,1],["Artvin",41.18,41.82,1],["Ardahan",41.11,42.7,1],["Iğdır",39.92,44.04,1],
  ["Bingöl",38.88,40.5,1],["Tunceli",39.11,39.55,1],["Kilis",36.72,37.12,1],["Osmaniye",37.07,36.25,1],
  ["Kırşehir",39.15,34.16,1],["Çankırı",40.6,33.62,1],["Kırklareli",41.73,27.22,1],["Yalova",40.65,29.27,1],
  ["Bayburt",40.26,40.22,1],
];
const ETIKETLI = new Set(["İstanbul", "Ankara", "İzmir", "Antalya", "Diyarbakır", "Trabzon", "Van"]);

interface Nokta { x: number; y: number; faz: number; esik: number }
interface Sehir { ad: string; x: number; y: number }

export function trHaritaKur(tuval: HTMLCanvasElement) {
  const ctx = tuval.getContext("2d");
  if (!ctx) return { guncelle: () => {}, temizle: () => {} };

  let noktalar: Nokta[] = [];
  let sehirler: Sehir[] = [];
  let W = 0, H = 0, saat = 0, oran = 0.1, yesil = false, gorunur = true, raf = 0;

  const kur = () => {
    const r = tuval.getBoundingClientRect();
    if (!r.width || !r.height) return;
    const dpr = Math.min(2, devicePixelRatio || 1);
    W = r.width; H = r.height;
    tuval.width = Math.round(W * dpr);
    tuval.height = Math.round(H * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const padX = 14, padY = 18;
    const ko = Math.cos((39 * Math.PI) / 180);
    const bg = (45 - 25.6) * ko, ey = 42.3 - 35.8;
    const sc = Math.min((W - padX * 2) / bg, (H - padY * 2) / ey);
    const ox = (W - bg * sc) / 2, oy = (H - ey * sc) / 2;
    const proj = (e: number, b: number): [number, number] => [ox + (b - 25.6) * ko * sc, oy + (42.3 - e) * sc];

    let seed = 1412;
    const rnd = () => ((seed = (seed * 16807) % 2147483647) - 1) / 2147483646;
    noktalar = [];
    sehirler = [];
    for (const [ad, e, b, agirlik] of ILLER) {
      const [x, y] = proj(e, b);
      sehirler.push({ ad, x, y });
      const adet = 7 + agirlik * 4;
      const yay = sc * (0.28 + agirlik * 0.06);
      for (let i = 0; i < adet; i++) {
        const a = rnd() * Math.PI * 2;
        const dist = Math.pow(rnd(), 0.72) * yay;
        noktalar.push({
          x: x + Math.cos(a) * dist,
          y: y + Math.sin(a) * dist * 0.8,
          faz: rnd() * Math.PI * 2,
          esik: rnd(),
        });
      }
    }
  };

  const ciz = (t: number) => {
    if (!W || !H) return;
    ctx.clearRect(0, 0, W, H);
    const nabiz = (t * 0.0022) % 1;
    const ank = sehirler[1] ?? sehirler[0];

    // Şebeke ana hatları (büyük merkezler arası enerji transfer arkları)
    const hublar = sehirler.slice(0, 7);
    if (hublar.length >= 4) {
      ctx.lineWidth = 1;
      ctx.strokeStyle = yesil ? "rgba(0, 229, 143, 0.22)" : "rgba(143, 163, 154, 0.14)";
      ctx.beginPath();
      for (let i = 0; i < hublar.length - 1; i++) {
        ctx.moveTo(hublar[0].x, hublar[0].y);
        ctx.lineTo(hublar[i + 1].x, hublar[i + 1].y);
        if (i + 2 < hublar.length) {
          ctx.moveTo(hublar[1].x, hublar[1].y);
          ctx.lineTo(hublar[i + 2].x, hublar[i + 2].y);
        }
      }
      ctx.stroke();
    }

    // Yayılan temiz şebeke halkası (yeşil saatlerde ya da benimseme yüksekken)
    if (ank && (yesil || oran > 0.05)) {
      const rMax = Math.max(W, H) * 0.68;
      const r = nabiz * rMax;
      ctx.strokeStyle = yesil
        ? `rgba(0, 229, 143, ${(1 - nabiz) * 0.45})`
        : `rgba(245, 158, 11, ${(1 - nabiz) * 0.24})`;
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.arc(ank.x, ank.y, r, 0, Math.PI * 2);
      ctx.stroke();
    }

    for (const n of noktalar) {
      const benimsenmis = n.esik <= oran;
      const parlama = 0.55 + 0.45 * Math.sin(t * 0.003 + n.faz);
      let renk: string;
      if (benimsenmis && yesil) {
        renk = `rgba(0, 229, 143, ${0.55 + parlama * 0.45})`;
      } else if (benimsenmis) {
        renk = `rgba(0, 229, 143, ${0.35 + parlama * 0.4})`;
      } else if (saat >= 17 && saat <= 22) {
        renk = `rgba(239, 83, 71, ${0.32 + parlama * 0.45})`;
      } else {
        renk = `rgba(165, 190, 178, ${0.26 + parlama * 0.3})`;
      }
      ctx.fillStyle = renk;
      const boy = benimsenmis ? (yesil ? 3.1 : 2.5) : 2.1;
      ctx.fillRect(n.x - boy / 2, n.y - boy / 2, boy, boy);
    }

    ctx.font = '600 10px "SF Mono", "JetBrains Mono Variable", monospace';
    ctx.fillStyle = "rgba(238, 243, 240, 0.72)";
    for (const s of sehirler) {
      if (ETIKETLI.has(s.ad)) {
        ctx.beginPath();
        ctx.arc(s.x, s.y, 2.5, 0, Math.PI * 2);
        ctx.fillStyle = yesil ? "#00E58F" : "#EEF3F0";
        ctx.fill();
        ctx.fillStyle = "rgba(238, 243, 240, 0.74)";
        ctx.fillText(s.ad, s.x + 6, s.y - 4);
      }
    }
  };

  const dongu = (t: number) => {
    raf = 0;
    ciz(t);
    if (gorunur && !reduce()) raf = requestAnimationFrame(dongu);
  };

  kur();
  const io = new IntersectionObserver((k) => {
    gorunur = k[0].isIntersecting;
    if (gorunur && !raf && !reduce()) raf = requestAnimationFrame(dongu);
  });
  io.observe(tuval);
  const onResize = () => { kur(); ciz(performance.now()); };
  addEventListener("resize", onResize);
  if (reduce()) ciz(0);
  else raf = requestAnimationFrame(dongu);

  return {
    guncelle(yeniSaat: number, yeniOran: number, yesilMi: boolean) {
      saat = yeniSaat;
      oran = yeniOran;
      yesil = yesilMi;
      if (reduce()) ciz(0);
    },
    temizle() {
      if (raf) cancelAnimationFrame(raf);
      io.disconnect();
      removeEventListener("resize", onResize);
    },
  };
}
