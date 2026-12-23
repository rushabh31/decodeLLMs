export default [
  {
    heading: 'Which part is learned and which part comes from the examples?',
    ref: '§2.1–2.1.1 · Equation 1 and Figure 1',
    page: 2,
    text: "Encode the unlabeled tile with f and each reference tile with g. The paper’s learned encoders can share weights or perform different transformations for those roles. Compare the query with each reference and apply softmax over the set. The resulting weights attach to the cards’ labels. The embedding rule is learned, while the studio names arrive in the current exhibit.\nIn the companion drawing, the Reed tiles get 0.30 and 0.25 and Cove gets 0.45, giving Reed 0.55 against Cove 0.45. A curator could discover the second card was mislabeled and change its studio from Reed to Cove. In the basic image-only comparison the three weights stay the same, but the class totals change to Reed 0.30 and Cove 0.70. One correction in the support data flips the decision without another training step. If a new photograph replaces a support item, its score can change the denominator and shift the other shares as well.",
    after:'A quick check on the relabeling is to add the two totals. They still sum to one because every support image sends its entire weight to exactly one label.'
  },
  {
    heading: 'How can a reference set change what the model notices?',
    ref: '§2.1.2 and Appendix A · Equations 3–6',
    page: 10,
    text: "The same Reed tile can get a different representation when the images in the current reference set suggest a different distinction. The full-context encoder reads its list of support features in both directions, adding the learned contexts from the two passes to each support item. The computation can depend on list order even though a task’s examples are described as a set.\n\nThe query then uses its recurrent state to choose weights over those supports. Suppose one read uses weights 0.75 on Reed’s feature [1, 0] and 0.25 on Cove’s [0, 1]. The weighted sum is [0.75, 0.25], carried into the recurrent state for the next read along with the original query features through a shortcut. After a fixed number of reads, the refined representation makes its cosine comparison with each context-aware support and predicts a label.",
    after:"Replace the first support feature with [4, 0] and keep the same weights. The read becomes [3, 0.25], showing that a feature sum has no requirement to be a probability distribution. The final attention is normalized over the support examples. Their weights still sum to one after grouping by class."
  },
  {
    heading: 'What exactly does a training episode optimize?',
    ref: '§2.2 · Equation 2',
    page: 4,
    text: "A practice episode draws classes, puts some labeled examples in a support set, and holds back separate queries from the same classes. Matching Networks maximizes the average across episodes of the sum of query log probabilities for correct labels. A query whose true answer Reed gets 0.25 contributes −ln(0.25) ≈ 1.39 to the loss. At 0.75 it contributes about 0.29. The gradients reach both encoders through the similarity and vote. Test episodes can use the learned comparison rule on new labels. The paper marks optional support-set fine-tuning separately because it also changes the model weights.",
    after:"With two Reed supports, the loss sees their combined probability. Shifting a little of the vote from one Reed tile to another preserves that total. If the closest individual tile is ambiguous, the encoder can still help by supporting the correct class through more than one example."
  },
  {
    heading: 'When did full context and more examples help?',
    ref: '§4.1.1–4.1.2 · Tables 1–3',
    page: 7,
    text: "A dog’s outline can separate it from a bicycle and lamp. Choosing among dog breeds calls for details such as the coat and muzzle. The other classes that appear together during episode training set the comparisons the encoder practices. Omniglot gives 1,623 symbols from 50 alphabets with 20 drawings each. The authors train on 1,200 symbols and augment with right-angle rotations. Full context gives little measured improvement there. Their original miniImageNet uses 100 classes of 600 images at 84 × 84, with 80 classes for training and 20 test classes. In the rows without support fine-tuning, full context raises one-shot accuracy from 41.2% to 44.2% and five-shot from 56.2% to 57.0%.",
    table: [
      ['Original miniImageNet model', 'Fine-tuning', 'One example per class', 'Five examples per class'],
      ['Baseline classifier with cosine features', 'No', '36.6%', '46.0%'],
      ['Matching Networks', 'No', '41.2%', '56.2%'],
      ['Matching Networks with full context', 'No', '44.2%', '57.0%'],
      ['Matching Networks with full context', 'Yes', '46.6%', '60.0%']
    ],
    after: "The full ImageNet split experiment holds out 118 classes in each condition. On random holdouts, Matching Networks gets 93.2% versus 87.6% for Inception matching. For held-out dog breeds, the result is 58.8% versus 59.8%. The authors suggest that randomly assembled practice classes did not prepare the network to separate closely related dogs. Both settings need their own difficulty context, and later miniImageNet papers can use different splits."
  },
  {
    heading: 'Does the same scheme work when the examples are sentences?',
    ref: '§4.1.3 · One-shot language modeling',
    page: 8,
    text: "Read the query “The baker kneaded the ____.” A support sentence “The ____ rose in a warm bowl” has label “dough.” Both offer a clue to what material belongs in the blank. A sentence about a baker buying an oven shares a topic without calling for the same missing word. Matching Networks takes five target words as its current labels, with disjoint support and query sentences. The experiment also holds out the test target words as labels during training.",
    table: [
      ['Five-way missing-word setup', 'Accuracy'],
      ['Uniform chance', '20.0%'],
      ['Matching Networks · one support example per word', '32.4%'],
      ['Matching Networks · two support examples per word', '36.1%'],
      ['Matching Networks · three support examples per word', '38.2%'],
      ['Language-model oracle · trained on all words', '72.8%']
    ],
    after: "Giving three instead of one support sentence per label changes the total from 5 to 15 references. Measured accuracy rises from 32.4% to 38.2% with the larger set. The oracle comparison learns from all words before testing, which supplies a different amount of information about the task."
  }
];
