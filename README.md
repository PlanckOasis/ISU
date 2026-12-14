# ISU

> 📌 **Hackathon bağlamı → [HACKATHON_BAGLAM.md](HACKATHON_BAGLAM.md)**  
> Saatler, teslim (16.00), temalar, veri setleri, mimari, puanlama ve YZ kuralları tek dosyada. İşe başlamadan önce okuyun.

Hackathon ürünü. **Repo şimdilik gizli; teslimden önce public yapılacak.**

## Ekip
- @PlanckOasis
- @mhdkr2012-ai

## Çalışma düzeni
1. Her iş için bir issue aç (şablonlar hazır).
2. `main`'den dal aç: `feat/kisa-ad`, `fix/kisa-ad`, `docs/kisa-ad`.
3. Küçük commit'ler at, PR aç, diğer kişi baksın, **squash merge**.
4. `main` her zaman çalışır durumda kalsın (demo buradan yapılır).

## Kurulum
_Teknoloji seçilince doldurulacak._

## Klasörler
- `docs/sartname/` — Uygulama Şartnamesi (09.11.2026); çelişkide esas belge
- `docs/prompt_gunlugu.md` — tüm promptların ham kaydı (Claude Code'da otomatik)
- `docs/veri_kaynaklari.md` — Veri Kaynakları Listesi (teslim)
- `PROMPT_BOOK.md` — Prompt Book + YZ Kullanım Beyanı (teslim)
- `AGENTS.md` / `CLAUDE.md` — YZ ajanlarına kurallar
- `tools/iklim-hackathon-mcp.mjs` — hackathon bilgi MCP'si (`.mcp.json` ile Claude Code'da otomatik açılır)

## Public yapmadan önce
- [ ] Gizli anahtar / `.env` repoda yok (`git log -p | grep -i key` kontrol)
- [ ] README kurulum + demo adımları tamam
- [ ] LICENSE eklendi
- [ ] Ekran görüntüsü / demo videosu linki
