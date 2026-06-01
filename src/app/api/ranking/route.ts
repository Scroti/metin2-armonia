import { getRanking } from "@/lib/api/services/ranking";
import type { RankingCategory } from "@/lib/api/types";
import { NextResponse } from "next/server";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const category = (searchParams.get("category") || "level") as RankingCategory;
  const valid: RankingCategory[] = ["level", "playtime"];
  const cat = valid.includes(category) ? category : "level";

  try {
    const result = await getRanking(cat);
    const status = result.ok ? 200 : 503;
    return NextResponse.json(result, { status });
  } catch {
    return NextResponse.json(
      {
        ok: false,
        error: "Eroare la încărcarea ranking-ului.",
        code: "INTERNAL_ERROR" as const,
      },
      { status: 500 }
    );
  }
}
