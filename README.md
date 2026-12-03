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

**Still placeholder and worth replacing:** the email (`hello@yourdomain.com`,
in the mobile menu and the contact section), the city in the about caption,
the price line in the contact section, and the Behance / Instagram / LinkedIn
URLs in `links`.

### 3. Your images

Everything is WebP and lazily loaded.

| Folder | What is in it |
|---|---|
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
index.html          markup + the copy you edit
css/styles.css      all styling, variables at the top
js/data.js          YOUR CONTENT — start here
js/main.js          rendering and interaction (no need to touch)
assets/work/        project images
assets/img/         portrait.jpg and anything else
```

---

## Notes

- Fonts load from Google Fonts (Archivo + Inter). To self-host, download them
  and swap the `<link>` in `index.html` for a local `@font-face`.
- Tested at 1280px and 375px. Breakpoints: 980px (nav), 900px (about),
  860px (case studies), 760px (process), 720px (services, stats).
