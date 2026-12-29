# mengyang.dev

Personal academic website of Mengyang Qiu, built with Jekyll and hosted on GitHub Pages.
Designed in collaboration with Claude.

**To add news, publications or presentations, or change the CV or the home page, see [UPDATING.md](UPDATING.md).
For fonts, colors, layout and other design rules, see [DESIGN.md](DESIGN.md).**

## How the site is organized
- **Home** (`_layouts/home.html`, text in `_pages/about.md`): hero with photo, links and a
  faint drifting network (`assets/js/home.js`), two research cards, latest news and
  recent publications. The CV button opens the CV page.
- **News**: items in `_data/news.yml`; full archive at `/news/`.
- **Publications** and **Presentations**: one file per item in `_publications/` and
  `_presentations/`; PDFs, slides and posters in `files/`.
- **CV** (`/cv/`, `_pages/cv.html`): text in `_data/cv.yml`; papers and presentations come from
  `_publications/` and `_presentations/`.
- **Teaching** (`_pages/teaching.html`): links to SLP Education.
- **Design**: header, footer and styles in `assets/css/site.css` (Buffalo blue, Inter fonts,
  dark mode that follows the system setting).

## Credits

Built with [Academic Pages](https://github.com/academicpages/academicpages.github.io),
forked from [Minimal Mistakes](https://github.com/mmistakes/minimal-mistakes)
(both MIT-licensed; see [LICENSE](LICENSE)).
