# pieometry

A pizza dough calculator. Punch in your batch (dough balls, flour per ball, hydration, proofing time) and get exact gram amounts per ball and for the whole dough — flour, water, salt, and fresh / dry / instant yeast.

## Inspiration

The dough math is lifted verbatim from a TypeScript playground written by [@acichon-h](https://github.com/acichon-h). This app moves the calculation into a nice ease of use interface.

## Stack

- [Next.js](https://nextjs.org) 16 (App Router, Turbopack)
- TypeScript
- [Tailwind CSS](https://tailwindcss.com) v4
- [Zod](https://zod.dev) (for validation)
- ESLint + Prettier

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Scripts

```bash
npm run dev           # start the dev server
npm run build         # production build
npm run start         # run the production build
npm run lint          # eslint
npm run format        # prettier --write
npm run format:check  # prettier --check
```
