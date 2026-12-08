// The Daily Solana Research Formula — make.fun entry.
// Deterministic: writes the same entry.txt on every run.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY = `06:55 UTC cron. 1) INGEST: CoinGecko SOL/USD+vol, Helius DAS transfers, Birdeye DEX volume, Santiment social volume, Dune solana.transactions; Helius webhooks, rest cached 60s, 10 RPS cap. 2) SCORE 0-100: price vs 20d VWAP ±3%, volume z>2, new wallets +15% WoW, funding <-0.05%/>0.1%; Claude drafts 5-line brief. 3) ALERT if score>=70 or any z>3: Telegram @SolDesk + Slack #sol-alerts, 1 thread/token; dedupe token+signal+day in Redis 24h TTL, 6h cooldown. 4) LOG every run to Postgres; missing feed->retry 3x 60s backoff, then page on-call, never silent. Quiet Sunday: same loop, thresholds halved.`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
console.log(`wrote /output/entry.txt (${[...ENTRY].length} chars)`);
