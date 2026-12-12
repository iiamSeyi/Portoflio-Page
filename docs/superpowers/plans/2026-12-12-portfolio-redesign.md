# Portfolio Redesign Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Replace the one-page portfolio with the approved "code review" redesign aimed at 2027 new-grad recruiters.

**Architecture:** Static `index.html` + one `style.css`; no JavaScript (the diff animation is CSS keyframes, the mobile nav is a wrapped row of links). `script.js` and `mediaqueries.css` are deleted.

**Tech Stack:** HTML, CSS, Google Fonts (Schibsted Grotesk, IBM Plex Mono). GitHub Pages.

**Spec:** `docs/superpowers/specs/2026-12-12-portfolio-redesign-design.md`

## Global Constraints
- Colours exactly: paper #F6F7F9, ink #15192B, graphite #5B6172, rule #DADDE4, link #2347D6, rose #FBE3E1/#B4232C, mint #DDF3E4/#1E7A3C (rose/mint only in the diff).
- Fonts: Schibsted Grotesk everywhere; IBM Plex Mono only inside the diff.
- No phone number. No all-caps labels, numbered eyebrows, middle-dot meta strings in body copy beyond the hero role/credential lines, mono labels, custom cursor, marquee, per-section fade-ins.
- Links are `<a href>` elements; external links open in the same tab except the resume PDF.
- Content comes from `assets/Oluwaseyi_Salisu_Resume.pdf`; projects: Flaky Test Prediction (5-person team credit), Student Task Manager, Fake News Forensic, Mutant Classifier Action.

## Review Focus
- Width 375px: diff lines wrap without horizontal scroll; nav links wrap.
- `prefers-reduced-motion: reduce`: diff shows final state immediately (strike + added line visible).
- Keyboard: every link shows a visible focus ring on paper background.
- Missing screenshot: project rows look intentional without an image (no empty box).
- Colour-blind: − / + glyphs and strikethrough present, not colour alone.

---

### Task 1: Markup and content
**Files:** Modify `index.html`; delete `script.js`, `mediaqueries.css`.
- [ ] Write the page: `header.site-nav` (name, Experience/Projects/Skills/Contact anchors, Resume link) → `section#top.hero` (photo `assets/IMG_6808.jpeg`, `h1` name, role line, `div.diff` with `p.diff-del` and `p.diff-add`, credential line, actions) → `section#experience` (`ol.timeline`, 3 `li`) → `section#projects` (4 `article.project`) → `section#skills` (grouped `dl`) + `section#leadership` → `section#contact` → `footer`. Each section: `h2.section-name` in the margin column + `.section-body`.
- [ ] Verify: page loads in the browser pane with no console errors and no 404s for assets.

### Task 2: Styles and motion
**Files:** Rewrite `style.css`.
- [ ] Tokens as CSS variables; grid `minmax(8rem, 12rem) 1fr` for margin labels collapsing to one column under 760px; type scale from 1rem body (1.0625rem, line-height 1.6) up to clamp() h1.
- [ ] Diff animation: `.diff-del` strike line grows (`@keyframes strike`), `.diff-add` fades/unclips after; wrapped in `@media (prefers-reduced-motion: no-preference)`.
- [ ] Verify Review Focus items 1–5 in the browser pane at 1280px and 375px.

### Task 3: Docs and ship
**Files:** Modify `CLAUDE.md`.
- [ ] Update CLAUDE.md to the new structure (no script.js/mediaqueries.css, new sections, token list).
- [ ] Commit (with the earlier known-issue fixes) — push only on the user's go-ahead.
