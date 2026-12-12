# CLAUDE.md

Personal portfolio site for Oluwaseyi Salisu, served at **oluwaseyisalisu.com** (see `CNAME`; hosted on GitHub Pages).

## Stack
Plain static HTML/CSS/JS. No build step, no package manager, no tests. Pushing to `main` deploys.

To preview locally, open `index.html` in a browser or run `python -m http.server` in the repo root.

## Files
- `index.html`: the whole site on one page. Sections in order: desktop nav + hamburger nav, `#profile`, marquee strip, `#about`, `#experience`, `#projects`, `#contact`, footer.
- `style.css`: main styles. Theme variables in `:root` (`--bg`, `--surface`, `--text`, `--muted`, `--accent` #c8f060, fonts Syne / DM Mono / Instrument Serif from Google Fonts).
- `mediaqueries.css`: breakpoints at 1400px, 1200px (desktop nav hidden, hamburger shown) and 600px (custom cursor hidden).
- `script.js`: `toggleMenu()` (hamburger, called via inline `onclick`), custom cursor dot + trailing ring, scroll reveal (an IntersectionObserver adds `.visible` to `.reveal` elements).
- `assets/`: images, icons and `Oluwaseyi_Salisu_Resume.pdf` (the Resume button opens it).

## Common edits
- **Add or change a project:** copy a `.details-container.color-container` card in `#projects` (image `.project-img`, `.project-title`, two `.project-btn` buttons for GitHub and Live Demo).
- **Add or change a skill:** add an `<article>` (checkmark icon + `h3` name + `p` level) inside the matching `.article-container` in `#experience`.
- **Update the resume:** replace `assets/Oluwaseyi_Salisu_Resume.pdf` and keep the filename, since `index.html` links to it.
- **Animate on scroll:** add class `reveal` to the element.
- **Restyle:** change the `:root` variables in `style.css` rather than hard-coding colours.

## Conventions
- Links and buttons use inline `onclick="location.href='...'"` / `window.open(...)`; keep it consistent.
- Some asset filenames contain spaces (e.g. the favicon `Untitled design (1)-jukebox-bg-removed.png`); reference them exactly.

## Known issues
- GitHub links are inconsistent: the profile icon uses `github.com/iiamseyi`, the project buttons use `github.com/oluwaseyi-salisu` (and point to the profile, not each repo).
- `assets/arrow.png` and the DALL·E `.webp` are unused.
- `.btn-color-2` is defined twice in `style.css`.
- Footer copyright year is 2025.
