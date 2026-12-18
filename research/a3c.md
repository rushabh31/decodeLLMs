# Asynchronous Methods for Deep Reinforcement Learning

Mnih et al., ICML 2016. The [arXiv v2 PDF](https://arxiv.org/pdf/1602.01783v2) has 19 PDF sheets. Sections 4 and Supplementary Algorithms S1–S3 specify the local-to-shared updates; Section 5 describes Atari, TORCS, MuJoCo and Labyrinth. The Supplementary experimental setup on sheet 12 specifies the Atari rollout limit, network heads, entropy coefficient, optimizer and target-network frequency.

- Figure 1 appears on sheet 5; Figure 2 on 7; Figures 3–4 on 8. Figures S5–S6 appear on 15, S7 on 16, S8–S9 on 17 and S10–S11 on 18. S1–S3 are algorithms, not additional figures.
- Table 1 on sheet 5 gives means and medians over 57 games using human starts. Table 2 on sheet 6 gives time-to-score ratios for seven games. Appendix Table S3 on 19 gives raw results.
- Figure 1 averages five selected asynchronous configurations out of 50, while DQN varies five seeds at fixed hyperparameters. Supplementary Figures S5 and S11 examine learning-rate sensitivity. All teaching warehouses and individual rewards are invented.
- Worked values at discount 0.9 are 2.8 for the second move and 2.52 for the first with a bootstrap value of 2. With a terminal second move the first target is 0.9.
