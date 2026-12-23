export default [
  {
    heading:'Write the game as two measurable goals',
    ref:'§3 · Equation 1 · Algorithm 1',
    page:3,
    text:"Hand the discriminator one real card x and one card drawn by G from seed z. With D(x) as its probability of the real label, D tries to increase log D(x) + log(1 − D(G(z))). Calling a real card real at 0.9 gives log(0.9). Calling it real at 0.1 gives the much lower log(0.1). For the generated card the logarithm rewards a small D(G(z)). Under the original minimax objective G tries to reduce that second term by making its drawing look real to the current D.\n\nIn Algorithm 1, sample real cards and independent seeds for k discriminator updates with the generator’s weights held fixed. Then draw fresh seeds and update G while holding D’s weights fixed. The generator still differentiates its score through D during its own step. The experiments took k = 1 and used stochastic gradients with momentum. Optimizing D all the way in each turn costs additional computation and can make it fit the finite training set too closely before G gets another turn."
  },
  {
    heading:'Why did the generator need a stronger signal?',
    ref:'§3 · Equation 1 and following discussion',
    page:3,
    text:"While the judge easily spots fakes, suppose it assigns our drawn 7 probability p = 0.01. In the minimax generator objective, log(1 − p) is about −0.010. To compare derivatives, use the discriminator’s raw score before its sigmoid. The sigmoid derivative is p(1 − p), so the derivative of log(1 − p) with respect to that raw score is −p = −0.01. Minimizing the term does favor raising the raw score, with only a small gradient at this point.\nThe paper’s alternative maximizes log p. Its slope is 1 − p = 0.99 at the same point. Both objectives push the score upward; the alternative supplies 99 times the derivative magnitude at this invented probability. That factor can help early training as long as the raw score responds to the weights through the generated image. The desired matching point remains the same."
  },
  {
    heading:'Why does a perfect discriminator settle on fifty-fifty?',
    ref:'§4.1 · Proposition 1 · Theorem 1 · Equations 2–6',
    page:4,
    text:"Suppose we draw an equal number of cards from the real and generated decks. Real cards are half ones and half sevens, and the generator currently draws only sevens. For a batch with 100 cards of each source, we expect 50 real sevens and 100 generated sevens. A reader who sees a seven assigns probability 50 ÷ 150 = 1/3 to the real source. In general the ideal D’s real probability at image x is p_data(x) ÷ (p_data(x) + p_G(x)) whenever that denominator is positive. If both decks produce an image with the same frequency, it supplies no source clue and the probability is 1/2.\n\nSubstitute the optimal D into the minimax objective. The resulting expression for G is −log 4 plus twice the Jensen–Shannon divergence between the data and generated distributions. The divergence is zero exactly when the distributions match. So the minimum of the ideal game gives D = 1/2 on the support. A discriminator that has learned nothing can also output 1/2; the theorem needs the best discriminator for each G.",
    after:"Proposition 2 derives convergence assuming enough capacity, an optimal discriminator at every step and improvements made directly to the generated distribution. A real training run uses finite weight updates and approximate best responses."
  },
  {
    heading:'Check fidelity and variety with the experiments',
    ref:'§5 · Table 1 · Figures 2–3',
    page:6,
    text:"Figure 2 shows generated MNIST digits, Toronto faces and CIFAR-10 samples. It puts the nearest training example to each row’s rightmost sample in the adjacent column. Seeing two different strokes on a generated and a nearby training seven can rule out an exact copy for that pair. Figure 3 moves along straight lines between noise seeds and shows how outputs change along the path. The authors feed noise into the bottom of G, use rectifier and sigmoid activations in G, and train a maxout discriminator with dropout. A maxout unit takes the largest of several learned responses.\n\nTo score held-out real images, put a Gaussian bump around each generated sample and sum the bumps into a Parzen estimate of density. Choose the bump width on validation examples. In the toy view a point midway between two generated samples gets little density from narrow bumps and more from wider ones. Too much width gives probability to points far from convincing samples. The reported held-out score is a likelihood under the estimated density, since G itself supplies samples instead of a tractable image probability.",
    table:[
      ['Method','MNIST estimated log likelihood','Toronto Faces estimate'],
      ['Deep belief net','138 ± 2','1909 ± 66'],
      ['Stacked contractive autoencoder','121 ± 1.6','2110 ± 50'],
      ['Deep generative stochastic network','214 ± 1.1','1890 ± 29'],
      ['Adversarial nets','225 ± 2','2057 ± 26']
    ],
    after:"The paper reports high variance and limitations of Parzen estimates in high dimensions. The GAN leads the listed MNIST proxy scores, while the stacked contractive autoencoder scores higher on faces. Their standard errors use test examples for MNIST and dataset folds for the Toronto Face Database."
  },
  {
    heading:'What the method makes easy, and what it leaves hard',
    ref:'§6 · Table 2 · §7',
    page:7,
    text:"After training, one forward evaluation of G turns a fresh noise seed into a picture. Ordinary gradients train the generator, and drawing that picture takes no iterative sampling chain. Answering how probable a particular image is takes a different calculation, because many noise seeds might map to it and the network does not expose their aggregate probability.\n\nReturn to the two-digit deck. Making a convincing seven is one accomplishment. A generator that produces sevens for every seed still misses the half of the real deck showing ones. If a fixed discriminator rewards sevens most, pushing G too far on that temporary objective can map more seeds to similar sevens. Alternating gives D the chance to react to the new imbalance, with no finite-network guarantee of matching all cases. Section 7 proposes conditional generation and learned inference as extensions. The paper’s sample experiments use the unconditional generator."
  }
];
