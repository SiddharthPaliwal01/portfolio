# Siddharth Paliwal · Portfolio

One portfolio, two personalities. Switch with the pill in the bottom-right corner (or `?theme=lofi` / `?theme=matrix`, or type `theme lofi` in the Matrix shell). The switch plays a full-screen transition: colours burst out of the button, the new theme loads underneath, then the cover peels away.

- **Matrix**: digital rain on a canvas, a terminal boot intro, decoding headings, and an interactive shell (`help`, `projects`, `resume`, `sudo hire-me`, …).
- **Lofi** ("siddharth.fm"): a name whose letters dodge your cursor, throwable physics stickers (Matter.js), buttery smooth scroll (Lenis), a scroll-driven vinyl, work history as an album tracklist, projects as sticky notes, skills as cassettes, a postcard contact form, and a lofi beat synthesised live with the Web Audio API.

🌐 **Live site**: [siddharthpaliwal.me](https://siddharthpaliwal.me)

## How it's organised

```
src/data/profile.ts        all content, shared by every theme
src/themes/registry.ts     list of themes + their transition colours
src/themes/matrix/         Matrix theme (own code chunk)
src/themes/lofi/           Lofi theme (own code chunk, only downloaded when picked)
src/App.tsx                runs the switch: cover → load + swap → reveal
```

Adding a theme: create `src/themes/<name>/<Name>Theme.tsx`, register it in `registry.ts` and in the inline script in `index.html`, and add its `html[data-theme="<name>"]` page styles to `src/index.css`.

## Editing content

All text (experience, projects, skills, education, links) lives in [`src/data/profile.ts`](src/data/profile.ts).
To show a "open" button on a project card, add a `link` to that project. The resume download is `public/Siddharth-Paliwal-Resume.pdf`.

## Stack

React 18 · TypeScript · Vite · Tailwind CSS · EmailJS (contact form) · lucide-react (icons) · Lenis + Matter.js (lofi theme only)

Animations respect `prefers-reduced-motion`: the rain draws one still frame, the stickers lie still, smooth scroll and the intro are skipped, and the theme switch becomes a quick fade.

## Run locally

```bash
npm install
npm run dev        # http://localhost:8080
npm run build      # production build in dist/
npm run typecheck && npm run lint
```

## Deployment

Vercel. `vercel.json` rewrites all paths to `index.html` and caches only the hashed files in `/assets` long-term.
