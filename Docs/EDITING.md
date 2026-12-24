# How to edit the Ioniq Learning Academy website

This guide is for the teacher. No coding knowledge is needed — just a text editor.

---

## 1. Which file is which

| Page | File |
|---|---|
| Home | `index.html` |
| About | `about.html` |
| Old Chemistry URLs | Redirect to their subject pages; edit the files under `subjects/chemistry/` |
| Contact | `contact.html` |

Each subject now has its own pages. Edit only that subject's folder to update it:

| Subject | About | Courses | Routine | Results |
|---|---|---|---|---|
| Chemistry | `subjects/chemistry/about.html` | `subjects/chemistry/courses.html` | `subjects/chemistry/routine.html` | `subjects/chemistry/results.html` |
| Physics | `subjects/physics/about.html` | `subjects/physics/courses.html` | `subjects/physics/routine.html` | `subjects/physics/results.html` |
| Mathematics | `subjects/mathematics/about.html` | `subjects/mathematics/courses.html` | `subjects/mathematics/routine.html` | `subjects/mathematics/results.html` |
| Biology | `subjects/biology/about.html` | `subjects/biology/courses.html` | `subjects/biology/routine.html` | `subjects/biology/results.html` |

The matching `subjects/<subject>.html` file is that subject's landing page. Schedule and results pages for Physics, Mathematics and Biology request confirmation rather than publishing unconfirmed details.

---

## 2. Updating subject information

Edit only the matching subject folder. Before publishing, confirm course names, fees, schedules and results with the academy. Keep the existing confirmation message when information is not yet verified.

## 3. Updating the teacher's photo

The academy-wide About page (`about.html`) displays `assets/img/teacher.jpg`.

To replace it, use a portrait image with a 4:5 crop and save it as `assets/img/teacher.jpg`. The frame uses `object-fit: cover`, so it crops without stretching. If the filename changes, update the image `src` in `about.html`.

## 4. Updating a routine

Open `subjects/<subject>/routine.html` for the relevant subject and edit its schedule text. Do not copy a schedule from another subject. Confirm the days and times with the academy before publishing.

---

## 5. Publishing results

Update `subjects/<subject>/results.html` only after the outcome is verified. Get the student's or guardian's permission before publishing a name, initials or other identifying details.

---

## 6. Contact details

Open `contact.html` to update academy-wide contact details:

- Phone
- WhatsApp
- Messenger link
- Facebook page URL
- Instagram profile URL
- Address

For a clickable link, wrap the text like this:

```html
<a href="https://wa.me/8801XXXXXXXXX">WhatsApp</a>
```

---

## 7. Publishing the change

After saving, the site updates the next time the files are pushed to GitHub.
Cloudflare Pages deploys automatically within about one minute.

If you edit on GitHub's website: open the file → pencil icon → make the change → **Commit changes**.
