# CLAUDE.md

Personal portfolio site for Oluwaseyi Salisu, served at **oluwaseyisalisu.com** (see `CNAME`; hosted on GitHub Pages). Audience: recruiters for 2027 new-grad software engineering roles.

## Stack
Plain static HTML and CSS, plus one small script for the lens switcher. No build step, no package manager, no tests. Pushing to `main` deploys.

To preview locally, run `python -m http.server 8123` in the repo root (or the `portfolio` entry in `.claude/launch.json`). Opening `index.html` as a file works too, but some previews block `script.js` that way.

## Files
- `index.html`: the whole site on one page. Order: `header.site-nav` → `.hero` (photo, name, role line, the diff, credentials, action buttons) → `#experience` (timeline) → `#projects` (4 `article.project`) → `#skills` → `#leadership` → `#contact` → footer.
- `style.css`: all styles, including the narrow-screen layout (`@media (max-width: 760px)`).
- `script.js`: the lens switcher (see below). Without it, every item simply shows.
- `assets/`: photos and `Oluwaseyi_Salisu_Resume.pdf` (linked from the nav, hero and contact).
  - `assets/icons/`: real tool and brand icons (Devicon, MIT; Simple Icons, CC0, recoloured to each brand's colour). The email and resume icons are inline Lucide SVGs (ISC) so they follow the button's text colour.
  - `assets/logos/`: square 256px logos shown beside each experience entry (`jnj.png`, `towson.png`, `headstarter.png`). Projects deliberately have no images.
- `_config.yml`: excludes `CLAUDE.md` and `docs/` from the GitHub Pages (Jekyll) build. Add any other non-site files there.
- `docs/superpowers/`: the redesign spec and plan (Dec 2026).

## Design rules
- Tokens live in `:root` in `style.css`: paper #F4F6FB, ink #14161F, graphite #5E6370, rule #E4E6EB, link #2347D6. Rose and mint are only for the hero diff.
- Lens colours: AI #2347D6, Research #4D7C0F, Full-stack #0F766E, Testing #BE185D. They appear only on the active lens button, the diff's added line and each item's lens tags. No violet.
- Fonts: Schibsted Grotesk for everything; IBM Plex Mono only inside the diff.
- The hero diff plus the lens switcher is the one bold element, and the diff is the only load-time motion (CSS keyframes, skipped under `prefers-reduced-motion`). Keep everything else quiet: no all-caps labels, numbered eyebrows, mono labels, cursor effects or fade-ins.
- Use real `<a href>` links, not `onclick` buttons.
- Content follows the resume PDF. Don't put the phone number on the site.

## Lens switcher
Buttons under the diff (All, AI, Research, Full-stack, Testing) highlight the matching experience and projects and fade the rest. Each lens has a shareable link: `#ai`, `#research`, `#full-stack`, `#testing`.
- Each `li.entry` and `article.project` carries `data-lens="ai research …"` and a matching `ul.lens-tags`. Keep the two in sync.
- The diff's added line for each lens lives in `LENSES` in `script.js`.
- Design: `docs/superpowers/specs/2026-12-12-lens-switcher-design.md`.

## Common edits
- **Add or change a project:** copy an `article.project` in `#projects` (h3, `.project-context`, `.lens-tags`, description, `.project-result`, `.project-stack`, `.project-links`), and set its `data-lens`. Credit teammates in `.project-context` for team work.
- **Add an experience entry:** add an `li.entry` to `ol.timeline` (date in `.entry-when`, then h3, `.entry-role`, `.lens-tags`, one-paragraph description), and set its `data-lens`.
- **Update the resume:** replace `assets/Oluwaseyi_Salisu_Resume.pdf` and keep the filename.
- **Restyle:** change the `:root` variables rather than hard-coding colours.

## Notes
- GitHub account is `github.com/iiamSeyi`. The flaky-test project lives on a teammate's account (`RellDoesCode/cosc490-flaky-test-predictor`).
- Old images from the previous design (`checkmark.png`, `education.png`, `email.png`, `experience.png`, `github.png`, `linkedin.png`, `images.png`, `istockphoto.jpg`, the 2024 screenshot, `instagram1-228.jpg`) are no longer used by the page.
- Some asset filenames contain spaces (e.g. the favicon `Untitled design (1)-jukebox-bg-removed.png`); reference them exactly.
