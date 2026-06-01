export type ApiErrorCode =
  | "VALIDATION_ERROR"
  | "USERNAME_TAKEN"
  | "INVALID_CREDENTIALS"
  | "SERVICE_UNAVAILABLE"
  | "INTERNAL_ERROR";

export type ApiSuccess<T> = {
  ok: true;
  data: T;
  mock?: boolean;
  message?: string;
};

export type ApiFailure = {
  ok: false;
  error: string;
  code: ApiErrorCode;
};

export type ApiResult<T> = ApiSuccess<T> | ApiFailure;

export type RegisterRequest = {
  username: string;
  password: string;
  passwordConfirm: string;
  email?: string;
  acceptTerms: boolean;
};

export type RegisterResponse = {
  username: string;
};

export type LoginRequest = {
  username: string;
  password: string;
};

export type LoginResponse = {
  username: string;
};

export type RankingEntry = {
  rank: number;
  name: string;
  level: number;
  empire: "Shinsoo" | "Chunjo" | "Jinno";
  job: string;
  guild?: string;
};

export type RankingResponse = {
  players: RankingEntry[];
  updatedAt: string;
};

export type RankingCategory = "level" | "playtime";
