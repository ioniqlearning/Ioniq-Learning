# Ioniq Learning Academy — website

Static website for **Ioniq Learning Academy** — subject-based O Level and A Level coaching in Uttara, Dhaka.

Built by **MDSUWasi** ([github.com/MDSUWasi](https://github.com/MDSUWasi)) as a gift to the academy. Hosted free on Cloudflare Pages, source on GitHub.

---

## What is in this repository

```
index.html          Home — subject directory
about.html          About the academy and its subjects
subjects/
  chemistry.html    Chemistry landing page
  chemistry/        Chemistry about, courses, routine and results
  physics.html      Physics landing page
  physics/          Physics about, courses, routine and results
  mathematics.html  Mathematics landing page
  mathematics/      Mathematics about, courses, routine and results
  biology.html      Biology landing page
  biology/          Biology about, courses, routine and results
_redirects          Redirects old Chemistry routes to their subject pages
contact.html        Phone, WhatsApp, Messenger, Facebook, Instagram, map
404.html            Not-found page
privacy.html        Privacy policy
terms.html          Terms of use
assets/css/style.css   One stylesheet for every page (two themes inside)
assets/js/main.js      Theme toggle, mobile menu, footer year — no dependencies
assets/img/logo.svg    The mark used on the site
assets/img/favicon.svg Browser tab icon
preview.png            Social sharing preview image (Open Graph and Twitter)
Docs/EDITING.md    Step-by-step guide to editing text
LICENSE            MIT licence (open source)
_headers            Security headers for Cloudflare Pages
robots.txt          Search-engine settings
sitemap.xml         Page list for search engines
```

Each subject has its own landing page and subpages. To update a subject independently, edit the files in its matching `subjects/<subject>/` folder; subject schedules and results should only be published after they are confirmed. Academy-wide information belongs on `about.html` or `contact.html`.

There is no build step, no framework and no server. Every page is plain HTML.

---

## How to edit

Edit a subject's files in `subjects/<subject>/` and academy-wide information in `about.html` or `contact.html`. The old root Chemistry course, routine and results files are legacy routes; update the corresponding subject page instead. See [`Docs/EDITING.md`](Docs/EDITING.md) for details.

Do **not** change anything inside `<svg>...</svg>` unless you are confident — those are the technical drawings.

---

## Themes

The site has two themes:

- **Light** — drafting paper (default)
- **Dark** — blueprint sheet

The toggle is the ☀ / ☾ button in the header. The chosen theme is remembered in the visitor's browser.

Subject pages also have distinct palettes: Chemistry keeps the default colors, Physics is blue-toned, Mathematics is creamy, and Biology is green-toned. These palettes adapt to the selected light or dark theme.

To change colours, edit the tokens at the top of `assets/css/style.css`:

```css
:root { --bg: ...; --ink: ...; --accent: ...; }
[data-theme="dark"] { --bg: ...; --ink: ...; --accent: ...; }
```

---

## Hosting

1. Create a GitHub account and a new repository named `ioniq-learning`.
2. Upload this folder's contents (or `git push` them).
3. In Cloudflare: **Workers & Pages → Create → Pages → Connect to Git** → choose the repository.
4. Build settings: framework = **None**, build command = empty, output directory = `.` (repository root).
5. Deploy. The site will be live at `https://ioniq-learning.pages.dev` within a minute.

No custom domain is required. If a domain is added later, it is the academy's decision and cost.

The subject pages have individual titles, descriptions and canonical URLs. The old root Chemistry course, routine and results URLs redirect to their subject-specific pages. Replace `preview.png` to change the shared image shown when sharing a site link. `robots.txt` and `sitemap.xml` are served from the site root.

---

## Credits

Designed and developed by **MDSUWasi** — [github.com/MDSUWasi](https://github.com/MDSUWasi). 

Words from the developer: I just created the programming part and absolutely not responsible for any other things.
