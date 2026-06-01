type MockAccount = {
  password: string;
  email?: string;
};

const accounts = new Map<string, MockAccount>();

/** Cont demo pentru test login în mod mock */
accounts.set("demo", { password: "demo123", email: "demo@armonia.local" });

export const mockAccountStore = {
  has(username: string): boolean {
    return accounts.has(username);
  },
  get(username: string): MockAccount | undefined {
    return accounts.get(username);
  },
  create(username: string, data: MockAccount): void {
    accounts.set(username, data);
  },
};
