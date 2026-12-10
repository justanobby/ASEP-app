# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.

## Demo mode (Community & Buddy)

Without Supabase keys, the app runs Community and Buddy on made-up demo data so
the screens can be explored:

- Demo sign-in asks only for a nickname and a school (no password, nothing uploaded).
- Clubs come in two kinds: **official** (run by one school — tinted with that
  school's colour and labelled with a school tag) and **open to all schools**
  (grey, dashed border, "All schools" tag).
- Members, posts and likes are sample content; joining, posting and liking work
  and are stored in `localStorage` on that device.
- Buddy matches are **bots**, not students. Each match is labelled "Bot", the
  match list opens with a notice, and every scripted chat reply makes clear that
  it is not a real person.

To use the real database instead, create `.env.local`:

```
VITE_SUPABASE_URL=...
VITE_SUPABASE_ANON_KEY=...
```

Setting `VITE_DEMO_MODE=true` (with keys present) forces demo data for demos.
