# Lens switcher — design (approved 2026-12-12)

Builds on `2026-12-12-portfolio-redesign-design.md`. Goal: a recruiter remembers his **range**; "distinct" means something to interact with. Keep the diff hero, photo, experience timeline and all content; restyle only.

## Approaches
1. **Lens switcher (chosen):** buttons All / AI / Research / Full-stack / Testing under the diff. A lens rewrites the diff's `+` line and highlights matching experience and projects, fading the rest. Each lens has a link (`#ai`, `#research`, `#full-stack`, `#testing`).
2. "Run the tests" claims suite — a one-time trick, shows rigour more than range.
3. "Approve" the diff — fun once, says little.

## Rules
- Lens colours (only on the active button, the `+` line and each item's lens tags): AI #2347D6, Research #4D7C0F, Full-stack #0F766E, Testing #BE185D. Page is white #FFFFFF and ink #14161F; no violet.
- Tagging: J&J = AI; Towson research = Research, Testing; Headstarter = Full-stack, AI; Flaky Test = Research, Testing, AI; Task Manager = Full-stack, AI, Testing; Mutant Classifier = Research, Testing; Fake News = AI. Skills, leadership and contact are never faded.
- `+` lines: All "writes code, then tries to break it"; AI "builds AI that people actually use"; Research "researches why tests lie"; Full-stack "ships full-stack apps, sign-in to database"; Testing "breaks its own code on purpose".
- Buttons are `<button aria-pressed>`; a polite live region says "Showing 5 of 7 for AI". Hash updates with `history.replaceState` (no jump); loading with a lens hash applies it.
- Without JavaScript the buttons are hidden and everything shows. Under reduced motion, no transitions.
- From the taste skill: hover/press feedback on buttons and links, visible focus, plain copy. Skipped (company-site rules that fight "simple"): one section per screen, stock photographs, dealt palettes, the gate.
