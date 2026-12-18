# Visual review of the 34 illustrated guides

Astra · Teaching review of **Inside the paper**

Can the reader predict what will change, run the comparison, then explain why the result moved? This is the test for adding a diagram. A second test applies to published figures. Can a reader follow the link to the paper, identify the evidence behind the drawing and say what the drawing leaves out?

## Starting point

I reviewed the topics in all 34 guide modules. The 196 deeper sections originally included **15 interactive figures** and **7 static illustrations**. The other 174 sections relied on prose and tables alone. That left **181 sections without a visual experiment**. This count excludes covers, introductory walkthroughs and quizzes. It measures opportunities to teach a concept visually. It does not measure the completeness of the science.

The largest gap appeared after the introductory walkthrough. A reader who could move a slider through the mechanism often had no equivalent way to inspect the evidence for it. The additions need to show comparisons, exceptions and the limits of the experiments as carefully as the architecture. Keep the tables so a reader can recover the exact numbers.

## Results of the second review

The [source index](FIGURE-MAP.md) now maps 336 distinct numbered figures to their explanations. The 34 guides add 251 interactive illustrations to the original 15 interactive deep figures. All 196 deeper topics include a control. Some use several. The seven static teaching figures remain alongside animated explanations.

Grouped illustrations compare related figures. Some preserve measured points, while others explain an experiment using a representative example, a qualitative curve or a redrawn scene. The PDF link exposes the full original, including omitted panels and exact experimental detail. An animation is not a new model run. The [author guide](DESIGN-SYSTEM.md) describes how to classify and caption these choices.

## What to look for in each guide

The counts below give sections originally missing an interaction over total sections. Each entry describes a visual need and a question to use in review. These are teaching criteria, not a claim that every proposed example is a separate control.

### Foundational papers

- **Attention Is All You Need · 8/12.** Trace a query through three different visibility rules. Keep the token sequence fixed when comparing heads. Can the reader explain why more heads can change the result even when the output width stays at 512? See the detailed map below.
- **A Mathematical Theory of Communication · 6/7.** Keep bits per message separate from bits per second. Connect longer blocks to code length, symbol constraints to throughput and receiver uncertainty to information gained. Can a reader distinguish the gain from extra bandwidth from the saving achieved by tolerating distortion?
- **Backpropagation · 5/5.** Make the hidden unit’s role in symmetry visible. Trace both downstream effects back to one weight and accumulate its contributions again when time unfolds. Can the reader tell whether the family experiment tests recall or prediction of a withheld relation?

### Machine learning

- **Random forests · 6/6.** Start with a split and carry a named observation through voting. Mark the trees eligible to judge it out of bag. Compare feature budgets, corrupted labels and a shuffled column. Which trees vote on that observation, and what replaces the vote in regression?
- **Support-vector networks · 4/5.** Move a boundary, mark the support points and distinguish geometric margin from a penalty for violations. Compare an expanded dot product with its kernel calculation. Can the reader connect a digit error rate to the actual test protocol?
- **XGBoost · 6/6.** Keep first and second derivatives attached to the same samples as the cutoff moves. Compare a candidate gain with the price of another leaf. Then separate the approximations used to choose cutoffs from the hardware choices that accelerate a scan. Which change can alter the fitted tree?

### Deep learning

- **ResNet · 6/6.** Compare plain and residual networks at matched depths. Trace the shortcut through the backward pass and mark changes of shape at stage boundaries. Can the reader distinguish failure to fit training data from the generalization gap in the very deep model?
- **GAN · 5/5.** Track one generated point through the discriminator and compare two generator gradients at the same discriminator score. Show how a convincing sample can coexist with missing modes. What extra condition makes a 50% discriminator output evidence of equilibrium?
- **BERT · 6/6.** Mark input segments, masked positions and the positions that contribute to each loss. Compare a predicted span with the no-answer option. Can the reader identify the changed objective in an ablation and the parameters updated during transfer?

### Natural language processing

- **Word2Vec · 5/5.** Follow one target down a binary tree and through a shrinking context window. Show which decisions and word pairs receive training. Does an analogy improvement imply an equal improvement on sentence completion?
- **GloVe · 5/5.** Keep a pair of focus words fixed while changing the context word. Track counts into ratios, then into the weighted loss. What happens to rare pairs, unseen pairs and common pairs? Separate corpus effects from changes to vector width.
- **ELMo · 5/5.** Draw the two language-model directions before allowing task-specific mixing. Compare what a layer probe predicts with what a downstream task gains. Can a learner identify a saving in labeled examples without combining incompatible benchmark units?

### Large language models and foundation models

- **RAG · 6/6.** Follow a passage from indexing to retrieval and then into the answer probability. Separate the passage’s initial retrieval score from its credit after seeing the answer. Can the reader explain when changing the index alone may change an answer?
- **LoRA · 5/5.** Show the zero product and the first nonzero gradient. Keep a fixed parameter budget while changing the allocation across projections. Can the reader distinguish training memory, the size of the stored update and the work after merging?
- **GPT-3 · 8/8.** Show the difference between corpus size and sampled tokens. Compare prompts on identical questions, including tasks where extra examples barely help. Separate convincing prose, factual correctness, benchmark overlap and harmful associations. Which question can each experiment actually answer?

### Computer vision

- **YOLO · 5/5.** Carry an object center into its grid cell. Separate the two box predictions from the shared class scores, then follow the winning box into the loss. Can the reader tell a localization error from a false detection on background at the same cutoff?
- **NeRF · 6/6.** Rotate the viewing direction at a fixed point. Along one ray, reveal the light remaining after each sample and where a second pass spends its samples. Which camera views were withheld, and what does removing positional encoding change?
- **Vision Transformer · 5/5.** Hold patch size fixed when resolution changes and recount the tokens. Compare models at matched data scales. Can a reader distinguish a head’s measured attention distance from the maximum distance it could reach?

### Generative and multimodal AI

- **Denoising diffusion · 8/8.** Keep one clean sample and its noise visible through the forward equation and a reverse update. Relate time conditioning to the shared network. Compare the likelihood terms, perceptual scores and bits spent on detail. Why can their model rankings differ?
- **VAE · 5/6.** Separate the inference path from generation and keep the sampled noise fixed during a change to the mean or scale. Which distribution appears on each side of each KL divergence? Distinguish a training bound from an estimate of likelihood.
- **CLIP · 6/7.** Follow one image through the batch matrix and then through prompt-built class vectors. Keep the image fixed when changing the available labels. What do distribution shifts and harmful label choices reveal that an average accuracy obscures?
- **Latent diffusion · 6/7.** Track one detail through compression, denoising and decoding. Change the latent grid independently of guidance. Can the reader distinguish information already lost at encoding from variation introduced during synthesis or restoration?

### Reinforcement learning

- **PPO · 4/5.** Freeze the collecting policy while varying the new probability. Compare positive and negative advantages before showing a whole-policy divergence. Which side of the clipped objective becomes flat? Compare speed of learning with final return.
- **DQN · 4/5.** Disambiguate motion with adjacent frames. Carry one stored transition through replay and the target calculation. Can the reader distinguish the action originally taken from the next action used for evaluation and compare outcomes game by game?
- **Dreamer · 4/5.** Show the handoff from observations to imagined states. Trace a later reward back to an earlier action and distinguish a learned actor from repeated planning. What changes if the comparison fixes environment experience instead of computation?

### AI ethics and fairness

- **Gender Shades · 4/5.** Keep group sizes visible beside error rates. Compare products within the same group before comparing groups. Which sample or image-quality change could affect the estimate? Confidence scores alone cannot establish correctness.
- **Datasheets for Datasets · 4/5.** Follow one decision from collection to documentation, distribution and maintenance. Show how the review threshold changes inclusion. Can a user distinguish an unanswered question from evidence that the risk was checked and absent?
- **Model Cards · 4/5.** Keep the underlying counts accessible as denominators and thresholds change. Make the effect of small samples visible and distinguish a curve across thresholds from a chosen operating point. Which uses still lack supporting evidence?

### Meta-learning and few-shot learning

- **Matching Networks · 5/5.** Keep the query fixed while replacing one reference. Track the changed similarity weights into class probabilities and the episode loss. Which component learns across episodes, and which information comes only from the current support set?
- **MAML · 5/5.** Separate the shared starting point, the task-specific move and the held-out evaluation. Draw the effect of differentiating through that move. Can the reader identify the equivalent of the support set in a control task?
- **Prototypical Networks · 5/5.** Move a support point and follow its class mean and decision boundary. Hold the evaluation classes fixed when varying the training choices. How can a class acquire a prototype without any labeled photographs?

### Graph neural networks

- **GCN · 5/5.** Compare neighborhood mixing with and without degree normalization. Mark which nodes supply labels and which only contribute features. What changes when links carry types? Show why sparse edges can still leave a large activation matrix.
- **GraphSAGE · 5/5.** Expand the sampled computation outward, then aggregate back toward the target. Compare a rare feature under mean and max pooling. Can the reader distinguish prediction on a later node from transfer to another graph?
- **GAT · 5/5.** Normalize scores over one node’s eligible neighbors. Compare against equal shares and separate that normalization from the output classifier. Why can a protein receive several labels? An embedding plot alone cannot establish how a prediction arose.

## Worked review · Attention Is All You Need

Use [the December 2017 edition](https://arxiv.org/pdf/1706.03762v5) for page checks. Section numbers below refer to the guide’s deeper topics. An anchor identifies an added illustration within the generated article. Four existing interactive figures remain in topics 1, 5, 6 and 8.

| Topic | Figure or exercise | Check at a revealing setting |
| --- | --- | --- |
| 1 · Sequence paths | Existing path comparison | Increasing sequence length changes the number of sequential hops in the recurrent case. |
| 2 · Scaling | Fig. 2 left, p. 4 · `#visual-2-1` | At dot products 8 and 0, scaling gives the first key about 73.1% instead of 99.97%. |
| 3 · Architecture | Fig. 1, p. 3 · `#visual-3-1` | Decoder row two sees two prefix positions in masked attention and all six source positions in cross-attention. |
| 3 · Parallel heads | Fig. 2 right, p. 4 · `#visual-3-2` | Head three contributes entries 129–192 before the shared projection. |
| 4 · Feed-forward | Eq. 2 exercise · `#visual-4-1` | At input [2, 1], the middle signal drops from −1 to 0. The shortcut sum is [5, 2] before normalization. |
| 5 · Position | Existing position exercise | Identify channels that change at different rates. |
| 6 · Optimization | Existing learning-rate schedule | Find the turn from warmup to decay at step 4,000. |
| 7 · Smoothing | Three-word exercise · `#visual-7-1` | Increase confidence from 90% to 99%. The two losses move in opposite directions. |
| 8 · Search | Existing beam exercise | Compare the best prefix with the best completed path. |
| 9 · Cost | Table 2 selection · `#visual-9-1` | Crossing 23 × 10¹⁸ operations admits the big model. Compare the other system at the same estimated cost. |
| 10 · Head count | Table 3(A) · `#visual-10-1` | Eight and sixteen heads tie at 25.8 development BLEU, with different widths. |
| 11 · Parsing | Toy tree · `#visual-11-1` | After five symbols the noun phrase has closed and the sentence remains open. The stack helps read the tree. |
| 12 · Long dependency | Fig. 3, p. 13 · `#visual-12-1` | A hypothetical six-word window reaches “more” but misses “difficult”. The paper used full attention. |
| 12 · Pronoun | Fig. 4, p. 14 · `#visual-12-2` | Giving “Law” 75% yields 3 in a fictional single-head mix. The paper shows two actual heads. |
| 12 · Head comparison | Fig. 5, p. 15 · `#visual-12-3` | The two heads show different links for “what” and share a prominent destination for “we”. These are selected links without exact weights. |

## Release checks

1. **Coverage.** Compare each section with its associated controls, including previously static diagrams. Match each numbered source figure to the edition and PDF page. If several figures share a control, check the learning point for each one separately.
2. **Evidence.** Label worked examples, altered conditions and omitted elements. Give measured scores their original split and units. Keep individual experimental settings discrete. Do not imply an interpolated measurement.
3. **Interaction.** At both endpoints and one interior value, verify the picture, numeric readout and prose agree. Hide numeric labels and check whether a shape, path, area or marker still communicates what changed. Use arrow keys, reverse the change and confirm the diagram returns to its first state. Motion should make a relationship visible and remain understandable with reduced motion.
4. **Reading.** Verify that labels stay inside the drawing, markers avoid text, and position, shape or wording repeats any essential color distinction. Check a narrow phone, enlargement and a desktop view. Test the text alternative independently of the SVG.

The Transformer review included visual inspection of the eleven added drawings and geometry checks across 370 control states at widths of 320, 390, 768 and 1,280 pixels. I also tested arrow-key changes in both directions and enlarged and reduced all eleven additions at 320 pixels. The wider catalog review above is a section-level teaching audit. A passing count alone cannot verify that a redrawing preserves the paper’s claim.
