import { Chart, registerables } from "chart.js";
Chart.register(...registerables);

const MONO = '"SF Mono", "JetBrains Mono Variable", "JetBrains Mono", ui-monospace, monospace';
Chart.defaults.font.family = MONO;
Chart.defaults.font.size = 11;
Chart.defaults.color = "#4D5E57";
Chart.defaults.borderColor = "rgba(10, 15, 13, 0.10)";

export const SAATLER = Array.from({ length: 24 }, (_, h) => String(h).padStart(2, "0") + ":00");
export const sa = (h: number) => String(h % 24).padStart(2, "0") + ":00";
export const fmt = (n: number, d = 0) => n.toLocaleString("tr-TR", { maximumFractionDigits: d, minimumFractionDigits: d });

export const YESIL = "#00E58F";
export const YESIL_KOYU = "#058C5A";
export const SICAK = "#F59E0B";
export const KIZIL = "#EF5347";
export const GRI = "#4D5E57";
export const MENEKSE = "#6379E6";

export const reduce = () => matchMedia("(prefers-reduced-motion: reduce)").matches;

const acik: Chart[] = [];
export function temizleGrafikler() {
  while (acik.length) acik.pop()!.destroy();
}

export function grafik(canvas: HTMLCanvasElement, cfg: any, koyu = false) {
  const cizgi = koyu ? "rgba(238, 243, 240, 0.10)" : "rgba(10, 15, 13, 0.09)";
  const yazi = koyu ? "#8FA39A" : "#4D5E57";
  const opts = cfg.options ?? {};
  const scales = opts.scales
    ? Object.fromEntries(
        Object.entries(opts.scales).map(([k, s]: [string, any]) => [
          k,
          {
            ...s,
            ticks: { color: yazi, font: { family: MONO, size: 10 }, ...(s.ticks ?? {}) },
            title: s.title ? { ...s.title, color: yazi, font: { family: MONO, size: 10 } } : undefined,
            grid: { color: cizgi, ...(s.grid ?? {}) },
          },
        ]),
      )
    : undefined;

  const c = new Chart(canvas, {
    ...cfg,
    options: {
      responsive: true,
      maintainAspectRatio: false,
      animation: reduce() ? false : { duration: 750, easing: "easeOutQuart" },
      plugins: {
        legend: { labels: { color: yazi, font: { family: MONO, size: 11 }, boxWidth: 10, usePointStyle: true } },
        tooltip: {
          backgroundColor: "#070A09",
          titleColor: "#00E58F",
          bodyColor: "#EEF3F0",
          borderColor: "rgba(0, 229, 143, 0.35)",
          borderWidth: 1,
          titleFont: { family: MONO, size: 11 },
          bodyFont: { family: MONO, size: 12 },
        },
        ...(opts.plugins ?? {}),
      },
      ...opts,
      scales,
    },
  });
  acik.push(c);
  return c;
}

const hexRgb = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
export function co2Renk(c: number, mn: number, mx: number) {
  const t = Math.min(1, Math.max(0, (c - mn) / (mx - mn || 1)));
  const [a, b, u] = t < 0.5 ? [YESIL, SICAK, t * 2] : [SICAK, KIZIL, (t - 0.5) * 2];
  const A = hexRgb(a), B = hexRgb(b);
  return `rgb(${A.map((x, i) => Math.round(x + (B[i] - x) * u)).join(",")})`;
}
