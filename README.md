# Creative Portfolio

A single-page portfolio in the style of onwardocg.com — dark espresso/cream palette,
oversized display type, warm glow, marquees and scroll reveals.

Plain HTML, CSS and JavaScript. **No build step, no dependencies.**

---

## Run it

Double-click `index.html`, or serve it locally (better — the marquees and
reveals behave exactly as they will in production):

```powershell
python -m http.server 5173
```

Then open <http://localhost:5173>.

---

## Make it yours

### 1. `js/data.js` — the content

Everything that repeats lives here. Edit this one file and the site updates:

| Key | What it drives |
|---|---|
| `links`    | Dribbble / Behance / Instagram / LinkedIn URLs, applied everywhere |
| `clients`  | The scrolling chips marquee |
| `services` | The "What I Do" list |
| `projects` | Hero thumbnail strip, featured case studies, and the work grid |
| `creative` | The "Concepts & Explorations" grid (Dribbble shots) |
| `stats`    | The three counting numbers |
| `process`  | The numbered process rows |

A project with `featured: true` becomes a large alternating case-study block.
Everything else becomes a card in the grid below.

`creative` items are simple cards — `{ title, cat, img, tone, href }`. Leave
`href` off and the card links to your Dribbble profile from `links.dribbble`.
Empty the array and the whole Creative section removes itself.

Any `href` starting with `http` opens in a new tab automatically.

Anything in `links` is also applied to markup marked `data-link="dribbble"`
(footer, Creative section button), so you set each URL in one place.

### 2. `index.html` — the words

Search for `EDIT ME` — page title, headline, positioning statement, bio,
portrait, email and footer.

Email and social links live in `links` in `js/data.js` and are applied to any
element marked `data-email` or `data-link="..."`, so each one is set in a
single place.

**Still placeholder:** the city in the about caption, the price line in the
contact section, and the portrait (`assets/img/portrait.jpg` — the only 404
on the page; the about block falls back to a placeholder until it exists).

**Note on the year:** the footer uses `Math.max(currentYear, 2027)`, so it
shows 2027 now and follows the calendar from 2028 onward. Project years are
set per entry in `js/data.js`.

### 2b. `js/cases-data.js` — the case studies

`cases.html` is the case-study index, in the style of
[hacklab.framer.website/cases](https://hacklab.framer.website/cases): projects
grouped by platform, each a card with a coloured pane, a tag, a title and a
summary. Every card opens a detail page at `cases/<slug>.html`, laid out like
the Hacklab detail pages — problem, numbered phases, results, what is left,
what to measure — in this site's own palette.

All of it renders from `js/cases-data.js`:

| Key | What it drives |
|---|---|
| `groups` | The sections on `cases.html`, in order (`id`, `label`, `note`) |
| `items`  | Every case — the index cards **and** the detail pages |

Each item needs `slug`, `group`, `tag`, `title`, `summary`, `img`, `pane`, and
then the detail content: `meta`, `problem`, `phases`, `results`, `more`,
`metrics`. `pane` is the card's background colour — set it to something from
the client's own brand and the shot sits on it like a mockup.

**Adding a case:** add the item here, then copy any file in `cases/` and change
the `CASE_SLUG` near the bottom to the new slug. The page is otherwise
identical — there is nothing per-case in the HTML.

**Results.** Each case shows a row of figures above a short note:

```js
results: {
  figures: [ { value: '75,000+', label: 'Five-star reviews' } ],
  text:   'One or two sentences on what the live site does.',
  source: 'Figures as published on aeropress.com.'
}
```

The figures are **taken from the live sites themselves** — review counts,
country reach, impact numbers — and the `source` line says so under them.
They are not claimed outcomes of the design work. If you have your own
engagement numbers, swap them in and change the `source` line to match.

A `results` block written as `{ placeholder: true, text: '…' }` instead
renders in a dashed amber box labelled *Placeholder — replace before
publishing*; use that for any case you have not written up yet.

The `role`, `type` and `tools` in each `meta` are sensible defaults, not
verified facts — check them against what you actually did on each engagement
before the site goes live.

### 3. Your images

Everything is WebP and lazily loaded.

| Folder | What is in it |
|---|---|
| `assets/cases/`        | the seven client-site screenshots, 1600×1000 |
| `assets/cases/thumb/`  | 400×250 copies, used by the case cards |
| `assets/work/`         | the ten Alfa page screenshots, 1600×1200 |
| `assets/work/dribbble/`| the fifteen Dribbble shots, 1200×900 |
| `assets/work/thumb/`   | 400×300 copies, used **only** by the hero strip |

The hero strip deliberately uses the small copies — it sits at the top of the
page, so loading ten full-size images there would delay first paint. Everything
else is fetched only once it comes within 400px of the viewport.

Add a project and you want both: `img` for the card, `thumb` for the strip.
Skip `thumb` and the strip falls back to the full-size image — it will still
work, just heavier. If an image file is missing, the card quietly falls back to
its generated gradient instead of showing an empty box.

Drop files into `assets/work/` and point at them in `data.js`:

```js
{ featured: true, title: 'NORTHWIND',
  img:   'assets/work/northwind.webp',
  thumb: 'assets/work/thumb/northwind.webp', ... }
```

Leave `img: ''` and a generated gradient placeholder is shown instead, so the
site never looks broken while you are still gathering work.

For the portrait, save it as `assets/img/portrait.jpg` — it is picked up
automatically, and falls back to a placeholder if the file is not there.

**Case screenshots.** Captured at 1440×900 with a 2× device scale (so
2880×1800) and scaled *down* — never scale a 1× shot up, or it goes soft.

Size each one for the slot it renders in, then double it for 2× screens:

| Slot | Renders at | File |
|---|---|---|
| Case card on `cases.html` | 511px | `assets/cases/thumb/` — **1200×750** |
| Hero on the detail page   | 1100px | `assets/cases/` — **2400×1500** |

Both are 16:10, which is the pane ratio, so nothing is cropped. The 400px
files in `assets/work/thumb/` are sized for the home-page hero strip only —
far too small for a case card, which is why the Alfa cases carry no `thumb`
and fall back to their full image.

`genesysworks.webp` is the one exception and is lower resolution than the
rest — that site refuses automated screenshot tools, so it was not re-shot.
Replace it with your own 1600×1000 screenshot when you get a chance.

**Recommended sizes:** case studies 1600×1200, grid cards 1200×900,
strip thumbnails 400×300, portrait 1000×1250. Export as WebP at ~80%
quality (72 is plenty for the thumbnails).

### 4. Colour

All colours are variables at the top of `css/styles.css`:

```css
--espresso:  #2A1B14;   /* main dark background */
--cream:     #F7E8CA;   /* text on dark */
--gold:      #E3A85C;   /* accent */
```

Change those three and the whole site shifts with them.

---

## What is in the box

- Percentage preloader
- Sticky nav that hides on scroll down, plus a full-screen mobile menu
- Hero with animated light arc, bloom and line-by-line text reveal
- Two infinite marquees (pause on hover)
- Services list with a sliding fill on hover
- Alternating case-study blocks + project grid
- Stats that count up when scrolled into view
- Custom cursor on fine-pointer devices, which adapts to light sections
- Film grain overlay
- Full `prefers-reduced-motion` support — all motion is disabled for users who ask

---

## Deploying

It is a static site, so anything works:

- **Netlify / Vercel** — drag the folder onto their dashboard
- **GitHub Pages** — push the folder, enable Pages on the branch
- **Any host** — upload via FTP

### Before you go live

- [ ] Replace the placeholder name, email and social links
- [ ] Add real project images
- [ ] Update `<title>` and the `og:` tags in `index.html`
- [ ] Add a `favicon.ico` to the root
- [ ] Add an `og:image` (1200×630) for link previews

---

## File map

```
index.html          home page — markup + the copy you edit
cases.html          case-study index
cases/*.html        one stub per case; the slug is the only difference
css/styles.css      all styling, variables at the top
css/cases.css       case index + detail layouts
js/data.js          HOME PAGE CONTENT — start here
js/cases-data.js    CASE STUDY CONTENT
js/main.js          rendering and interaction (no need to touch)
js/cases.js         case rendering (no need to touch)
assets/work/        project images
assets/cases/       client-site screenshots
assets/img/         portrait.jpg and anything else
```

---

## Notes

- Fonts load from Google Fonts (Archivo + Inter). To self-host, download them
  and swap the `<link>` in `index.html` for a local `@font-face`.
- Tested at 1280px and 375px. Breakpoints: 980px (nav), 900px (about),
  860px (case studies), 760px (process), 720px (services, stats).
