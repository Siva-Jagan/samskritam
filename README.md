# Samskritam Study Wiki

A lightweight, static study site for Sanskrit grammar. It includes references and interactive Sandhi flashcards based on the supplied homework document, styled after the linked Samskritam study-card page.

## Pages

- [Home](index.html) — links to the study pages and practice activities.
- [Vowel Sandhi](sandhi-reference.html) — Guna, Dīrgha, Yan, Vriddhi, and Savarna Dīrgha rules.
- [Sandhi Practice](sandhi.html) — flashcards for checking pairs and joining words.
- [Grammar Reference](grammar-reference.html) — noun cases, verb forms, sentence examples, upasargas, and cvi.
- [Quizzes](quizzes.html) — scored Sandhi and Vibhakti multiple-choice quizzes with explanations.

## Run locally

The site has no build step or external dependencies. To serve it locally:

1. Open a terminal in the repository folder.
2. Start Python's built-in web server:

   ```powershell
   python -m http.server 8000
   ```

3. Open [http://localhost:8000](http://localhost:8000) in your browser.
4. Press **Ctrl+C** in the terminal to stop the server.

Alternatively, open `index.html` directly in a browser.

## Practice controls

- **Show answer** reveals the current card’s answer and rule.
- **Previous / Next** moves between cards.
- **Restart** returns to the first card in the current deck.
- **Space** reveals the answer; **← / →** moves between cards.
- The practice tabs switch between checking example pairs and joining word parts.
- In [Quizzes](quizzes.html), choose Sandhi or Vibhakti, select one answer per question, and continue to see your score and review any missed answers.

## Publish with GitHub Pages

In the repository settings, enable GitHub Pages and select the `main` branch with the repository root as the source. The site is made of static HTML, CSS, and JavaScript files, so no build command is needed.
