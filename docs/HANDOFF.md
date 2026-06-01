# Metin2 Armonia — Handoff / Continuare proiect

Document pentru continuare în alt mediu (Cursor pe dedicat, alt PC, etc.).

---

## Ce este proiectul

Site **landing + portal** pentru server privat Metin2 **Armonia**: Next.js 15 (App Router), React 19, TypeScript, Tailwind 4. Temă dark fantasy (auriu/panel ancient), limbă principală **română**.

---

## Link-uri importante

| Resursă | URL |
|---------|-----|
| **GitHub** | https://github.com/Scroti/metin2-armonia |
| **Vercel live** | https://metin2-armonia.vercel.app |
| **Vercel project** | `metin2-armonia` (user/org: scroti) |
| **Repo clone** | `git clone https://github.com/Scroti/metin2-armonia.git` |

---

## Stare pagini (martie 2026)

| Rută | Status |
|------|--------|
| `/` | ✅ Homepage complet (Hero, CTA, highlights, download CTA, Discord) |
| `/installation` | ✅ Download + pași + FAQ (link-uri placeholder `example.com`) |
| `/register` | ✅ UI + API mock |
| `/login` | ✅ UI + API mock (cont demo: `demo` / `demo123`) |
| `/ranking` | ✅ Tabel top 10 demo + API mock |
| `/shop` | ⏳ Placeholder |
| `/promotion` | ⏳ Placeholder |

---

## Config central

**`src/lib/config.ts`** — nume server, nav, link-uri, download, server IP/port, highlights, imagini, pași instalare.

**`src/lib/api/`** — strat API pregătit pentru MySQL:

```
src/lib/api/
  types.ts          # RegisterRequest, LoginResponse, RankingEntry...
  client.ts         # fetch('/api/...') din browser
  env.ts            # isApiMock(), isDatabaseConfigured()
  validation.ts     # username 4-16, parolă 6-32
  mock-store.ts     # conturi în memorie (register mock)
  mock-data.ts      # top 10 ranking demo
  services/
    auth.ts         # registerUser, loginUser — FAZA 2: INSERT/SELECT MySQL
    ranking.ts      # getRanking — FAZA 2: query player
```

**Route handlers:**

- `POST /api/auth/register`
- `POST /api/auth/login`
- `GET /api/ranking?category=level`

---

## Variabile mediu (`.env` pe server, NU în Git)

```env
API_MOCK=true          # implicit mock până legi DB
# API_MOCK=false
# DATABASE_URL=mysql://USER:PASS@127.0.0.1:3306/NUME_BAZA
```

Copiază din `.env.example`. `.gitignore` exclude `.env`, `.vercel`, `node_modules`, `.next`.

---

## Infrastructură joc / DB (din conversație)

### MySQL (pe VPS — local only)

- Host MySQL: **`127.0.0.1:3306`** (nu expus public — corect)
- User DB: **`mt2`** / parolă **`mt2`**
- **`Test1` / `test1`** = cont **joc** (tabel `account`), NU user MySQL

### Acces Navicat / dev de pe PC

SSH tunnel obligatoriu:

| | |
|---|---|
| SSH host | `51.75.60.47` |
| SSH user | `root` |
| SSH key | `ovh_freebsd_ed25519` |
| MySQL prin tunel | `127.0.0.1:3306`, user `mt2` |

PF firewall activ pe server.

### IP-uri menționate

- `51.75.60.47` — SSH (OVH / FreeBSD)
- `64.176.64.122` — folosit anterior; posibil alt IP / același server

### De ce Vercel NU poate folosi MySQL direct

Site-ul pe Vercel nu ajunge la `127.0.0.1` de pe VPS. Opțiuni:

1. **Recomandat:** rulezi **Next.js pe același VPS** ca jocul → `DATABASE_URL=...@127.0.0.1:3306/...`
2. API separat pe VPS + site static (mai complex)
3. Tunel / expunere MySQL (nesigur)

---

## Deploy

### Acum: Vercel (CLI sau Git)

```bash
npx vercel deploy --prod --yes
```

Conectare GitHub → deploy automat la `git push` (de configurat în Vercel Dashboard dacă nu e făcut).

### Țintă: dedicat / VPS (game + site + API)

```
Internet → :443 Nginx → :3000 Next.js → 127.0.0.1:3306 MySQL
                Metin2 game (porturi separate, ex. 13000)
```

```bash
git clone https://github.com/Scroti/metin2-armonia.git
cd metin2-armonia
cp .env.example .env   # editează
npm ci && npm run build
pm2 start npm --name armonia-web -- start
# Nginx reverse proxy + Let's Encrypt pentru domeniu
```

**DNS:** A record domeniu → IP dedicat. Scoate/lasă redirect de pe Vercel după migrare.

---

## Faza 2 — de implementat (prioritate)

1. **Conectare MySQL** în `services/auth.ts` și `services/ranking.ts`
   - Verifică structura tabelei `account` (coloane `login`, `password` + **tip hash** din sursa serverului Metin2)
   - User MySQL dedicat `armonia_web` (nu `root` / nu `mt2` în producție web dacă poți)
2. **`API_MOCK=false`** + `DATABASE_URL` pe server
3. Înlocuire link-uri **`example.com`** în `config.ts` (download real)
4. Pagini **Shop** / **Promotion** (încă placeholder)
5. Opțional: `output: 'standalone'` în `next.config.ts` pentru deploy VPS
6. Domeniu propriu + SSL pe dedicat

---

## Comenzi locale (Windows)

```powershell
cd C:\Users\crist\Desktop\METIN2
npm install
npm run dev          # http://localhost:3000
npm run build
git add . && git commit -m "mesaj" && git push
```

---

## Structură repo

```
src/app/           # pagini + api routes
src/components/    # UI (Header, Hero, RegisterForm, InstallationContent...)
src/lib/config.ts
src/lib/api/
public/images/     # assets Metin2
docs/HANDOFF.md    # acest fișier
vercel.json
```

---

## Note securitate

- Nu comite `.env`, parole MySQL, chei SSH
- MySQL să rămână pe `127.0.0.1`; acces dev doar prin SSH tunnel
- Cont demo site: `demo` / `demo123` — doar mock, nu e în DB joc

---

## Ultimul commit inițial

`Initial commit: Metin2 Armonia site (Next.js 15, API mock, Vercel-ready)` pe branch `main`.

Pentru context AI în Cursor nou: citește acest fișier + `src/lib/config.ts` + `src/lib/api/services/auth.ts`.
