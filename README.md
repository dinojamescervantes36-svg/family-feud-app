# Team Feud — Company Team Building Game

A complete Next.js app implementing a Family-Feud-style team building game with **3 full game sets**, a Fast Money bonus round, live scoring, strikes/steal tracking, and host scripts.

## Run it

```bash
npm install
npm run dev
```

Open http://localhost:3000

## What's inside

- `data/gameData.ts` — all 3 game sets (10 questions each, 6–8 ranked answers per question summing to ~100 pts), 5 Fast Money questions per set, host notes, prizes, icebreaker script, closing remarks, and tie-breaker question.
- `components/GameBoard.tsx` — click-to-reveal answer board with strike counters (per team), steal marker, and round-point multiplier (×1 / ×2 / ×3).
- `components/FastMoney.tsx` — Fast Money round UI with per-question, per-player scoring and a live 200-point Grand Prize tracker.
- `components/Scoreboard.tsx` — editable team names + running score toward the 300-point win threshold.
- `components/HostMaterials.tsx` — icebreaker script, closing remarks, host notes, suggested prizes, tie-breaker.
- `app/page.tsx` — ties it all together: pick a set, then Play / Fast Money / Host Materials / Official Rules.

## Customizing

- Edit `data/gameData.ts` to swap in your own questions, points, or company-specific prizes.
- Tailwind theme colors (navy/gold/ember) live in `tailwind.config.js` under `feud`.
