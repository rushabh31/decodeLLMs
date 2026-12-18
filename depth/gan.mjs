export default [
  {
    heading:'Write the game as two measurable goals',
    ref:'§3 · Equation 1 · Algorithm 1',
    page:3,
    text:`Call the generator G, the noise seed z, and the discriminator D. A real card x contributes log D(x) to the discriminator’s objective. A generated card G(z) contributes log(1 − D(G(z))). Both terms rise when D assigns higher probability to the correct source. In the original minimax game, G tries to lower the second term and D tries to raise the sum of both terms.

Algorithm 1 samples fresh groups of real examples and noise seeds. It takes k discriminator updates with G fixed, then draws another group of seeds for a generator update with D fixed. The experiments used k = 1 and stochastic gradients with momentum, which carries some of the previous update forward. Updating D all the way to its best possible fit at every turn would be computationally expensive and could overfit a finite training set.\nA logarithm makes a confident mistake strongly costly. If a real card gets score 0.1, its contribution is log(0.1), far below the contribution log(0.9) from a correctly scored real card. On a generated card the same comparisons use one minus the score. The two terms encourage D to recognize the source in whichever direction its current guess fails.\nThe generator’s output distribution comes from applying the same learned drawing rule to many seeds. Across alternating turns, its changes alter the examples the discriminator can use, so each network is training against a moving opponent.`
  },
  {
    heading:'Why did the generator need a stronger signal?',
    ref:'§3 · Equation 1 and following discussion',
    page:3,
    text:`Early in training the fake cards can be easy to spot. Suppose D gives a fake card a probability of 0.01. The minimax generator term log(1 − 0.01) is about −0.01 and changes very slowly as the discriminator’s internal score shifts. That is the saturation problem.

The paper proposes maximizing log D(G(z)) instead. One way to see the effect is to write the discriminator’s probability as a sigmoid of its internal score. At probability p = 0.01, the minimax term has slope −p = −0.01 with respect to that score. The alternative log p has slope 1 − p = 0.99. \nMinimizing the first and maximizing the second both push that score upward. The larger slope can send a stronger learning signal through D to the generator, provided the score depends on what the generator draws. This alternative keeps the same desired fixed point.\nThe probability is the result of compressing an internal score through a sigmoid, which maps any real value between zero and one. When the score is deep in the fake region, moving it modestly can produce almost no change in the probability. Giving the logarithm of that tiny probability a higher value as a training objective still supplies a large gradient.\nThink of the generator as needing directions toward a better drawing while its examples are still poor. The alternative gives more useful guidance in that phase, but it cannot create any direction at all if the discriminator’s score is insensitive to the generator’s current changes.`
  },
  {
    heading:'Why does a perfect discriminator settle on fifty-fifty?',
    ref:'§4.1 · Proposition 1 · Theorem 1 · Equations 2–6',
    page:4,
    text:`Hold G fixed and consider all the cards matching a particular image x. Let p_data(x) be how often that image occurs in the real distribution and p_G(x) how often it occurs in the generated distribution. The best D assigns p_data(x) ÷ (p_data(x) + p_G(x)) wherever their sum is positive. In the toy case with 50% real 7s and 100% generated 7s, that gives 0.5 ÷ 1.5 = 1/3 for the label “real” when a 7 is shown.

Plug that optimal D back into the game and the generator objective becomes −log 4 plus twice the **Jensen–Shannon divergence**, a symmetric measure of the difference between the two distributions. This divergence is zero exactly when the distributions match. The minimum value is then −log 4, and D gives 1/2 everywhere the distributions assign weight.\nThe ideal score for one image follows from a ratio. If both model and data produce that image twice as often as another image, their odds against each other at that image are still the same. D cares about whether an image is disproportionately common in one source.\nMatching every relative frequency removes all such clues under equal sampling from the two sources. A poorly trained discriminator can also give 0.5 everywhere when distributions differ. Its confidence alone therefore cannot establish that a real generator has reached the theorem’s ideal.`,
    after:'Proposition 2’s convergence argument assumes enough capacity, an optimal D at every step, and generator updates that improve the objective directly in the space of distributions. Actual training makes finite updates to network weights and only approximates these assumptions.'
  },
  {
    heading:'Check fidelity and variety with the experiments',
    ref:'§5 · Table 1 · Figures 2–3',
    page:6,
    text:`The authors trained generators on MNIST handwritten digits, the Toronto Face Database, and CIFAR-10. Noise entered only at the bottom of the generator, whose activations combined rectifiers and sigmoids. The discriminator used maxout units, which choose the maximum among several learned responses, and dropout during training. Figure 2 shows random draws and places a nearest training example beside each row. This can reveal obvious copying in the illustrated examples. Figure 3 varies the seed along straight paths and shows the marks changing as it moves.

For a quantitative check, the authors fit a smooth density estimate by placing a Gaussian bump around each generated sample. They selected the bump width using a validation split and scored held-out real examples. Changing the width changes the overlap between bumps. In the toy plot, the point between generated samples gets very little density when the bumps are narrow. Higher held-out scores indicate more probability assigned under that estimate. They are proxy scores because the method does not directly return the probability of an image.\nThe Parzen density estimate puts a smooth region of probability around each generated point. Imagine a row of generated digits with a training example almost halfway between two samples. Narrow bumps can assign little probability near that midpoint, while wider bumps assign more. A width that makes density overlap smoother can also assign probability to images far from any convincing sample.\nVisually similar outputs and a stronger test density estimate are separate observations. The first is easier to inspect locally and the second depends on the estimation procedure and the complexity of pixel space.`,
    table:[
      ['Method','MNIST estimated log likelihood','Toronto Faces estimate'],
      ['Deep belief net','138 ± 2','1909 ± 66'],
      ['Stacked contractive autoencoder','121 ± 1.6','2110 ± 50'],
      ['Deep generative stochastic network','214 ± 1.1','1890 ± 29'],
      ['Adversarial nets','225 ± 2','2057 ± 26']
    ],
    after:'The paper warns that the estimate has high variance and performs poorly in high dimensions. GANs led the listed MNIST proxy scores. The stacked contractive autoencoder’s estimated score was higher on faces, using standard errors computed across dataset folds. For MNIST the standard errors are computed across test examples.'
  },
  {
    heading:'What the method makes easy, and what it leaves hard',
    ref:'§6 · Table 2 · §7',
    page:7,
    text:`A trained generator can produce a sample with one forward pass from a fresh seed. It avoids running a long sampling chain and can use ordinary backpropagation during training. The trade-off is that the model represents the distribution through a sampler. It does not provide an explicit, tractable probability for a given example.

The authors also warned that G can map too many seeds to one output if it is optimized too strongly while D stays fixed. Drawing convincing 7s would not make up for missing 1s in the real distribution. Alternating the updates is intended to make the discriminator’s feedback track the current generator. It does not guarantee that finite networks will cover every kind of example. Conditional generation and learned inference were proposed extensions in §7. The experiments in this paper focused on the original, unconditional setup.\nA sampling chain generates intermediate states, often taking many steps before producing a usable example. This GAN directly transforms a noise vector into an image. The trade-off is visible when a user asks how likely a particular drawing was. Seeing a few outputs generated from a few seeds gives little information about all the seeds that might produce that image.\nIf the discriminator’s feedback stays fixed for too long, drawing more of one convincing case can improve the generator’s local objective. Updating the reader gives it the chance to turn that imbalance into a new criticism.`
  }
];
