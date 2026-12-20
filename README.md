# Samskritam Study Wiki

A lightweight, responsive study site for Sanskrit grammar and Sandhi. It brings together reference material, interactive flashcards, and quizzes based on the supplied study notes. The site uses static HTML, CSS, and JavaScript; it needs no build step, package installation, or external runtime dependencies.

## Study pages

- **Home (`index.html`)** — Main navigation and an overview of the study and practice pages.
- **Vowel Sandhi reference (`sandhi-reference.html`)** — Explains Yan, Vriddhi, Guna, Dīrgha, and Savarna Dīrgha rules, with sound mappings and worked examples.
- **Sandhi practice (`sandhi.html`)** — Interactive flashcards with two decks: check whether a Sandhi example is correct, or join word parts. Revealed answers include the correction and rule.
- **Grammar reference (`grammar-reference.html`)** — Covers noun cases and declensions (including dual forms of गुरु and neuter अस्थि and वस्तु), present and imperative verbs, future ability constructions, upasargas, cvi forms, and example sentences.
- **Week 1–12 cheatsheet (`cheatsheet.html`)** — A compact bilingual revision guide based on the Week 1 through 12 course notes, with a Tamil/English language switch and sections for grammar, verbs, cases, and Sandhi.
- **Complete source PDF (`Week1-through-12-cheatsheet.pdf`)** — The original 33-page course cheat-sheet, available for download from the wiki page.
- **Quizzes (`quizzes.html`)** — Three multiple-choice quizzes: 25 Sandhi questions, 25 Vibhakti questions, and a 50-question final review. Each question provides an explanation and progress feedback; finishing a quiz shows a score and review of missed answers.

## Interface and accessibility

- Responsive page layouts for narrow and wide screens, with shared navigation and visual styling.
- Keyboard support in Sandhi practice: **Space** reveals an answer and **← / →** moves between cards.
- Quiz and practice tabs support keyboard navigation and communicate interactive updates to assistive technology.
- Focus indicators, semantic page structure, and language annotations support accessible navigation and Sanskrit text.

## Project files

- `index.html`, `sandhi-reference.html`, `sandhi.html`, `grammar-reference.html`, `quizzes.html` — Static pages.
- `site.css` — Shared responsive styles.
- `sandhi.js` — Sandhi flashcard decks and interactions.
- `quizzes.js` — Quiz questions, scoring, and interactions.

## Run locally

The site has no build step or external dependencies. From the repository folder, start Python's built-in web server:

```powershell
python -m http.server 8000
```

Open [http://localhost:8000](http://localhost:8000) in a browser. Press **Ctrl+C** in the terminal to stop the server. Alternatively, open `index.html` directly, though some browser configurations work better when the site is served over HTTP.

## Push changes to `main`

Review the working tree, stage the intended changes, commit them, and push the current commit to the remote `main` branch:

```bash
git status
git add -A
git status
git commit -m "Describe your changes"
git push origin HEAD:main
```

Check the second `git status` output before committing to make sure only the intended files are staged. If the push is rejected because `main` has newer commits, merge the latest `main` into your current branch and retry; do not force-push:

```bash
git fetch origin
git merge origin/main
git push origin HEAD:main
```

## Publish with GitHub Pages

In the repository settings, enable GitHub Pages and select the `main` branch with the repository root as the source. The site is static, so no build command is needed.

## Study notes

Examples and paradigms are adapted from the supplied homework document. The references normalize some obvious person/number mismatches and inconsistent spellings; follow your course materials for any prescribed variants.
