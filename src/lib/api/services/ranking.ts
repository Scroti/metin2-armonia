import { isApiMock, isDatabaseConfigured } from "../env";
import { mockRankingPlayers } from "../mock-data";
import type { ApiResult, RankingCategory, RankingResponse } from "../types";

export async function getRanking(
  category: RankingCategory = "level"
): Promise<ApiResult<RankingResponse>> {
  void category; // Faza 2: query diferit per categorie
  if (isApiMock()) {
    return {
      ok: true,
      data: {
        players: mockRankingPlayers,
        updatedAt: new Date().toISOString(),
      },
      mock: true,
    };
  }

  if (!isDatabaseConfigured()) {
    return {
      ok: false,
      error: "Ranking indisponibil momentan.",
      code: "SERVICE_UNAVAILABLE",
    };
  }

  // Faza 2: SELECT FROM player ORDER BY level DESC
  return {
    ok: false,
    error: "Backend MySQL: implementare în curs.",
    code: "SERVICE_UNAVAILABLE",
  };
}
