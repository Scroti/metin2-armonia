import type { LoginRequest, RegisterRequest } from "./types";

const USERNAME_RE = /^[a-zA-Z0-9_]{4,16}$/;
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validateRegister(
  body: Partial<RegisterRequest>
): string | null {
  if (!body.username?.trim()) return "Numele de utilizator este obligatoriu.";
  if (!USERNAME_RE.test(body.username.trim())) {
    return "Utilizator: 4–16 caractere (litere, cifre, _).";
  }
  if (!body.password) return "Parola este obligatorie.";
  if (body.password.length < 6 || body.password.length > 32) {
    return "Parola: între 6 și 32 caractere.";
  }
  if (body.password !== body.passwordConfirm) {
    return "Parolele nu coincid.";
  }
  if (body.email?.trim() && !EMAIL_RE.test(body.email.trim())) {
    return "Adresa de email nu este validă.";
  }
  if (!body.acceptTerms) {
    return "Trebuie să accepți termenii și regulamentul.";
  }
  return null;
}

export function validateLogin(body: Partial<LoginRequest>): string | null {
  if (!body.username?.trim()) return "Introdu numele de utilizator.";
  if (!body.password) return "Introdu parola.";
  if (!USERNAME_RE.test(body.username.trim())) {
    return "Format utilizator invalid.";
  }
  return null;
}

export function normalizeUsername(username: string): string {
  return username.trim().toLowerCase();
}
