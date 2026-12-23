export default [
  {
    heading: 'Why does averaging work with squared distance?',
    ref: '§2.2–2.3 · Equations 1–6',
    page: 3,
    text: "Place our fan references at 0, 2 and 4. A candidate center at 1 pays 1² + 1² + 3² = 11. At the mean 2, its cost is 2² + 0² + 2² = 8. Move the mean by d. The two outer terms are (2 + d)² and (2 − d)² and their linear parts cancel. With the middle term d², the total is 8 + 3d². Every nonzero shift raises the total. At 2.5, the shortcut predicts 8 + 3 × 0.25 = 8.75, matching the sum 6.25 + 0.25 + 2.25. The same calculation applies coordinate by coordinate.\nThe paper generalizes this idea to **Bregman divergences**, a family of distance-like quantities. One mean per class and equally weighted groups give the same probability calculation as softmax of negative divergences in a corresponding exponential-family mixture. With squared Euclidean distance the picture is a set of round Gaussian clusters of the same spread. If one label covers two far-separated clusters, its mean can land in almost empty space, so the training map needs to make plausible class centers.",
    after:'A center can minimize the spread of all the labeled fan shells and still misclassify the next one. Check the unfamiliar fan near the spiral center in the opening example. Which class would win on distance alone?'
  },
  {
    heading: 'Why does the class boundary come out straight?',
    ref: '§2.4 · Equations 7–8',
    page: 4,
    text: 'Use the shell at coordinate 4. Its squared distances to the fan and spiral centers, 2 and 5, are 4 and 1. Negate them so that closer scores higher. Can we get the same probabilities without squaring the query for each class?\nExpand −(z − c)² to get −z² + 2cz − c². With several coordinates, sum the expansion over the slots. That gives −‖z‖² + 2c·z − ‖c‖², where the double bars measure length and the dot sums products of matching entries.\nEvery class pays the same −‖z‖². Softmax divides away the common factor after exponentiation. At z = 4, removing −16 turns [−4, −1] into [12, 15]. The three-point gap survives. The remaining classifier uses 2c as its weights and −‖c‖² as its offset, both supplied by the support set.',
    after:'Set the fan and spiral scores equal, 4z − 4 = 10z − 25. Then 6z = 21, so the tie lies at 3.5. Check both columns at that setting. A straight boundary in these learned coordinates can correspond to a complicated boundary among the original photographs.'
  },
  {
    heading: 'What survives when the next class arrives?',
    ref: '§2.2 and §2.5–2.6 · Algorithm 1',
    page: 3,
    text: 'Draw a few classes for a training episode. Within each, choose labeled support photographs without replacement and reserve separate labeled queries. Send both through the same encoder. The mean of each support group gives a temporary center. Score each query by its distances to these centers.\nIf the true fan label gets probability 0.05, the penalty −ln(0.05) is about 3.00. Raise its probability to 0.50 and the penalty falls to 0.69. The optimizer follows gradients of the average penalty back through both the query and the support means. It updates the encoder. The next episode builds fresh centers.\nMatching Networks let individual examples vote. With one example per class, matching embeddings and the same distance, the two rules can agree. With references at 0 and 8, the prototype sits exactly on a query at 4. Individual votes still depend on two distances of four.',
    after:'Why set aside query photographs? A single support image sits on its own prototype by construction. A different photograph tests whether the updated encoder puts new members of a class near that center.'
  },
  {
    heading: 'How many rivals should a training episode include?',
    ref: '§3.1–3.2 and Appendix B · Figure 2 and Tables 5–6',
    page: 13,
    text: 'Keep the miniImageNet exam fixed at five classes with five support photos each. Change the competition during practice. The authors trained their main five-shot model with 20 classes per episode and the one-shot model with 30. On Omniglot they even used 60 training classes for tests with five or twenty choices.\nThe number of support examples per class usually stays matched. Adding rivals might force finer distinctions. Appendix B gives a way to test that idea while holding the embedding architecture fixed. Each training class in this comparison has five supports and 15 queries. The table reports averages over 600 five-way, five-shot test episodes with 95% confidence intervals.',
    table: [
      ['Method and distance', 'Classes per training episode', 'Test accuracy'],
      ['Matching Networks, cosine', '20', '55.77 ± 0.69%'],
      ['Matching Networks, squared Euclidean', '20', '63.66 ± 0.68%'],
      ['Prototypical Networks, cosine', '20', '51.48 ± 0.70%'],
      ['Prototypical Networks, squared Euclidean', '5', '65.77 ± 0.70%'],
      ['Prototypical Networks, squared Euclidean', '20', '68.20 ± 0.66%']
    ],
    after: 'At 20 training classes, changing prototypes from cosine to squared Euclidean distance adds 68.20 − 51.48 = 16.72 percentage points. Cosine sees direction. Squared distance also sees position along that direction. Matching Networks improve with the same switch and lead the cosine comparison.\nNow hold squared distance fixed. Moving from five to twenty classes adds 2.43 points for prototypes. At thirty the reported result slips to 66.79%. More rivals helped within a range in this experiment.'
  },
  {
    heading: 'Where can a new species get its center?',
    ref: '§2.7 and §3.3 · Figure 1 and Table 3',
    page: 7,
    text: 'Imagine a bird described by a curved bill and a second species with a short straight bill. The zero-shot variant learns two maps on familiar species. One maps photographs to points. The other brings written attributes into the same space. For an unseen species its description can place a center before a test photo arrives.\nOn CUB-200-2011, each species has 312 numeric attributes. Images start with 1,024 GoogLeNet features. The researchers constrain the mapped descriptions to unit length and leave image embeddings unconstrained. They divide the 200 species into 100 for training, 50 for validation and 50 for testing.\nOn the 50-way test with no labeled support photographs, the method reaches 54.6%. The best listed alternative with the same type of GoogLeNet features reaches 50.9%.',
    after:'Switch the source of the diamonds in the drawing. The query photo and distance rule stay in place. If two unseen species have identical attribute lists, the same description map gives them identical centers. Even a detailed photograph cannot break that tie by distance alone.'
  }
];
