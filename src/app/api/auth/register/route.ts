import { registerUser } from "@/lib/api/services/auth";
import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const result = await registerUser(body);
    if (result.ok) {
      return NextResponse.json(result, { status: 201 });
    }
    const status =
      result.code === "VALIDATION_ERROR"
        ? 400
        : result.code === "USERNAME_TAKEN"
          ? 409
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
