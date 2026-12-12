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
Add a Markdown file to `_publications/` (copy an existing one as a template).
Set `category: cogsci` (Language and Cognition) or `category: nlp` (Natural Language Processing),
and a `date:`. The 4 newest publications appear on the home page automatically.
Put the PDF in `files/`.

## Add a presentation
Add a Markdown file to `_presentations/` (copy an existing one). Slides or posters go in `files/`.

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
