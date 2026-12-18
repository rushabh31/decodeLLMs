# Reinforcement learning and few-shot learning

Primary PDFs read with `pdftotext -layout`. Page references below use PDF page numbers. The explanatory scenes, synthetic coordinates and rewards are original toy examples. The paper-results graphics redraw only reported measurements and calculated chance rates.

## Playing Atari with Deep Reinforcement Learning

Volodymyr Mnih, Koray Kavukcuoglu, David Silver, Alex Graves, Ioannis Antonoglou, Daan Wierstra and Martin Riedmiller, 2013. [Paper](https://arxiv.org/abs/1312.5602) · [PDF](https://arxiv.org/pdf/1312.5602)

- Section 3, pp. 3–4, defines the action value as expected discounted future reward. Algorithm 1, p. 5, chooses a random action with probability ε, otherwise a maximum estimated Q-value. It stores each transition, samples uniformly from replay, computes the one-step target and updates by squared error. The target for a terminal transition is the observed reward. The 2013 pseudocode uses Q with θ in its target. It does not show the periodically copied target network of the later Nature version.
- Section 4.1, pp. 5–6, stacks the most recent four preprocessed grayscale 84 × 84 images and predicts one action value per available action. Section 5 applies sign clipping to training rewards. The published training schedule used ε from 1 to 0.1 over the first million frames.
- Figure 2, p. 7, separates reward learning curves from estimated value curves. Table 1, p. 8, compares agent mean scores under an ε-greedy evaluation policy with ε = 0.05, and a human median after approximately two hours per game. Enduro DQN 470, Sarsa 129, human 368. Seaquest DQN 1,705, human 28,010. DQN passes the human in three of seven games. Distinguish the best-episode scores in the bottom table block from mean scores in the top block. Section 5.2 highlights the long timescales of games with larger human leads.
- Toy delivery route used for an 8 × 0.90 = 7.2 nonterminal update and an illustration of replay.

## Proximal Policy Optimization Algorithms

John Schulman, Filip Wolski, Prafulla Dhariwal, Alec Radford and Oleg Klimov, 2017. [Paper](https://arxiv.org/abs/1707.06347) · [PDF](https://arxiv.org/pdf/1707.06347)

- Equations 6–7 and Figure 1, p. 3, compare the vanilla probability-ratio term with the smaller of the vanilla and clipped terms. Figure 1 shows the right plateau for positive advantages and the left plateau for negative advantages. The objective caps improvement for an example rather than imposing a hard bound on policy probabilities. Equation 9 includes value and entropy terms in the combined objective.
- Algorithm 1, p. 5, alternates running the old policy, computing advantage estimates, optimizing for multiple epochs and copying the policy weights to the old policy.
- Table 1, p. 6, compares 21 runs per setting covering seven continuous-control environments and three seeds. On each environment the investigators linearly scale the mean reward of the final 100 episodes so random is zero and the best result is one. No clipping or penalty −0.39, clip ε = 0.1 gives 0.76, clip ε = 0.2 gives 0.82, ε = 0.3 gives 0.70. The main contributor to the negative average was the half-cheetah environment.
- Toy cart with old right nudge probability of 40%. With ε = 0.20 the sample ratio thresholds correspond to 32% and 48%.

## Dream to Control: Learning Behaviors by Latent Imagination

Danijar Hafner, Timothy Lillicrap, Jimmy Ba and Mohammad Norouzi. Preprint first posted 2019. ICLR 2020 paper, v3. [Paper](https://arxiv.org/abs/1912.01603) · [PDF](https://arxiv.org/pdf/1912.01603)

- Figure 3 and Algorithm 1, p. 3, separate model training, actor and value training in imagined trajectories, and environment interaction. Start imagined trajectories from states inferred from saved experience. The actor draws an action, transition model predicts the next state, and reward and value heads score it. Section 3, pp. 4–5, explains gradients through imagined trajectories, value bootstrapping and weighted aggregation of returns in Equations 5–6.
- In Section 4, pp. 5–6, image reconstruction can train the state even though the decoder is not used to train behavior in latent rollouts. Equations 9–10 describe the recurrent state-space model and its reconstruction, reward and latent consistency terms. The paper also compares reward-only and contrastive representation learning.
- Figure 4, p. 4, compares different imagination horizons across four tasks and demonstrates why the critic helps. Figure 6, p. 6, gives across-task mean return 823 for Dreamer and 332 for PlaNet at 5 × 10⁶ environment steps, and 786 for D4PG at 10⁸ steps. Results are averages over five seeds. Figure 8, p. 8, compares effects of different representation learning objectives.
- Toy cup rollout gives reward one at the destination, with a 0.90 discount for the synthetic critic. The paper uses a λ blend of multiple bootstrapped returns.

## Matching Networks for One Shot Learning

Oriol Vinyals, Charles Blundell, Timothy Lillicrap, Koray Kavukcuoglu and Daan Wierstra, NeurIPS 2016. [Paper](https://arxiv.org/abs/1606.04080) · [PDF](https://arxiv.org/pdf/1606.04080)

- Figure 1 and Equation 1, p. 2, show embeddings of support and query inputs, attention over support items, and an attention-weighted label sum. Section 2.1.1, p. 3, specifies a softmax of cosine alignment for the attention. Section 2.1.2, pp. 3–4, proposes full-context embeddings for support and query, with a bidirectional LSTM on the support sequence and an attention LSTM for the query.
- Section 2.2 and Equation 2, p. 4, describe episodes that sample a set of labels, a support set and a separate batch from the same classes. The objective is query log-likelihood conditional on the support set. Testing introduces new classes.
- Table 1, p. 5, reports 93.8% for Matching Networks vs. 88.0% for the Siamese network in 20-way one-shot Omniglot, selecting the no-fine-tuning rows for both. Uniform chance is 5%. Table 3, p. 7, compares ImageNet tests. On the harder dogs-only candidate set, Matching Networks reaches 58.8% against 59.8% for Inception feature matching. The headline random-class result for Matching Networks is 93.2%, not the dogs-only result.
- Toy tile angle runs between two orthogonal examples. Softmax uses exp(cos θ) and exp(sin θ), with dynamic shares rounded to whole percentages.

## Model-Agnostic Meta-Learning for Fast Adaptation of Deep Networks

Chelsea Finn, Pieter Abbeel and Sergey Levine, ICML 2017. [Paper](https://arxiv.org/abs/1703.03400) · [PDF](https://arxiv.org/pdf/1703.03400)

- Figure 1, p. 2, shows independent task-specific gradient paths from shared parameters. Equation 1 and Algorithm 1, p. 3, describe adapting a copy with support loss and improving the shared start through the task-specific loss after adaptation. Algorithm 2, p. 4, explicitly samples separate second batches for supervised tasks. The paper discusses second-order differentiation and a first-order approximation.
- Figure 2 and Figure 3, p. 6, compare adaptations of MAML and ordinary pretraining in sine-wave regression, where amplitude and phase vary across tasks. Figure 2 shows qualitative forecasts from five observations. In the toy harbor calculation only amplitude varies, with a known phase and a single correction closing 25% of the gap. For equal symmetric target amplitudes 2 and 4, the average post-adjustment squared loss is minimized at start 3.
- Table 1, p. 7, reports five-way one-shot miniImageNet MAML accuracy 48.70 ± 1.84% and fine-tuning baseline 28.86 ± 0.54%. The ± values are 95% confidence intervals over tasks. Uniform chance is 20%.

## Prototypical Networks for Few-shot Learning

Jake Snell, Kevin Swersky and Richard S. Zemel, NeurIPS 2017. [Paper](https://arxiv.org/abs/1703.05175) · [PDF](https://arxiv.org/pdf/1703.05175)

- Figure 1 and Equations 1–2, p. 2, compute each class prototype as the average of the embedded support examples and score classes with a softmax over negative distances. Algorithm 1, p. 3, separates support and query samples within sampled classes. Section 2.3 explains why the class mean minimizes total within-cluster divergence for Bregman divergences, including squared Euclidean distance.
- Section 3.2 and Table 2, pp. 5–6, use the Ravi and Larochelle data splits and average results over 600 miniImageNet test episodes. Five-way five-shot Prototypical Networks 68.20 ± 0.66%, Matching Networks with full-context embeddings 55.31 ± 0.73%. One-shot Prototypical Networks 49.42 ± 0.78%. Uniform chance across five classes is 20%.
- Figure 2, p. 6, varies the distance rule and the number of training classes per episode. The study distinguishes gains from changing distance and training settings. The labels represent the support classes, and one center works best when a class has a compact embedding cluster.
- Toy shell coordinates illustrate averaging, then squared distances from a movable query.
