# Creative Portfolio

A portfolio site in the style of onwardocg.com — dark espresso/cream palette,
oversized display type, warm glow, marquees and scroll reveals. Plus a
case-study index and eleven written-up case studies.

Plain HTML, CSS and JavaScript. **No build step, no dependencies.**
Content lives in `content/*.json` and is editable through a CMS at `/admin/`.

---

## Run it

The content is fetched from `content/*.json`, and browsers block `fetch()` on
`file://` URLs — so **double-clicking `index.html` no longer works.** Serve it:

```powershell
python -m http.server 5173
```

Then open <http://localhost:5173>. (Open it the wrong way and the page tells
you so in a box rather than showing you a blank screen.)

---

## Editing the content

There are two ways in. They edit the same two files, so use whichever suits.

### Through the CMS — `/admin/`

[Decap CMS](https://decapcms.org) is wired up at `/admin/`: a form for every
part of the site, with image uploads and no YAML or JSON to type. It commits
straight to this repo, and whatever hosts the site redeploys from the commit.
Editors are whoever has push access to the repo. See **Turning the CMS on**
below for the one-time setup the live site needs.

To use it locally, which needs no setup and no login at all:

```powershell
npx decap-server
```

Leave that running, start `python -m http.server 5173` in another terminal, and
open <http://localhost:5173/admin/>. `local_backend: true` in
`admin/config.yml` makes Decap write straight to the files on disk.

The screens come from `admin/config.yml`. Add a key to one of the JSON files and
you must add a field for it there too, or **the CMS will drop that key the next
time it saves.**

### By hand — `content/site.json` and `content/cases.json`

#### `content/site.json` — the home page

| Key | What it drives |
|---|---|
| `links`    | Dribbble / Behance / Instagram / LinkedIn / email, applied everywhere |
| `clients`  | The scrolling chips marquee |
| `services` | The "What I Do" list |
| `projects` | Hero thumbnail strip, featured case studies, and the work grid |
| `creative` | The "Concepts & Explorations" grid (Dribbble shots) |
| `stats`    | The three counting numbers |
| `process`  | The numbered process rows |

A project with `"featured": true` becomes a large alternating case-study block.
Everything else becomes a card in the grid below — grid cards show no `client`
or `blurb`, which is why those two are optional.

`creative` items are simple cards — `{ title, cat, img, tone, href }`. Leave
`href` off and the card links to your Dribbble profile from `links.dribbble`.
Empty the array and the whole Creative section removes itself.

Any `href` starting with `http` opens in a new tab automatically.

Anything in `links` is also applied to markup marked `data-link="dribbble"` or
`data-email` (footer, Creative button, contact block), so each URL and the
email address are set in one place.

#### `content/cases.json` — the case studies

`cases.html` is the case-study index, in the style of
[hacklab.framer.website/cases](https://hacklab.framer.website/cases): projects
grouped by platform, each a card with a coloured pane, a tag, a title and a
summary. Every card opens a detail page at `cases/<slug>.html`, laid out like
the Hacklab detail pages — problem, numbered phases, results, what is left,
what to measure — in this site's own palette.

| Key | What it drives |
|---|---|
| `groups` | The sections on `cases.html`, in order (`id`, `label`, `note`) |
| `items`  | Every case — the index cards **and** the detail pages |

Each item needs `slug`, `group`, `tag`, `title`, `summary`, `img`, `pane`, and
then the detail content: `meta`, `problem`, `phases`, `results`, `more`,
`metrics`. `pane` is the card's background colour — set it to something from
the client's own brand and the shot sits on it like a mockup.

**Adding a case:** add the item, then copy any file in `cases/` and change the
`CASE_SLUG` near the bottom to the new slug. The page is otherwise identical —
there is nothing per-case in the HTML, which is also why renaming a `slug`
means renaming that file.

**Results.** Each case shows a row of figures above a short note:

```json
"results": {
  "figures": [ { "value": "75,000+", "label": "Five-star reviews" } ],
  "text":   "One or two sentences on what the live site does.",
  "source": "Figures as published on aeropress.com."
}
```

The figures are **taken from the live sites themselves** — review counts,
country reach, impact numbers — and the `source` line says so under them.
They are not claimed outcomes of the design work. If you have your own
engagement numbers, swap them in and change the `source` line to match.

A results block written as `{ "placeholder": true, "text": "…" }` instead
renders in a dashed amber box labelled *Placeholder — replace before
publishing*; use that for any case you have not written up yet.

The `role`, `type` and `tools` in each `meta`, and the phase narratives, are
**written as plausible defaults, not verified history** — check them against
what you actually did on each engagement before the site goes live. They read
as first-person claims, so they should be true ones.

### `index.html` — the words that are not in the JSON

Search for `EDIT ME` — page title, headline, positioning statement, bio and
portrait.

**No placeholder text is left on the page.** The contact block now carries
only the reply time; the "Projects from $X,XXX" line was removed from all
thirteen pages, along with the gold dot that separated the two. The
`.contact__meta .dot` rule in `css/styles.css` is kept so a second item can
be added back with its separator.

**Note on the year:** the footer uses `Math.max(currentYear, 2027)`, so it
shows 2027 now and follows the calendar from 2028 onward. Project years are set
per entry in `content/site.json`.

---

## Turning the CMS on

`/admin/` already works on your own machine with no setup at all — see
*Through the CMS* above. Putting it on the live site takes one more piece.

The backend is **GitHub** (`admin/config.yml`), so the repo's collaborator list
is the editor list: anyone with push access can log in, and nobody else can.
There is no separate invite system to keep tidy.

The catch is the login. GitHub will not complete an OAuth login from a browser
alone — it needs a server to sign the request. (Decap does have a serverless
PKCE login, but **only for GitLab**; the GitHub backend cannot use it.) Netlify
runs that server for you, which is the route set up below.

### The steps

You need a GitHub OAuth App and a Netlify project. Both are free to create.
Do them in this order, because step 3 needs the values from step 1.

**1. Register a GitHub OAuth App**

Go to GitHub **Settings → Developer Settings → OAuth Apps → Register a new
application**.

- **Authorization callback URL:** `https://api.netlify.com/auth/done`
- Everything else can be whatever you like — the name and homepage are only
  shown on the consent screen.

Copy the **Client ID**. Then generate a **Client Secret** and copy that too:
GitHub shows it exactly once and will not show it again.

**2. Create the Netlify project**

**Add new project**, then start from a remote Git repository and pick this
repo. Leave the build settings alone — `netlify.toml` in the repo root sets
them, and a config file overrides whatever the import screen guesses.

**3. Install the OAuth provider**

In the new project: **Project configuration → Security → OAuth**. Under
**Authentication Providers**, choose **Install Provider**, select **GitHub**,
paste the Client ID and Client Secret from step 1, and save.

Straight link, with your project's name in place of the placeholder:
`https://app.netlify.com/projects/<your-project>/configuration/security#oauth`

(Netlify renames these screens from time to time. If the menu reads *Access &
security* rather than *Security*, it is the same place.)

That is all. `admin/config.yml` needs no change — with no `base_url` set, Decap
already points at `https://api.netlify.com`.

### Hosting somewhere other than Netlify

Netlify is only brokering the *login* above; it does not have to serve the
site. But the OAuth provider is configured per Netlify project, so if the site
lives elsewhere, Decap has to say which project's provider to use. That is what
the `site_domain` option is for:

```yaml
backend:
  name: github
  repo: nishitp2002-glitch/portfolio
  branch: main
  site_domain: your-project.netlify.app
```

**Unverified:** Netlify's own documentation for this feature does not say
whether it will broker a login for a site it is not hosting, and does not
mention Decap at all. If you want the path of least resistance, host the site
on the same Netlify project and skip `site_domain` entirely.

### If you would rather not register an OAuth app at all

Two alternatives, both a bigger change than the above:

- **Your own proxy instead of Netlify's** — deploy a small worker, e.g.
  [sterlingwes/decap-proxy](https://github.com/sterlingwes/decap-proxy) on
  Cloudflare, point the OAuth App's callback at its `/callback`, and set
  `base_url` in `admin/config.yml` to the worker's domain. You still register a
  GitHub OAuth App; you just host the exchange yourself.
- **Back to Netlify Identity** — set `backend.name` to `git-gateway`, drop the
  `repo` line, enable Identity and Git Gateway on a Netlify site, set
  Registration to **Invite only**, and invite yourself. No OAuth app, but it
  reintroduces a separate editor list, and the invite link needs the Netlify
  Identity widget back on a page — it was removed from `index.html` when the
  backend changed.

### Either way

Saving in the CMS commits straight to `main`, and whatever hosts the site
redeploys from that commit. Change `branch` in `admin/config.yml` if you deploy
from somewhere other than `main`.

---

## Your images

Everything is WebP and lazily loaded.

| Folder | What is in it |
|---|---|
| `assets/cases/`        | the seven client-site screenshots, 2400×1500 |
| `assets/cases/thumb/`  | 1200×750 copies, used by the case cards |
| `assets/work/`         | the ten Alfa page screenshots, 1600×1200 |
| `assets/work/dribbble/`| the fifteen Dribbble shots, 1200×900 |
| `assets/work/thumb/`   | 400×300 copies, used **only** by the hero strip |

The hero strip deliberately uses the small copies — it sits at the top of the
page, so loading ten full-size images there would delay first paint. Everything
else is fetched only once it comes within 400px of the viewport.

If an image file is missing, the card quietly falls back to its generated
gradient instead of showing an empty box — so the site never looks broken while
you are still gathering work.

**Sizing.** The screenshots were captured at 1440×900 with a 2× device scale
(so 2880×1800) and scaled *down* — never scale a 1× shot up, or it goes soft.
Size each image for the slot it renders in, then double it for 2× screens:

| Slot | Renders at | File |
|---|---|---|
| Case card on `cases.html` | 511px | `assets/cases/thumb/` — **1200×750** |
| Hero on the detail page   | 1100px | `assets/cases/` — **2400×1500** |
| Home hero strip           | ~200px | `assets/work/thumb/` — **400×300** |

The case files are 16:10, which is the pane ratio, so nothing is cropped. The
400px strip thumbnails are far too small for a case card, which is why the Alfa
cases carry no `thumb` and fall back to their full image.

`genesysworks.webp` is the one exception and is lower resolution than the rest —
that site refuses automated screenshot tools, so it was not re-shot. Replace it
with your own 2400×1500 screenshot when you get a chance.

**The portrait.** `assets/img/portrait.jpg` is 1000×1250 (4:5, the exact
ratio of the slot), cropped from the fourth image of the
[@inframe.mansi](https://www.instagram.com/inframe.mansi/) Instagram post of
10 November 2026 — a head-and-shoulders crop, 1032×1290 from the 2320×2967
original, plus a light contrast and warmth pass to sit with the palette.

The tight crop is deliberate: it reads as a headshot and keeps the outfit
mostly out of frame, which is as close to "formal" as a real photo gets
without being a different photo. Note there is almost no room left to crop
further — 1032px wide is barely above the 1000px the slot needs, and going
tighter would mean upscaling.

Two sources do **not** work for this slot, so do not reach for them: the
Instagram *profile* picture is served at 150×150, and LinkedIn returns its
authwall to anyone not signed in. The post images are the usable ones.

It is a personal photo rather than a studio headshot. To swap it, drop any
image of at least 1000×1250 at the same path; the about block picks it up
automatically and falls back to a gradient placeholder if the file is missing.

Export as WebP at ~80% quality (72 is plenty for the thumbnails).

---

## Colour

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
- A case-study index and eleven detail pages, all from one JSON file
- Stats that count up when scrolled into view
- Custom cursor on fine-pointer devices, which adapts to light sections
- Film grain overlay
- Git-based CMS at `/admin/`
- Full `prefers-reduced-motion` support — all motion is disabled for users who ask

---

## Deploying

A static site with no build step, so any host serves it. Config files for the
two easiest are in the repo — `vercel.json` and `netlify.toml`. Each host
ignores the other's file, so keeping both costs nothing.

Every path in the site is relative, so it also survives being served from a
subdirectory.

### On Vercel

1. **New Project** on your Vercel dashboard, connect GitHub, pick this repo.
2. Leave the build settings alone and click **Deploy**.
3. You get a URL on `vercel.app`.
4. A custom domain goes in **Settings → Domains → Add Existing**.

Why step 2 is safe: there is no `package.json` and no `public/` directory
here, so Vercel detects no framework and selects **Other** — and for Other it
"sets the output directory as `public` if it exists or `.` (root directory of
the project) otherwise", which is exactly right. `vercel.json` pins it anyway
with `"framework": null` (the documented way to select Other) and
`"outputDirectory": "."`.

`buildCommand` is deliberately **not** in `vercel.json`. The docs type it as
`string | null` but never define what `null` means for skipping a build, and
with no `package.json` there is nothing for Vercel to infer or run. Leaving it
out is the predictable choice.

Pushes deploy themselves: "Every push to your connected branch triggers a new
deployment automatically." The production branch defaults to `main`.

### On Netlify

1. **Add new project** on your Netlify team dashboard, then start from a
   remote Git repository and pick this repo.
2. Leave the build settings as they come — `netlify.toml` sets
   `publish = "."` and an empty command, and "the configuration file settings
   override build settings specified in the UI".
3. Deploy. You get a URL ending in `netlify.app`.
4. To rename it, select **Customize** under your Preview URL. A custom domain
   goes in **Domain management**.

Pushes deploy themselves here too.

### Which host, and what it means for the CMS

The site itself is identical on either. The difference is only the CMS login.

`admin/config.yml` sets no `base_url`, so Decap sends the GitHub OAuth
exchange to `https://api.netlify.com` — Netlify's broker. That is a free
service, but it is configured inside a Netlify **project**, so using it means
having a Netlify project whether or not Netlify serves the site.

| Hosting on | `/admin/` login |
|---|---|
| Netlify | Works once the OAuth provider is installed. One account, nothing else. |
| Vercel | The site is live immediately, but `/admin/` still points at Netlify's broker. |

So if the site lives on Vercel, pick one:

- **Run the OAuth exchange yourself.** Deploy a small proxy — on Vercel as a
  serverless function, or a Cloudflare Worker — then set `base_url` in
  `admin/config.yml` to its domain. No Netlify anywhere.
- **Keep a Netlify project just for the login.** It never serves a page; it
  only holds the OAuth provider. You may also need `site_domain` — see the
  caveat in *Turning the CMS on*.
- **Skip the hosted CMS.** Edit `content/*.json` locally through
  `npx decap-server`, which needs no login at all, and push. The live site
  updates the same way.

None of this blocks deploying. The site works on Vercel today; only `/admin/`
waits on a decision.

### Without git, as a one-off

Netlify takes a drag-and-drop of the folder, and Vercel has a CLI deploy.
Quick for showing someone, but a dead end: no automatic deploys, and the CMS
cannot commit back to anything. Use the git route for the real site.

### Before you go live

- [ ] Swap the portrait for a proper headshot if you have one
- [ ] Check the `meta` and phase text on each case against what you actually did
- [ ] Add a `favicon.ico` to the root
- [ ] Add an `og:image` (1200×630) for link previews
- [ ] Finish the OAuth step above, or `/admin/` cannot log in on the live site
- [ ] Check who has push access to the repo — that is exactly who can edit

---

## File map

```
index.html            home page — markup + the copy you edit
cases.html            case-study index
cases/*.html          one stub per case; the slug is the only difference
content/site.json     HOME PAGE CONTENT — start here
content/cases.json    CASE STUDY CONTENT
admin/index.html      the CMS page
admin/config.yml      the CMS fields — must match the JSON keys
netlify.toml          deploy settings for Netlify
vercel.json           deploy settings for Vercel
css/styles.css        all styling, variables at the top
css/cases.css         case index + detail layouts
js/content.js         fetches the JSON, then starts the renderers
js/main.js            home-page rendering and interaction (no need to touch)
js/cases.js           case rendering (no need to touch)
assets/work/          project images
assets/cases/         client-site screenshots
assets/img/           portrait.jpg and anything else
```

Each page ends with a `bootPage(...)` call naming the JSON it needs and the
renderers to run once it lands — that is the whole wiring.

---

## Notes

- Fonts load from Google Fonts (Archivo + Inter). To self-host, download them
  and swap the `<link>` in each HTML file for a local `@font-face`.
- The public pages load no CMS code at all — `/admin/` is the only page that
  pulls Decap, so visitors never download it.
- Tested at 1280px and 375px. Breakpoints: 980px (nav), 900px (about),
  860px (case studies), 760px (process), 720px (services, stats).
