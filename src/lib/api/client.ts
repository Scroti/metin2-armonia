import type {
  ApiResult,
  LoginRequest,
  LoginResponse,
  RankingCategory,
  RankingResponse,
  RegisterRequest,
  RegisterResponse,
} from "./types";

async function postJson<T>(
  path: string,
  body: unknown
): Promise<ApiResult<T>> {
  const res = await fetch(path, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
  return res.json() as Promise<ApiResult<T>>;
}

async function getJson<T>(path: string): Promise<ApiResult<T>> {
  const res = await fetch(path, { cache: "no-store" });
  return res.json() as Promise<ApiResult<T>>;
}

export const api = {
  register(body: RegisterRequest) {
    return postJson<RegisterResponse>("/api/auth/register", body);
  },
  login(body: LoginRequest) {
    return postJson<LoginResponse>("/api/auth/login", body);
  },
  ranking(category: RankingCategory = "level") {
    return getJson<RankingResponse>(`/api/ranking?category=${category}`);
  },
};
