/** Mod mock activ implicit până legi MySQL și setezi API_MOCK=false */
export function isApiMock(): boolean {
  if (process.env.API_MOCK === "false" && process.env.DATABASE_URL) {
    return false;
  }
  return true;
}

export function isDatabaseConfigured(): boolean {
  return Boolean(process.env.DATABASE_URL?.trim());
}
