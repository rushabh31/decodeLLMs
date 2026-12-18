export default [
  {
    heading: 'Why does averaging work with squared distance?',
    ref: '§2.2–2.3 · Equations 1–6',
    page: 3,
    text: 'Move the fan center to 1 when its three support points are 0, 2 and 4. The total squared distance is 1 + 1 + 9 = 11. Put the center at their mean, 2, and the total drops to 4 + 0 + 4 = 8. This is the minimum. Moving the center pulls it closer to some points and pushes it farther from others. Squaring makes the increased distance to a far-away point count more. The same argument applies coordinate by coordinate in a higher-dimensional map.\nThe paper gives a more general result for **Bregman divergences**, which include squared Euclidean distance. With one group per class and equal group weights, the softmax of negative divergences is the same calculation as assigning a point to groups in a corresponding exponential-family mixture. For squared Euclidean distance, the geometrical picture is equally weighted, spherical Gaussian groups of the same spread in embedding space. This is a modeling assumption. An embedded class split into two far-apart clusters can have a mean where few real examples land.'
  },
  {
    heading: 'How does a distance rule become a linear classifier?',
    ref: '§2.4 · Equations 7–8',
    page: 4,
    text: 'Expand the negative squared distance between query embedding z and prototype c. The result is −‖z‖² + 2c·z − ‖c‖². The first term is the same for every class, so softmax cancels it. The remaining class score is linear in z with weights 2c and constant offset −‖c‖². Thus the labeled support points actually determine the weights and offsets of a small classifier.\nFor the shell query at 4 and centers 2 and 5, the original scores are −4 and −1. Removing the common −16 leaves scores 12 and 15. The gap is still three, so the probabilities stay the same. The dividing line is straight in the embedding coordinates. The learned map from images to those coordinates can still be highly nonlinear and place a complex decision boundary in the original image space.'
  },
  {
    heading: 'What does a training episode change?',
    ref: '§2.2 and §2.5–2.6 · Algorithm 1',
    page: 3,
    text: 'An episode samples a subset of classes, support examples without replacement from each class, and separate labeled queries. Use the same learned encoder for support and query. Average the embedded support examples to create the prototype, then calculate the probability of the true class for each query. An optimizer reduces the average negative log probability. Because a prototype is built from encoded examples, the gradient can change how both a support image and a query image are represented. The centers are rebuilt for each episode.\nMatching Networks assign votes to individual examples. Prototypical Networks use one average location per class and then one distance comparison per class. With one support example per class their scoring rules can coincide when both use the same embedding and distance. With multiple examples they generally differ. A class with support points at 0 and 8 gives a center of 4, while an individual-vote method still judges how much each endpoint resembles a query at 4.'
  },
  {
    heading: 'Why can training with more choices help a five-way test?',
    ref: '§3.1–3.2 and Appendix B · Figure 2 and Table 5',
    page: 13,
    text: 'On Omniglot, the authors trained 60-way episodes and evaluated tasks with five or twenty candidate characters. On miniImageNet they train the main one-shot model with 30 classes per episode and the main five-shot model with 20, then test five-way tasks. The number of support images per class typically matches between training and testing. The authors suggest that tougher training episodes encourage finer distinctions. Below, all rows have five support and 15 query images per class during training. Evaluation averages 600 five-way five-shot test episodes. The intervals are 95% confidence intervals reported in Appendix B.',
    table: [
      ['Method and distance', 'Classes per training episode', 'Test accuracy'],
      ['Matching Networks, cosine', '20', '55.77 ± 0.69%'],
      ['Matching Networks, squared Euclidean', '20', '63.66 ± 0.68%'],
      ['Prototypical Networks, cosine', '20', '51.48 ± 0.70%'],
      ['Prototypical Networks, squared Euclidean', '5', '65.77 ± 0.70%'],
      ['Prototypical Networks, squared Euclidean', '20', '68.20 ± 0.66%']
    ],
    after: 'These runs use the same embedding architecture, making them a closer method comparison than copying the earlier Matching Networks results from another study. Switching distance helped both methods in this setup. With cosine at this configuration, the matching rule actually scored higher. The paper’s result depends on how the distance, prototype and episode construction work together.'
  },
  {
    heading: 'Where does a prototype come from with zero labeled photographs?',
    ref: '§2.7 and §3.3 · Figure 1 and Table 3',
    page: 7,
    text: 'A description of a new bird species can say what its plumage, bill and body look like even if there are no labeled photographs available for this task. The zero-shot variant learns a second map that takes a description into the same coordinate system as the image. The mapped description becomes the class prototype. The paper’s CUB-200-2011 experiment uses 312 numeric attributes per species and 1,024-dimensional GoogLeNet image features. The description prototypes are normalized to unit length while the image embeddings are unconstrained.\nThe researchers split the 200 bird species into 100 training, 50 validation and 50 test classes. On the 50-way test with no labeled photographs of the supplied classes, Prototypical Networks scored 54.6%. The strongest listed competing method using the same GoogLeNet feature type scored 50.9%. This approach relies on informative attributes that connect earlier images to unseen class descriptions. Without useful class information, it cannot construct a useful zero-shot center.'
  }
];
