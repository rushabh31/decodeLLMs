export default [
  {
    heading: 'Which part is learned and which part comes from the examples?',
    ref: '§2.1–2.1.1 · Equation 1 and Figure 1',
    page: 2,
    text: 'A Matching Network has a learned way to describe a query and a learned way to describe each support example. The paper calls these encoders f and g. They can share weights, and the model can also use separate transformations for the two roles.\nFor each query it compares f(query) with g(example) for every support item. A softmax across those similarities makes a distribution over items. To get a distribution over labels, add the weights of all items carrying each label.\nIn the next drawing, three labeled cards serve as the support items. First compare the photographs. The network assigns weights of 0.30, 0.25 and 0.45 in display order. This step of distributing the query’s weight across the available examples is called **attention**.\nThe weights are learned functions of the images. The labels attached to the cards come from the exhibit. This is a form of memory whose size grows with the number of examples. Each extra support example contributes a separate comparison and changes the denominator used to normalize the votes.',
    after:'Trace the top arrow first. Reed A sends 0.30 into the Reed total. Reed B adds 0.25 to that same destination. Cove A takes its entire 0.45 to a different destination. The three image comparisons become two label totals, each with a clear source.\nSuppose a curator discovers that Reed B was mislabeled and changes only its card to Cove. For the basic image comparison, the three similarities stay fixed. Reed now receives 0.30 and Cove receives 0.25 + 0.45 = 0.70. The prediction reverses without retraining a single weight. This flexibility also makes a bad reference label consequential.'
  },
  {
    heading: 'How can a reference set change what the model notices?',
    ref: '§2.1.2 and Appendix A · Equations 3–6',
    page: 10,
    text: 'With **full-context embeddings**, the same tile can get a different description when it is surrounded by different support examples. A recurrent network keeps a running memory as it reads a list. Here the model reads the support features from first to last and again in reverse.\nIt adds information from both passes to each item’s own features. The order of the list is part of this implementation, despite the task being described as a set.\nThe query encoder also makes several reads. Each read forms a weighted sum of the current support features, using its query state to decide the weights. That sum goes back into the query’s recurrent state for the next read. A shortcut preserves the original image features during this refinement.\nFinally, the model uses the context-dependent query and support descriptions to compute the ordinary cosine-based label vote. The inner reads supply information for the query representation. The final vote supplies the predicted label.',
    after:'Look at the two slots in the context calculation. Reed contributes [1, 0] scaled by 0.75 and Cove contributes [0, 1] scaled by 0.25. Adding slot by slot produces [0.75, 0.25]. This is a description the query encoder can use when deciding what to look at on its next pass.\nIn this small example the pair happens to resemble a probability distribution. Imagine changing Reed’s feature to [4, 0] while keeping the same read weights. The resulting context would be [3, 0.25]. Features can have many coordinates and arbitrary sizes. It is the final vote over labels that must sum to one.'
  },
  {
    heading: 'What exactly does a training episode optimize?',
    ref: '§2.2 · Equation 2',
    page: 4,
    text: 'Draw a small list of classes from the distribution of practice tasks. Sample examples for the support set and a separate batch of queries from those same classes. Predict every query from the support set. Then maximize the sum of the log probabilities assigned to the queries’ correct labels, averaged over practice episodes.\nA small correct-label probability incurs a large loss. If a Reed query receives 0.25 for Reed, its negative log probability is about 1.39. At 0.75 the loss is about 0.29. Either loss can update the encoders through the softmax and the separate item comparisons.\nThe procedure teaches the encoder to solve the same kind of small-label puzzles it will face later. New classes can use the existing comparison rule immediately. The paper also reports optional fine-tuning on the test-time support set in some experiments. It labels those rows separately because fine-tuning changes the model weights after seeing the examples.',
    after:'At 5% for the correct answer the loss is about 3.00. At 95% it is about 0.05. The logarithm makes a confidently wrong answer especially costly. Getting a little more confident on an already easy query cannot make up for neglecting that difficult example.\nSuppose the query comes from Reed and the support set has two Reed tiles. The loss sees the sum of their votes. Moving weight from one Reed tile to the other while keeping the total fixed changes nothing in that example’s loss. The training signal asks the encoder to recognize the studio even when the closest individual tile is ambiguous.'
  },
  {
    heading: 'When did full context and more examples help?',
    ref: '§4.1.1–4.1.2 · Tables 1–3',
    page: 7,
    text: 'Practice recognizing a dog among a bicycle, a lamp, a train and a tree, and a broad outline may be enough. Practice choosing between closely related dogs, and small differences in muzzle or coat become useful. The other choices in an episode can change what the encoder has an incentive to learn.\nOmniglot contains 1,623 characters from 50 alphabets, with 20 drawings per character. The paper trained on 1,200 characters and used 90-degree rotations for augmentation. Full-context embeddings gave little improvement there according to the authors.\nThe original miniImageNet study built a set of 100 classes with 600 images per class at 84 × 84 pixels and used 80 classes for training and 20 for testing. Selected five-way results follow.',
    table: [
      ['Original miniImageNet model', 'Fine-tuning', 'One example per class', 'Five examples per class'],
      ['Baseline classifier with cosine features', 'No', '36.6%', '46.0%'],
      ['Matching Networks', 'No', '41.2%', '56.2%'],
      ['Matching Networks with full context', 'No', '44.2%', '57.0%'],
      ['Matching Networks with full context', 'Yes', '46.6%', '60.0%']
    ],
    after: 'Full-size ImageNet highlights a different issue. Both splits held out 118 classes. On random held-out classes Matching Networks scored 93.2% against 87.6% for Inception feature matching. On held-out dog classes it scored 58.8% against 59.8%. The authors suggest that randomly composed practice tasks gave poor preparation for choosing among fine-grained dog breeds. The miniImageNet splits and scores in later papers can differ from the original experiment.\nTo isolate full context in the miniImageNet table, compare the two matching rows with fine-tuning set to No. In the one-example column the gain is 44.2 − 41.2 = 3.0 percentage points. In the five-example column it is 57.0 − 56.2 = 0.8 points. The last row changes how the learner uses the new examples as well.\nThe two five-card drawings show that the methods can disagree on a particular query. The arrows alone cannot tell us how often either method wins. That is why the adjacent evaluation uses many queries and keeps the test split visible.'
  },
  {
    heading: 'Does the same scheme work when the examples are sentences?',
    ref: '§4.1.3 · One-shot language modeling',
    page: 8,
    text: 'The Penn Treebank experiment supplies five possible missing-word labels. Each support sentence has a blank and a label indicating which word belongs there. The query also has a blank, and the model chooses from the five current labels.\nThe paper samples non-overlapping support and query sentences and holds out the test words as target labels as well as the test sentences. A useful encoder must recognize that two contexts can call for the same word even if the surrounding sentences look quite different.',
    table: [
      ['Five-way missing-word setup', 'Accuracy'],
      ['Uniform chance', '20.0%'],
      ['Matching Networks · one support example per word', '32.4%'],
      ['Matching Networks · two support examples per word', '36.1%'],
      ['Matching Networks · three support examples per word', '38.2%'],
      ['Language-model oracle · trained on all words', '72.8%']
    ],
    after: 'The oracle saw all words during training, so the comparison measures the size of the remaining gap under different access to data. Matching Networks benefited from more clues, but the results leave a large gap on this task.\nRead “The baker kneaded the ____” as a new query. A support sentence such as “The ____ rose in a warm bowl” might carry the label “dough.” Another might describe a baker fitting a new oven. Both are about baking, so a useful comparison has to capture the role played by the missing word as well as the general subject.\nMoving from one to three references per word increases the support set from five to fifteen sentences. Accuracy rises by 38.2 − 32.4 = 5.8 percentage points. With only a handful of contexts per candidate, a less common meaning of a word can still be missing from every reference.'
  }
];
