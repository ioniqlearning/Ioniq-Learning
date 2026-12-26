# How to update the Ioniq Learning Academy website

Teacher-editable settings are kept in the source file `teacher-settings.js`. There is no editor or settings page on the public website.

## Edit an announcement

Open `teacher-settings.js` in the website source and edit the `announcements` list. Each announcement has:

- `category`: short label, such as `Admissions` or `Event`
- `title`: headline shown on the homepage and News page
- `message`: announcement text
- `date`: optional event date or time; it is not an expiry date
- `active`: `true` to show the announcement or `false` to hide it

The newest announcement goes at the bottom of the list and is displayed first. To add another, copy an existing object, change its text, and put a comma between list items. To end a notice, set `"active": false` or remove it from the list. The current shared notice is **Admissions open** and has no end date.

Keep the quotes, commas and braces in place so the file remains valid JavaScript. After editing, commit/publish the source file. The same announcements appear on the homepage and the News page for all four subjects.

The website is static, so edits are made in the source and then deployed; there is no public editing UI, account, server or external CMS.

## Page locations

| Page | File |
|---|---|
| Home | `index.html` |
| About | `Subpage/about.html` |
| Contact | `Subpage/contact.html` |
| Shared News | `Subpage/news.html` |
| Magazine (coming soon; linked from Home only) | `Subpage/magazine.html` |
| Privacy and terms | `Subpage/privacy.html`, `Subpage/terms.html` |
| Teacher-editable announcements | `teacher-settings.js` |

Each subject has its own pages under `Subpage/subjects/<subject>/`:

| Subject | Landing page | About | Courses | Routine | Results |
|---|---|---|---|---|---|
| Chemistry | `Subpage/subjects/chemistry.html` | `Subpage/subjects/chemistry/about.html` | `Subpage/subjects/chemistry/courses.html` | `Subpage/subjects/chemistry/routine.html` | `Subpage/subjects/chemistry/results.html` |
| Physics | `Subpage/subjects/physics.html` | `Subpage/subjects/physics/about.html` | `Subpage/subjects/physics/courses.html` | `Subpage/subjects/physics/routine.html` | `Subpage/subjects/physics/results.html` |
| Mathematics | `Subpage/subjects/mathematics.html` | `Subpage/subjects/mathematics/about.html` | `Subpage/subjects/mathematics/courses.html` | `Subpage/subjects/mathematics/routine.html` | `Subpage/subjects/mathematics/results.html` |
| Biology | `Subpage/subjects/biology.html` | `Subpage/subjects/biology/about.html` | `Subpage/subjects/biology/courses.html` | `Subpage/subjects/biology/routine.html` | `Subpage/subjects/biology/results.html` |

Confirm course, batch, schedule and result details with the academy before publishing them. Publish student names or identifying details only with permission.

## Other website changes

Academy contact details are in `Subpage/contact.html`; the founder photo is `assets/img/teacher.jpg`. Legacy root URLs redirect to the corresponding page under `Subpage/`. The root `404.html` stays at the repository root because Cloudflare Pages requires it there for its custom not-found page.

For a GitHub-based deployment, someone with repository access can edit `teacher-settings.js` on GitHub and commit the change. Cloudflare Pages then deploys the update automatically.
