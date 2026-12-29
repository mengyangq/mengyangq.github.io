# How to update mengyang.dev

The site is built by GitHub Pages (Jekyll) from this folder. Edit the files below,
commit and push, and the site rebuilds in a minute or two. The "Last updated" date in
the footer changes by itself every time the site is rebuilt.

## Add a news item
Open `_data/news.yml` and add an entry **at the top** (newest first):

```yaml
- date: "2027-01"
  text: "Paper accepted at *Venue 2027*: [Paper title](https://doi.org/...)."
  short: "Paper accepted at Venue 2027."   # optional, shorter text for the home page
```

- The home page shows the first 4 items. The News page (/news/) shows all of them, grouped by year.
- `text` is Markdown: `*italics*`, `[link text](url)`.
- Keep the quotes around `date` and `text`.

## Add a publication
Add a Markdown file to `_publications/` (copy an existing one as a template) and fill in
the fields between the `---` lines. Leave out any line you don't need; nothing goes below
the second `---`.

The file name becomes the citation key in the .bib file, so name it like
`qiu-etal-2027-word.md` (or `qiu-johns-2027-word.md` for two authors).

```yaml
title: "Title in Title Case"
authors: "Qiu, M., Castro, N., & Johns, B. T."   # APA style; page and .bib use this too
date: 2027-01-15                 # sets the year, the month and the order
venue: "Journal or proceedings"
topics: [ai-nlp, lang-cog]       # one or more of: ai-nlp, lang-cog, slp

# Buttons
link: "https://doi.org/..."      # DOI if there is one, otherwise the official page
pdf: "/files/name.pdf"           # optional
poster: "/files/name.pdf"        # optional
slides: "/files/name.pdf"        # optional
code_data: "https://..."         # optional: GitHub, OSF, ...
demo: "https://..."              # optional

# Citation (APA 7 and .bib)
type: journal                    # journal, conference, book, dissertation or preprint (also for submitted papers)
title_apa: "Title in sentence case"   # words capitalized here get {braces} in the .bib title
venue_apa: "..."                 # optional, only if the citation words the venue differently
volume: "35"                     # optional
issue: "5"                       # optional
pages: "2243–2261"               # optional (or the article number)

# CV page only (all optional)
cv_only: true                    # list it on the CV but not on the Publications page
status: "Submitted"              # note after the citation: Submitted, Under review, Accepted, ...
shared: ["Qiu, M", "Park, J"]    # gets ‡: shared first or corresponding authors (no last period)
corresponding: ["Qiu, M"]        # gets †: the only corresponding author (no last period)
students: ["Brisebois, Z"]       # gets *: student mentees (no last period)
```

The Publications page (order, topic filters, APA citation and .bib download) and the 4
newest papers on the home page update automatically, and so does the CV. Put PDFs in `files/`. Topic names
and their order are in `_data/topics.yml`.

## Add a presentation
Add a Markdown file to `_presentations/` (copy an existing one). Fields:

```yaml
title: "Title in Title Case"
authors: "Qiu, M., & Castro, N."   # APA style
date: 2027-05-18                   # sets the year, the month and the order
venue: "Conference name"
type: "Poster"                     # Poster, Virtual poster, Oral presentation, ...
location: "City, ST"               # or: Online
topics: [slp]                      # one or more of: ai-nlp, lang-cog, slp
slides: "/files/name.pdf"          # optional
poster: "/files/name.pdf"          # optional
video: "https://..."               # optional: YouTube, ...

# CV page only (all optional)
cv_only: true                      # list it on the CV but not on the Presentations page
cv_dates: "May 18–21"              # dates in the citation (otherwise just the month)
title_apa: "Title in sentence case"   # otherwise the title above
cv_note: "Best Poster Award"       # bold note after the citation
```

The text below the second `---` is a one-paragraph description. It opens with the
Description button; leave it empty and there is no button. Slides or posters go in `files/`. Presentations have no
pages of their own. The note at the top of the page is in `_pages/presentations.html`.

## Change the home page text
Everything on the home page (headline, tagline, the title under your photo, and the two
research cards) is at the top of `_pages/about.md`. You can also change how many news
items and publications the home page shows (`news_count`, `publications_count`).

## Add your email (shows the "Email me" button)
In `_config.yml`, under `author:`, fill in `email: "you@example.edu"`.
Without an email, the home page shows only the CV button.

## Update the CV
The CV page (/cv/) has two sources, so nothing is written twice:

- **Papers and presentations** come from `_publications/` and `_presentations/` (above).
- **Everything else** (education, positions, awards, teaching, students, service, ...) is in
  `_data/cv.yml`. Sections and entries show in the order they have in that file.

To add an entry, copy the one next to it and change the words. Keep the same indentation
and the quotes.

```yaml
# A course, committee or award
- {text: "Member, Curriculum Committee", date: "2027–Present"}

# A student
- {name: "Student Name", text: "Project title", date: "Spring 2027"}

# A job or degree, with smaller lines underneath
- text: "**Associate Professor**"
  date: "2027–Present"
  notes: ["Department, University"]
```

**Items that only the CV lists** (preprints, submitted papers, books, other presentations)
have their own file in `_publications/` or `_presentations/` too, plus one line:

```yaml
cv_only: true
```

Without that line, an item shows on its own page and on the CV.

**When a submitted paper is accepted or published**, change `type` to `journal` or
`conference`, update or delete `status`, add the link, topics and pages, and delete `cv_only`.

To get a PDF, print the page from the browser. It is laid out for paper.

## Change the photo
Replace `images/mengyang.jpg`. Keep it small: about 480 × 480 pixels, under 100 KB.

## Teaching
Edit `_pages/teaching.html` (links to SLP Education and its labs).

## Top menu
Edit `_data/navigation.yml`.

## Colors, fonts, layout
The design rules are in `DESIGN.md`. Read it before changing how anything looks.

All of the new design is in `assets/css/site.css`. Colors are variables at the top
(Buffalo blue `#005BBB`); the dark-mode colors are right below them. Dark mode follows
the visitor's system setting. The page frame (header, footer) is in
`_layouts/default.html`, `_includes/site-header.html` and `_includes/site-footer.html`;
the home page layout is `_layouts/home.html`.

## Motion on the home page and CV
The drifting network behind the top of the home page and the fade-up of sections as you
scroll (also on the CV page) are in `assets/js/home.js` (styles at the end of `assets/css/site.css`). Both stay
still for visitors who turn on "reduce motion". To turn the network off, delete the
`<canvas class="hero__net" ...>` line in `_layouts/home.html`.

## Old and unused files
The template's demo pages, old images, the previous CV and a full backup of the site
before the redesign were moved out of this folder, to `../_to_delete/`
(Desktop/websites/_to_delete). Delete that folder once you are happy with the new site.
