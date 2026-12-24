# IONIQ LEARNING CHEMISTRY ACADEMY — website

Static website for **IONIQ LEARNING CHEMISTRY ACADEMY** — O Level and A Level Chemistry coaching, Dhaka.

Built by **MDSUWasi** ([github.com/MDSUWasi](https://github.com/MDSUWasi)) as a gift to the academy. Hosted free on Cloudflare Pages, source on GitHub.

---

## What is in this repository

```
index.html          Home — hero, highlights, the method
about.html          About the teacher and the academy
courses.html        O Level, A Level AS and A2
routine.html        Batch days and times (table)
results.html        Student results — placeholder cards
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

There is no build step, no framework and no server. Every page is plain HTML.

---

## How to edit

The places that still need the teacher's own words are wrapped in a tag that
looks like this:

```html
<span class="slot" title="...">...</span>
```

and appear on the page in monospace with a dashed underline. To replace one:

1. Open the `.html` file in any text editor (VS Code, Notepad, gedit).
2. Search for the placeholder text, for example `batch size`.
3. Replace the text between the `>` and `<`.
4. Save, then commit and push — Cloudflare Pages deploys automatically.

Do **not** change anything inside `<svg>...</svg>` unless you are confident — those are the technical drawings.

---

## Themes

The site has two themes:

- **Light** — drafting paper (default)
- **Dark** — blueprint sheet

The toggle is the ☀ / ☾ button in the header. The chosen theme is remembered in the visitor's browser.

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
4. Build settings: framework = **None**, build command = empty, output directory = `/`.
5. Deploy. The site will be live at `https://ioniq-learning.pages.dev` within a minute.

No custom domain is required. If a domain is added later, it is the academy's decision and cost.

Each HTML page includes a canonical URL and page-specific search and social metadata. Replace `preview.png` to change the image shown when sharing a site link. `robots.txt` and `sitemap.xml` are served from the site root.

---

## Credits

Designed and developed by **MDSUWasi** — [github.com/MDSUWasi](https://github.com/MDSUWasi). 

Words from the developer: I just created the programming part and absolutely not responsible for any other things.
