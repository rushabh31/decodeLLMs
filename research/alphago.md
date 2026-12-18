# Mastering the game of Go with deep neural networks and tree search

Silver, Huang et al., Nature 529, 484–489 (2016), DOI 10.1038/nature16961. The Nature download redirected to HTML in this environment. The [Google DeepMind-hosted publisher PDF](https://storage.googleapis.com/deepmind-media/alphago/AlphaGoNaturePaper.pdf) contains the full 20-sheet edition and matches the Nature title and DOI.

- Figures 1–2 appear on PDF sheet 2, Figure 3 on 3, Figures 4–5 on 4 and Figure 6 on 5. Methods are on sheets 7–9. Sheets 10–20 contain Extended Data Tables 1–11, with no separately numbered extended figures.
- Figure 1 supplies the training pipeline; Figure 2 connects move accuracy, playing strength, and value error; Figure 3 gives the selection, expansion, evaluation and backup cycle. Methods gives the exploration bonus, virtual loss and async CPU/GPU execution details.
- Extended Data Table 1 gives formal and informal match outcomes, Table 3 policy accuracy and timing, Table 7 search components and Elo, and Tables 8, 10 and 11 the scalability tests. The formal October 2015 match was 5–0, with 3–2 in the informal games.
- The guide’s abstract search tree is invented. No real Go match position, move history, game interface or source diagram is recreated. Worked leaf mixture is 0.5 × 0.4 + 0.5 × (−1) = −0.3 at the same player perspective.
