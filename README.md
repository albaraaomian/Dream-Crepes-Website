# Dream Crepes Website

A polished, responsive marketing site for **Dream Crepes** — a neighborhood crepe shop.

## Stack

- [Vite](https://vite.dev/) + [React](https://react.dev/) + TypeScript
- Plain CSS (custom properties, no UI framework)

## Scripts

```bash
npm install
npm run dev      # local development
npm run build    # production build to dist/
npm run preview  # preview the production build
```

## Site sections

1. **Hero** — brand-forward full-bleed intro with menu / order CTAs
2. **Menu** — sweet and savory crepes with placeholder prices
3. **About** — short shop story
4. **Gallery** — photo grid (placeholder Unsplash images)
5. **Visit** — location, hours, map placeholder
6. **Contact / order** — demo form (front-end only)

## Placeholders that need real content

Replace these before launch:

| Item | Where |
| --- | --- |
| Shop address | Visit section |
| Phone & email | Visit + Contact |
| Hours of operation | Visit section |
| Menu items & prices | `src/data.ts` |
| Hero / about / gallery photos | Stock JPEGs in `public/images/` (Pexels placeholders) |
| Logo / favicon | `public/favicon.svg` |
| Map embed | Visit section map placeholder |
| Form backend / ordering link | Contact form (currently demo-only) |
| Social links | Not yet included — add when ready |
| Brand copy / about story | About section |

## Notes

- Contact form validates and shows a success message locally; it does **not** send email until wired to a backend or form service.
- Design direction: soft sage wash, cocoa typography (Fraunces + Sora), honey and berry accents.
