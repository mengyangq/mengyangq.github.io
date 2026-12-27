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
type: journal                    # or: conference
title_apa: "Title in sentence case"   # words capitalized here get {braces} in the .bib title
venue_apa: "..."                 # optional, only if the citation words the venue differently
volume: "35"                     # optional
issue: "5"                       # optional
pages: "2243–2261"               # optional (or the article number)
```

The Publications page (order, topic filters, APA citation and .bib download) and the 4
newest papers on the home page update automatically. Put PDFs in `files/`. Topic names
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
Replace `files/CV_MQ.pdf` with the new PDF (keep the same file name). The CV button on the
home page opens this PDF in a new tab. There is no separate CV page.

## Change the photo
Replace `images/mengyang.jpg`. Keep it small: about 480 × 480 pixels, under 100 KB.

## Teaching
Edit `_pages/teaching.html` (links to SLP Education and its labs).

## Top menu
Edit `_data/navigation.yml`.

## Colors, fonts, layout
All of the new design is in `assets/css/site.css`. Colors are variables at the top
(Buffalo blue `#005BBB`); the dark-mode colors are right below them. Dark mode follows
the visitor's system setting. The page frame (header, footer) is in
`_layouts/default.html`, `_includes/site-header.html` and `_includes/site-footer.html`;
the home page layout is `_layouts/home.html`.

## Home page motion
The drifting network behind the top of the home page and the fade-up of sections as you
scroll are in `assets/js/home.js` (styles at the end of `assets/css/site.css`). Both stay
still for visitors who turn on "reduce motion". To turn the network off, delete the
`<canvas class="hero__net" ...>` line in `_layouts/home.html`.

## Old and unused files
The template's demo pages, old images, the previous CV and a full backup of the site
before the redesign were moved out of this folder, to `../_to_delete/`
(Desktop/websites/_to_delete). Delete that folder once you are happy with the new site.
