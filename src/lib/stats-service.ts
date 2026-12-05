import type { GameStats } from "@/lib/types";
import { fetchRawStats } from "@/lib/github/fetcher";
import { buildGameStats } from "@/lib/rpg/engine";
import { getCachedStats, setCachedStats } from "@/lib/cache";
import { publicToken } from "@/lib/github/client";
import { recordLeader } from "@/lib/leaderboard";

export async function getStats(login: string): Promise<GameStats> {
  const cached = await getCachedStats(login);
  if (cached) {
    void recordLeader(cached);
    return cached;
  }

  const raw = await fetchRawStats(login, publicToken());
  const stats = buildGameStats(raw);
  await setCachedStats(login, stats);
  void recordLeader(stats);
  return stats;
}
