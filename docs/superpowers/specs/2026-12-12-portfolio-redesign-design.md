# Portfolio redesign — design

## Intent
Win 2027 new-grad software engineering roles. A recruiter skimming for under a minute should see: who Oluwaseyi is, the J&J internship and research, and four projects with real results.

## Goals
- Content matches the Dec 2026 resume (`assets/Oluwaseyi_Salisu_Resume.pdf`).
- Showcase 4 projects: Flaky Test Prediction (credit the 5-person team; repo `RellDoesCode/cosc490-flaky-test-predictor`), Student Task Manager (`iiamSeyi/student-task-manager`), Fake News Forensic (`iiamSeyi/Fake-News-Forensic`, Kaggle notebook as demo), Mutant Classifier GitHub Action (`iiamSeyi/mutant-classifier-action`).
- New sections: experience timeline, leadership.

## Non-goals / anti-goals
- No framework or build step. No phone number on the site.
- Not the current look: no near-black + acid green, numbered eyebrow labels, mono labels, custom cursor, marquee, per-section fade-ins, grid of identical cards.
- PQ-ACE and CleverCards AI are removed.

## Approaches
1. **Plain HTML/CSS/JS rewrite (chosen)** — matches the current GitHub Pages deploy, nothing new to maintain.
2. Astro/Next static site — adds a build step and tooling for a single page; rejected.

## Design (approved 2026-12-12)
- **Concept:** the hero reads like a code review of him: a two-line diff, `− writes code and hopes it works` (struck, rose) → `+ writes code, then tries to break it` (mint). Ties to his testing/mutation work. This is the one bold element; everything else is quiet.
- **Colour:** paper #F6F7F9, ink #15192B, graphite #5B6172, rule #DADDE4, link #2347D6; diff only: rose bg #FBE3E1 / text #B4232C, mint bg #DDF3E4 / text #1E7A3C. −/+ glyphs and strikethrough carry meaning without colour.
- **Type:** Schibsted Grotesk for everything; IBM Plex Mono only inside the diff.
- **Layout:** left-aligned single column, max ~1100px, section names in a narrow left margin column. Order: nav (name, links, Resume) → hero (photo, name, role line, diff, credential line, Email/Resume/GitHub/LinkedIn) → Experience timeline (J&J, Towson research, Headstarter) → Projects as full-width rows (title, context/team credit, description, key result, tags, links, screenshot slot) → Skills (resume groups, no proficiency levels) + Leadership (NSBE, RA) → Contact.
- **Motion:** one load sequence on the diff (strike the − line, then reveal the + line). `prefers-reduced-motion` shows the final state.
- **Mobile:** margin labels stack above sections; nav becomes a plain wrapped row of links.
- **Quality floor:** visible keyboard focus, real links (`<a>`) not `onclick` buttons, AA contrast, alt text.

## Left to the builder
- Exact copy for descriptions (from resume bullets, plain and specific).
- Screenshot slots: placeholders until the user supplies images; ask then.
- `_config.yml` must also exclude `docs/`.
