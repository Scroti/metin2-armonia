import { isApiMock, isDatabaseConfigured } from "../env";
import { mockAccountStore } from "../mock-store";
import {
  normalizeUsername,
  validateLogin,
  validateRegister,
} from "../validation";
import type {
  ApiResult,
  LoginRequest,
  LoginResponse,
  RegisterRequest,
  RegisterResponse,
} from "../types";

export async function registerUser(
  body: Partial<RegisterRequest>
): Promise<ApiResult<RegisterResponse>> {
  const validationError = validateRegister(body);
  if (validationError) {
    return { ok: false, error: validationError, code: "VALIDATION_ERROR" };
  }

  const username = normalizeUsername(body.username!);

  if (isApiMock()) {
    if (mockAccountStore.has(username)) {
      return {
        ok: false,
        error: "Acest nume de utilizator este deja folosit.",
        code: "USERNAME_TAKEN",
      };
    }
    mockAccountStore.create(username, {
      password: body.password!,
      email: body.email?.trim() || undefined,
    });
    return {
      ok: true,
      data: { username },
      mock: true,
      message:
        "Cont creat (mod demonstrație). La conectarea MySQL, contul va fi salvat în baza de date a jocului.",
    };
  }

  if (!isDatabaseConfigured()) {
    return {
      ok: false,
      error: "Înregistrarea nu este disponibilă momentan. Revino curând.",
      code: "SERVICE_UNAVAILABLE",
    };
  }

  // Faza 2: INSERT în account (hash compatibil cu serverul)
  return {
    ok: false,
    error: "Backend MySQL: implementare în curs.",
    code: "SERVICE_UNAVAILABLE",
  };
}

export async function loginUser(
  body: Partial<LoginRequest>
): Promise<ApiResult<LoginResponse>> {
  const validationError = validateLogin(body);
  if (validationError) {
    return { ok: false, error: validationError, code: "VALIDATION_ERROR" };
  }

  const username = normalizeUsername(body.username!);

  if (isApiMock()) {
    const account = mockAccountStore.get(username);
    if (!account || account.password !== body.password) {
      return {
        ok: false,
        error: "Utilizator sau parolă incorectă.",
        code: "INVALID_CREDENTIALS",
      };
    }
    return {
      ok: true,
      data: { username },
      mock: true,
      message: "Autentificare reușită (mod demonstrație). Folosește aceleași date în client.",
    };
  }

  if (!isDatabaseConfigured()) {
    return {
      ok: false,
      error: "Login indisponibil momentan.",
      code: "SERVICE_UNAVAILABLE",
    };
  }

  return {
    ok: false,
    error: "Backend MySQL: implementare în curs.",
    code: "SERVICE_UNAVAILABLE",
  };
}
