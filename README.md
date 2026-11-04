# LedgerAI — Next.js + Tailwind CSS

Original LedgerAI design, content, and interactions preserved. Includes all eight modules and the full question bank.

Requires Node.js 20.9+.

```sh
npm ci
npm run dev
```

For production: `npm run build` then `npm start`.

Next.js App Router mounts the browser lesson engine in `lib/ledger.js` from a client component. The original DOM rendering is preserved rather than rewritten into individual React components. Tailwind CSS v4 is configured through PostCSS; custom styles preserve the supplied design. No API keys or backend required. Progress is stored in localStorage.
