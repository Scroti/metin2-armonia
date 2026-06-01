# Metin2 Armonia — Site (Next.js)

Site landing pentru serverul privat **Metin2 Armonia**, inspirat din portalurile Metin2 (layout dark fantasy), fără copiere 1:1 a altor site-uri.

## Stack

- [Next.js 15](https://nextjs.org/) (App Router)
- React 19
- TypeScript
- Tailwind CSS 4

## Pornire locală

```bash
npm install
npm run dev
```

Deschide [http://localhost:3000](http://localhost:3000).

## Configurare

Editează **`src/lib/config.ts`**:

- nume server, tagline, jucători activi
- link-uri (Discord, register, shop)
- download / server / ranking mock
- URL-uri imagini (înlocuiește cu asset-uri proprii în `public/`)

### API (Faza 1 — mock)

Copiază `.env.example` → `.env.local`. Implicit `API_MOCK=true`:

- `/api/auth/register`, `/api/auth/login` — conturi demo în memorie
- `/api/ranking` — top 10 demo
- Cont test login: **demo** / **demo123**

Faza 2: setează `DATABASE_URL` și `API_MOCK=false`, apoi implementează query-urile în `src/lib/api/services/`.

## Structură

```
src/
  app/           # pagini (/, /register, /ranking, …)
  components/    # Header, Hero, News, etc.
  lib/config.ts  # setări centralizate
```

## Build producție

```bash
npm run build
npm start
```

## Imagini Metin2

Wallpaper-ele sunt în `public/images/` (warrior, ninja, sura, shaman, hero, feature). Surse: comunitate / wallpaper sites (uz personal). Pentru producție, înlocuiește-le cu screenshot-uri sau artă oficială licențiată pentru serverul tău — editează căile în `src/lib/config.ts`.
