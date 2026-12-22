# How to edit the Ioniq Learning Academy website

This guide is for the teacher. No coding knowledge is needed — just a text editor.

---

## 1. Which file is which

| Page | File |
|---|---|
| Home | `index.html` |
| About | `about.html` |
| Courses | `courses.html` |
| Routine | `routine.html` |
| Results | `results.html` |
| Contact | `contact.html` |

---

## 2. Replacing a placeholder

All placeholders look like this in the source:

```html
<span data-edit="[what to write here]">[what is shown now]</span>
```

On the page they appear in a monospace font with a dashed underline.

Steps:

1. Open the file in a text editor.
2. Press Ctrl+F (or Cmd+F) and search for the placeholder, for example `[Teacher's name]`.
3. Replace the text between the `>` and the `<` with the real detail.
4. Save the file.

Example — before:

```html
<strong data-edit="[Teacher's name]">[Teacher's name]</strong>
```

after:

```html
<strong>Md. Kamrul Islam</strong>
```

You may remove the `data-edit="..."` part when you fill a field.

---

## 3. Adding the teacher's photo (About page)

The About page (`about.html`) is a notebook page with a taped photo frame on the right.

1. Put the photo file in `assets/img/` and name it exactly `teacher.jpg`
   (a portrait crop, 4:5 ratio, about 800 × 1000 px, under 300 KB).
2. Done. The page already contains this line, which hides itself until the file exists:

```html
<img src="assets/img/teacher.jpg" alt="Zayed Joy, Founder & Teacher"
     onerror="this.style.display='none'">
```

3. To change the file name, edit that `src="..."` value and delete the
   `data-edit="..."` attribute on the div above it.

The image fills the frame with `object-fit: cover`, so any 4:5 photo will sit
correctly without being stretched.

<!-- old note about the About page -->
### (old) Adding a photo elsewhere

1. Put the image file in `assets/img/`.
2. In any page, replace a placeholder paragraph with:

```html
<img src="assets/img/teacher.jpg" alt="Photo of the teacher" style="max-width:100%">
```

---

## 4. Editing the routine table

Open `routine.html`. Each row is one line that looks like:

```html
<tr><td>[Saturday]</td><td>[O Level — Batch A]</td><td>[16:00 – 17:30]</td><td>[Room 1]</td></tr>
```

Change the four values in order: **day**, **batch**, **time**, **room**.
To add a row, copy a row and change the values. To remove a row, delete the whole line.

---

## 5. Adding a result card

Open `results.html`. Copy one block:

```html
<div class="result">
  <div class="grade">[A*]</div>
  <div class="name">[Student name]</div>
  <div class="meta">[Year · Subject · Board]</div>
</div>
```

Paste it where you want it and edit the three lines.
**Only add a student's name if the student or guardian has agreed.**

---

## 6. Contact details

Open `contact.html`. Replace each line in the list:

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
