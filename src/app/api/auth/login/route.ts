import { loginUser } from "@/lib/api/services/auth";
import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const result = await loginUser(body);
    const status = result.ok
      ? 200
      : result.code === "VALIDATION_ERROR"
        ? 400
        : result.code === "INVALID_CREDENTIALS"
          ? 401
          : 503;
    return NextResponse.json(result, { status });
  } catch {
    return NextResponse.json(
      {
        ok: false,
        error: "Cerere invalidă.",
        code: "INTERNAL_ERROR" as const,
      },
      { status: 500 }
    );
  }
}
