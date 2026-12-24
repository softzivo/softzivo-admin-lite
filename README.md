# Softzivo Admin Lite

A small admin panel for Next.js 16 and Tailwind CSS 4. Five pages, light and dark themes, no UI library.

| Page | What it shows |
| --- | --- |
| `/` | Weekly sales chart, low stock, urgent orders |
| `/orders` | Table with search, status filter, sorting and paging |
| `/orders/new` | Form with error messages next to each field |
| `/settings` | Theme, profile and email alerts |
| `/login` | Sign-in page |

## Run it

You need Node.js 20.9 or newer.

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Make it yours

- **Colors:** `src/app/globals.css`. Light and dark each have one list of variables.
- **Name and menu:** `src/components/Shell.tsx` and `src/app/layout.tsx`.
- **Data:** `src/lib/data.ts` holds sample data. Replace it with calls to your API.

## Before you go live

This is the front end only. The sign-in form accepts anything and the pages are not protected. Add real authentication on your server first.

## License

MIT, see `LICENSE`. The Hanken Grotesk font comes from npm under the SIL Open Font License.

Made by [Softzivo](https://softzivo.com).
