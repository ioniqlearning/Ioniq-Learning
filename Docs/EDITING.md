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

## Update fees and mock exam routines

In `teacher-settings.js`, edit the `fees` values to publish the confirmed amounts for IGCSE / O Level, AS Level and A2 Level. Until amounts are entered, the homepage displays **To be announced**. Keep the level labels unless the academy changes its course levels.

Each subject has its own mock-exam page and editable list in `mockRoutines`: `chemistry`, `physics`, `mathematics` and `biology`. In the relevant list, fill in each row's `date`, `day`, `paper` and `time`. Duplicate a row if that subject has more than one paper. The subject pages are under `Subpage/subjects/<subject>/mock-routine.html`; they are linked from each subject landing page and weekly routine. Do not publish unconfirmed exam dates.

## Update the quizzes

The Chemistry, Physics, Mathematics and Biology landing pages each have a 10-question multiple-choice quiz. The questions and explanations are in the matching `quizzes` list in `teacher-settings.js`.

Each question has:

- `question`: the prompt
- `options`: four answer choices, in A-to-D order
- `answer`: the correct choice letter (`A`, `B`, `C` or `D`)
- `explanation`: the explanation shown after the student checks their answers

Keep exactly 10 complete questions in each subject list. The current questions are general practice, not tied to a specific exam board; have a teacher review the answers before changing or publishing them. Quiz answers are checked in the visitor's browser and are not sent to the academy.

## Update the videos

The Chemistry video library lives on `Subpage/subjects/chemistry/videos.html`. The list of videos is the `videos` block in `teacher-settings.js`.

Each video has:

- `title`: the lesson name shown under the poster
- `duration`: the running time, such as `3:20`
- `src`: path to the `.mp4` file in `assets/videos/`
- `poster`: path to a still image in `assets/img/videos/`

The first video in the list is shown as the large featured tile. To add a video, put the file in `assets/videos/`, a poster still in `assets/img/videos/`, copy an existing entry and edit it. Keep file names lowercase with hyphens, not spaces. Video files must stay under 25 MB each (the Cloudflare Pages limit) and the browser can only play them if they are `.mp4` (H.264). A poster image is optional; without one the card shows a hatched placeholder.

The videos are served from the academy's own site; nothing is loaded from YouTube or social media.

## Page locations

| Page | File |
|---|---|
| Home (fees and FAQ) | `index.html` |
| About | `Subpage/about.html` |
| Contact | `Subpage/contact.html` |
| Shared News | `Subpage/news.html` |
| Magazine (coming soon; linked from Home only) | `Subpage/magazine.html` |
| Privacy and terms | `Subpage/privacy.html`, `Subpage/terms.html` |
| Teacher-editable announcements | `teacher-settings.js` |
| Subject quizzes | Landing pages under `Subpage/subjects/` |

Each subject has its own pages under `Subpage/subjects/<subject>/`:

| Subject | Landing page | About | Courses | Routine | Mock exam routine | Results |
|---|---|---|---|---|---|---|
| Chemistry | `Subpage/subjects/chemistry.html` | `Subpage/subjects/chemistry/about.html` | `Subpage/subjects/chemistry/courses.html` | `Subpage/subjects/chemistry/routine.html` | `Subpage/subjects/chemistry/mock-routine.html` | `Subpage/subjects/chemistry/results.html` |
| Physics | `Subpage/subjects/physics.html` | `Subpage/subjects/physics/about.html` | `Subpage/subjects/physics/courses.html` | `Subpage/subjects/physics/routine.html` | `Subpage/subjects/physics/mock-routine.html` | `Subpage/subjects/physics/results.html` |
| Mathematics | `Subpage/subjects/mathematics.html` | `Subpage/subjects/mathematics/about.html` | `Subpage/subjects/mathematics/courses.html` | `Subpage/subjects/mathematics/routine.html` | `Subpage/subjects/mathematics/mock-routine.html` | `Subpage/subjects/mathematics/results.html` |
| Biology | `Subpage/subjects/biology.html` | `Subpage/subjects/biology/about.html` | `Subpage/subjects/biology/courses.html` | `Subpage/subjects/biology/routine.html` | `Subpage/subjects/biology/mock-routine.html` | `Subpage/subjects/biology/results.html` |

Chemistry also has a video library page: `Subpage/subjects/chemistry/videos.html` (list edited in `teacher-settings.js`, see "Update the videos" above).

Confirm course, batch, schedule and result details with the academy before publishing them. Publish student names or identifying details only with permission.

## Other website changes

Academy contact details are in `Subpage/contact.html`; the founder photo is `assets/img/teacher.jpg`. Legacy root URLs redirect to the corresponding page under `Subpage/`. The root `404.html` stays at the repository root because Cloudflare Pages requires it there for its custom not-found page.

For a GitHub-based deployment, someone with repository access can edit `teacher-settings.js` on GitHub and commit the change. Cloudflare Pages then deploys the update automatically.
