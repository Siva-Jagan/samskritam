# Samskritam Study Wiki

A lightweight, responsive study site for Sanskrit grammar and Sandhi. It brings together reference material, interactive flashcards, and quizzes based on the supplied study notes. The site uses static HTML, CSS, and JavaScript; it needs no build step, package installation, or external runtime dependencies.

## Study pages

- **Home (`index.html`)** — Main navigation and an overview of the study and practice pages.
- **Vowel Sandhi reference (`sandhi-reference.html`)** — Explains Yan, Vriddhi, Guna, Dīrgha, and Savarna Dīrgha rules, with sound mappings and worked examples.
- **Sandhi practice (`sandhi.html`)** — Interactive flashcards with two decks: check whether a Sandhi example is correct, or join word parts. Revealed answers include the correction and rule.
- **Grammar reference (`grammar-reference.html`)** — Covers noun cases and declensions (including dual forms of गुरु and neuter अस्थि and वस्तु), present and imperative verbs, future ability constructions, upasargas, cvi forms, and example sentences.
- **Week 1–12 cheatsheet (`cheatsheet.html`)** — A compact bilingual revision guide based on the Week 1 through 12 course notes, with a Tamil/English language switch and sections for grammar, verbs, cases, and Sandhi.
- **Complete source PDF (`Week1-through-12-cheatsheet.pdf`)** — The original 33-page course cheat-sheet, available for download from the wiki page.
- **Quizzes (`quizzes.html`)** — Three multiple-choice quizzes: 25 Sandhi questions, 25 Vibhakti questions, and a 70-question final review. The topic quizzes provide instant feedback; the final review shows every question in Sanskrit and English and, after submission, gives a mark plus each selected answer, the correct choice, and an explanation.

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

The site has no build step or external dependencies. In Bash, change to the repository folder (the one containing `index.html`) and start Python's built-in web server:

```bash
cd /path/to/samskritam
python3 -m http.server 8000 --bind 127.0.0.1
```

Open [http://127.0.0.1:8000/](http://127.0.0.1:8000/) or [http://127.0.0.1:8000/index.html](http://127.0.0.1:8000/index.html) in a browser. Keep the terminal running while you use the site; press **Ctrl+C** there to stop the server.

If `python3` is not available in your Bash environment (for example, Git Bash on Windows), try `python -m http.server 8000 --bind 127.0.0.1` instead. If the page returns **404**, stop the server, change to the folder containing `index.html`, and start it again. If port 8000 is already in use, use another port, such as `8001`, and open `http://127.0.0.1:8001/`.

## Commit and push changes

Run these commands from the repository folder. Review your current branch and changes, stage only the files you intend to commit, inspect the staged changes, then commit and push the current branch:

```bash
git status --short --branch
git branch --show-current
git remote -v
git diff
git add README.md quizzes.html quizzes.js site.css
git diff --cached --check
git diff --cached
git commit -m "Describe your changes"
git push origin HEAD
git status --short --branch
```

Replace the example file names with the files you changed. To stage every change instead, review the working tree and use this in place of the targeted `git add` command:

```bash
git add -A
```

`git push origin HEAD` pushes to the matching branch on `origin`; it does not merge the branch into `main`.

If you are publishing a new branch for the first time, set its upstream with:

```bash
git push --set-upstream origin agents/samskritam-wiki-page-build
```

Replace the branch name with the output of `git branch --show-current` if you are publishing a different branch.

To propose changes for `main`, push your working branch and open a pull request targeting `main`. Avoid pushing directly to `main` unless that is your project's agreed workflow. If a push is rejected because the remote branch has new commits, fetch and integrate those changes before retrying; do not force-push:

```bash
git fetch origin
git merge origin/<your-branch-name>
git push origin HEAD
```

## Publish with GitHub Pages

In the repository settings, enable GitHub Pages and select the `main` branch with the repository root as the source. The site is static, so no build command is needed.

## Study notes

Examples and paradigms are adapted from the supplied homework document. The references normalize some obvious person/number mismatches and inconsistent spellings; follow your course materials for any prescribed variants.
