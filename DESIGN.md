# Design guide for mengyang.dev

How the site should look and behave. Read this before changing any layout, color or component.

- To add or change **content** (news, papers, CV entries), see [UPDATING.md](UPDATING.md).
- The styles are in `assets/css/site.css`. If this guide and the CSS differ, the CSS is what is live. Update both together.

## 1. Principles

1. **Content first.** The most important thing comes first, and decoration stays quiet.
2. **The site is about the research.** The affiliation appears under the home page photo and on the CV, not in the header or footer.
3. **Consistent.** The same color, button or word means the same thing on every page.
4. **Detail on request.** Descriptions and citations open in place under an entry.
5. **Write things once.** Lists and the CV are built from the same files.

## 2. Fonts

**Inter Tight** (600, 700) for headings. **Inter** (400, 500, 600) for everything else. Both load from Google Fonts in `_layouts/default.html`.

| Text | Size | Weight |
|---|---|---|
| Hero headline | 3.25rem; 2.375rem on phones | 700 |
| Page title | 2.5rem | 700 |
| Home section title | 1.875rem | 600 |
| Year heading in lists | 1.625rem | 600 |
| CV section title | 1.375rem | 600 |
| Card title | 1.3125rem | 600 |
| Paper or talk title | 1.125rem | 600 |
| CV group heading | 1.0625rem | 600 |
| Body | 1rem | 400 |
| Authors, venues, notes | 0.9375rem | 400 |
| Small buttons, CV dates | 0.875rem | 500 |
| Months, topic tags | 0.8125rem | 600 |

- Use `rem`, not `px`, so that a visitor's browser text setting works.
- Nothing is smaller than 12 px (0.75rem), except the raised ‡, † and * marks.
- Keep running text to about 75 characters per line (`max-width: 44rem`).

## 3. Colors

Buffalo blue on white with cool grays. All colors are variables at the top of `site.css`. Use the variables, not new hex values.

| Variable | Light | Dark | Use |
|---|---|---|---|
| `--accent` | `#005BBB` | `#6AA8F0` | Links, main button, current page, icons |
| `--accent-hover` | `#003D7E` | `#9CC6F5` | Hover |
| `--on-accent` | `#FFFFFF` | `#0B1220` | Text on a filled button |
| `--bg` | `#FFFFFF` | `#0B1220` | Page and header |
| `--tint` | `#EEF4FB` | `#0F1B2E` | Hero, teaching cards, opened panels |
| `--foot` | `#F5F8FC` | `#0E1828` | Footer |
| `--slot` | `#D6E4F5` | `#1E3A5F` | Behind the photo while it loads |
| `--ink` | `#0F172A` | `#E5E7EB` | Headings, names, titles |
| `--body` | `#374151` | `#CBD5E1` | Text and details |
| `--muted` | `#4B5563` | `#94A3B8` | Dates and notes |
| `--line` | `#E5E7EB` | `#1F2937` | Dividers, card borders |
| `--border` | `#CBD5E1` | `#334155` | Button borders |

Topic tags (names and order are in `_data/topics.yml`):

| Topic | Light: text, background | Dark: text, background |
|---|---|---|
| AI & NLP (purple) | `#5531A7`, `#ECE6FB` | `#CBBAF9`, `#2C2350` |
| Lang & Cog (teal) | `#0B574C`, `#D8F1EB` | `#86DCCB`, `#10342F` |
| SLP (orange) | `#83400A`, `#FDEBD3` | `#F6BC85`, `#3B2512` |

### Rules

- **Blue means clickable.** Dates, labels and headings are never blue. Icons and the hero network are the only decorative uses.
- **Titles that link are not blue.** They use `--ink` and turn blue on hover. Links inside sentences are blue.
- Text contrast is at least 4.5:1 in light and dark.
- Dark mode follows the visitor's system setting. There is no switch.
- Never show meaning by color alone.

### Which text is darker

**Darken what a reader scans for, and keep the details around it gray.**

| Style | Use for |
|---|---|
| `--ink`, bold | Headings, degrees, positions, my name in author lists |
| `--ink`, regular | The name or title in a line with other details: paper titles, awards, students. Also small subheadings, such as universities under Teaching |
| `--body` | Details and lines with a single item: coauthors, venues, courses, journals, service |
| `--muted` | Dates, advisors, departments, notes |

If someone skims only the dark text, they should get the main point. If most of a section is dark, it is too much.

## 4. Layout

- Page width is at most 1120 px (`--wrap`), with 32 px side padding (20 px on small screens).
- Gaps: 8, 12, 20, 24 or 40 px; 64 px between home page sections.
- Corners: 6 px tags, 8 px buttons, 10 px panels, 12 px cards.
- Use thin lines and space to separate items. Only the open CV menu has a shadow.
- **Dates and years go on the left.** A date that repeats in the next row shows once, but stays readable for screen readers.
- A long name that wraps in a two-column list has an indented second line.
- Main break points: 900 px (buttons move under a paper), 800 px (CV section titles move above the text), 640 px (one column).
- No sideways scrolling at 320 px wide.

## 5. Page by page

### Header and footer
- Header: white with a thin line, site name on the left, menu on the right (on phones, on a second line). The current page is blue.
- Footer: `--foot` background and two short lines: copyright and credit, then "Last updated". It stays at the bottom of short pages.

### Home
- Order: hero, two research cards, then News and Recent publications side by side.
- **Hero:** full-width `--tint` band. Round photo (220 px; 160 px on phones) with the affiliation underneath, then headline, one-sentence tagline, buttons and profile links. One filled button; the others are outlined.
- **Hero network:** faint dots and lines in the accent color, drifting slowly and fading out toward the left. At most 70 dots; opacity 28% for dots and up to 20% for lines (34% and 26% in dark mode). It pauses when out of view. Only the home page has a hero.

### Publications
- Grouped by year, newest first. Month on the left, paper in the middle, buttons on the right.
- Each paper shows title, authors, venue and topic tags.
- Topic filters are above the list, in the order AI & NLP, Lang & Cog, SLP. Phones show the short names.
- Buttons use fixed names. "Code/Data" covers all supplementary material.
- Cite opens APA 7 and BibTeX. BibTeX has `doi` if there is one, and `url` only if there is not. Only words that must stay capitalized get braces.
- Papers have no pages of their own.

### Presentations
- Same layout as Publications. Lists selected talks; the note at the top links to the full list on the CV.
- Buttons in this order: Description, Slides or Poster, Video. No Code/Data and no Cite.
- The description matches the final presentation, not the submitted abstract.

### CV
- Section titles on the left, entries on the right. "Jump to section" is a dropdown that stays at the top.
- One date column on the left for every section.
- Author marks: ‡ shared first or corresponding authorship, † only corresponding author, * student mentee. The † note appears by itself once a paper uses it.
- Teaching is grouped by role, then university, newest first.
- No print or PDF button, no email line, no street address, no references, and no technical skills or languages sections. (Printing from the browser still gives a clean page.)

### News
- Grouped by year. Each month shows once.

### Site icon
- White Q (Inter Bold) with a light blue text cursor (`#8FC1FA`) on a `#005BBB` rounded square. The cursor stands for language meeting computing.
- The files are in `images/` and are linked in `_includes/head/custom.html`. `favicon.svg` is the original. After a change, remake the PNG and ICO files from it and raise the `?v=` number.

## 6. Buttons and links

| Type | Look | Class |
|---|---|---|
| Main | Filled blue | `.button--primary` |
| Secondary | Outlined, dark text | `.button--secondary` |
| Small, on an entry | Outlined, blue text, 36 px tall | `.pub-btn` |
| Filter | Outlined; filled when on | `.pub-filter` |

- One filled button per page, not counting filters that are on.
- Everything tappable is 44 px tall on phones and touch screens.
- A button that opens something in place has `aria-expanded` and a tinted background when open.

## 7. Motion

- Sections on the home page and CV fade up once as they scroll into view (18 px, 0.7 s).
- Nothing moves for visitors who turn on "reduce motion", and everything is visible without JavaScript.
- The code is in `assets/js/home.js`.

## 8. Files and links

- Host only PDFs that may be shared: open-access papers, accepted manuscripts, my own slides and posters. Link to the publisher for the rest.
- Paper PDFs: `qiu-etal-2026-word.pdf`. Slides and posters: `qiu_etal_2026_word_slides.pdf` or `..._poster.pdf`.
- Keep images small (the photo is under 100 KB).
- Keep drafts, backups and unused files out of this repository.

## 9. Before publishing a design change

For a larger change, make a mockup first and agree on it before editing files.

- [ ] Checked at 320, 768 and 1280 px, with no sideways scrolling
- [ ] Checked in light and dark mode
- [ ] Works with the keyboard, and the focus outline is visible
- [ ] Still fine with "reduce motion" on
- [ ] New PDF links open the right file
- [ ] CV section titles in `_data/cv.yml` were not renamed, or links to them were updated (the Presentations page links to `/cv/#conference-presentations`)
- [ ] The same CV change was made in the LaTeX CV, which is a separate copy
- [ ] This guide still matches the site
