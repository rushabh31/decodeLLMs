# decodeLLMs · Review of the original 34 guides

**Astra’s editorial audit across 11 research categories**

This review records the starting point for revision. Each entry identifies a specific gap in the original explanation and a way to check the revised guide. The acceptance tests are editorial targets. Completion requires checking the delivered pages separately.

## What the comparison revealed

Jay Alammar’s [The Illustrated Transformer](https://jalammar.github.io/illustrated-transformer/) gives the reader a map before introducing individual operations. It follows an embedding into a layer, explains attention on one position, expands to matrices and heads, and returns to the decoder. The reader can place each calculation inside the larger system.

The original library already offered approachable objects, interactive examples, source links and questions. The most common gap appeared **between seeing a quantity change and understanding what consumes that quantity**. A chart of attention shares stops before the weighted sum. A rank slider counts parameters but leaves the correction invisible. A dataset filter removes examples without showing how a reuse decision changes.

Prioritize the missing step over adding another benchmark. Keep the original comparison and its limitations. Make the learner predict a change, inspect the outcome and explain it in another setting. Use [the design system](DESIGN-SYSTEM.md) for the shared interaction and verification checks.

## Foundational Papers

### Information theory · shannon

**Original gap.** The weather code, repetition vote and capacity curve are useful individually. It is easy to miss why one stage removes redundancy while another adds it.

**Accept when** a reader can parse a short stream using 0, 10, 110 and 111, recover the 1.75-bit mean under the stated probabilities and explain why a three-copy vote cannot establish Shannon’s limit.

### Backpropagation · backprop

**Original gap.** The backward path supplies a gradient, but the effect of applying it to the forward prediction needs a second pass.

**Accept when** the reader can start at weight zero, recover loss 0.125 and gradient −0.0625 in the toy path, then use a stated positive learning rate to predict the direction of the next small change. Distinguish this path from the trained mirror network.

### The Transformer · attention

**Original gap.** The opening jumps into word arcs. Six positions become four scores, and the shares lead directly to translation without showing a weighted output or how heads reconnect.

**Accept when** the learner can locate the encoder and decoder, follow one token through position information, query, key, value, scaling and a weighted sum, then explain head combination, the residual path and the next-token decision. Distinguish masked target attention from access to the source.

## Machine Learning

### Support vector machines · svm

**Original gap.** Sliding the vertical divider makes the largest gap intuitive. The role of the nearest points and the cost of violating a margin remain abstract.

**Accept when** a reader can identify the limiting grains, compare two valid dividers and distinguish a correctly classified point inside the margin from a misclassified one. Label the circular example as a chosen feature transformation.

### Random forests · forest

**Original gap.** Resampling apples and tallying votes are separate activities. A reader can overlook how the samples or candidate features change a tree’s decision.

**Accept when** one apple can be followed through a split to a vote, the reader can identify eligible out-of-bag trees, and a counterexample shows why adding trees with correlated errors may fail.

### XGBoost · xgboost

**Original gap.** The delivery correction, penalized leaf and missing-value route use separate figures. Their connection to learning the next tree needs an explicit handoff.

**Accept when** two delivery errors produce a leaf score, the penalty changes it in the expected direction and the new prediction leaves a visible remaining error. Compare alternative routes using the same split objective. Qualify hardware-specific timings.

## Deep Learning

### ResNet · resnet

**Original gap.** Adding a signed feature change is clear, but a reader could mistake a scalar shortcut for the entire original block.

**Accept when** one wheel feature travels through both branches, rejoins by addition and encounters the original activation. Explain how a mismatch in shapes is handled and why training error matters in the depth comparison.

### Generative adversarial networks · gan

**Original gap.** Changing the seed changes the drawing. That change can look like learning, even though the prose describes alternating updates.

**Accept when** a reader can identify which network changes on each turn and trace one generator correction through a fixed discriminator. Show why realistic sevens alone cannot reproduce the balanced digit distribution.

### BERT · bert

**Original gap.** Revealing right-hand context and selecting a proposed answer span are engaging, but the learner manually supplies the end position.

**Accept when** a masked example leads to a contextual representation and a downstream example shows how learned start and end scores select a valid span. Keep the fraction selected for prediction distinct from the fraction replaced by a mask.

## Natural Language Processing (NLP)

### Word2Vec · word2vec

**Original gap.** The guide moves from selecting training pairs to nearby vectors without making a training signal visible.

**Accept when** one center and neighbor form a training pair, a change to a vector alters a candidate score and the reader can reverse the prediction direction for CBOW. Distinguish toy coordinates from the paper’s analogy measurements.

### GloVe · glove

**Original gap.** The ratio table and count-weight curve leave the prediction error inside an optional formula.

**Accept when** the reader can trace a word pair into a positive count, compare its log with a predicted score and explain how the weight changes the cost of that error. Explain why an unobserved pair is skipped.

### ELMo · elmo

**Original gap.** The layer bar shows mixing proportions but does not make the mixed representation of “play” tangible.

**Accept when** left and right contexts can be traced into a layer representation and the learner can calculate one coordinate of a task-specific blend. A second sentence should change the contextual features despite identical spelling.

## Large Language Models and Foundation Models

### GPT-3 · gpt3

**Original gap.** Prompt demonstrations give way to model-size results before a reader sees how a prompt influences one continuation.

**Accept when** two prompts invite different next-token distributions with the same learned parameters. Interpret the zero-, one- and few-shot comparisons with the prompt-format change and a task where improvement was small.

### Retrieval-augmented generation · rag

**Original gap.** The top-passage control and the Titan answer use different views. The test result is for RAG-Sequence while the interactive mix illustrates RAG-Token.

**Accept when** a reader can combine retrieval weights and passage-conditioned probabilities for one token, then explain what changes when complete sequence probabilities are mixed. Identify the tested variant and one way a retrieved passage can fail to support the answer.

### LoRA · lora

**Original gap.** The rank control counts cells, while the actual added signal is left to matrix notation.

**Accept when** the same input passes through a frozen layer and two small trainable matrices. Trace the scaled addition, verify dimensions and explain why changing the adapter changes the task. Separate trainable parameter savings from total inference memory.

## Computer Vision

### YOLO · yolo

**Original gap.** Grid ownership, overlap and suppression appear in separate scenes. Training overlap can be confused with information available during detection.

**Accept when** a bicycle leads to a responsible cell, a box confidence and a class-specific score. Compare two proposed boxes for suppression and distinguish that overlap from the labeled training target. Keep the original YOLO setup explicit.

### NeRF · nerf

**Original gap.** Opacity changes a pixel, then the article switches to training rays without computing a pixel mismatch.

**Accept when** a reader can combine front and rear sample contributions and compare the rendered pixel with a known photograph. Separate spatial density from view-dependent color and identify an unseen camera view used for evaluation.

### Vision Transformer · vit

**Original gap.** Patch selection makes distant links visible, but the attention illustration alone cannot show how an image label emerges.

**Accept when** a patch becomes a feature row with position information, then the class token gathers evidence used for prediction. Halving patch width should quadruple patch count for a fixed divisible image. Qualify the training-data comparison.

## Generative and Multimodal AI

### Variational autoencoders · vae

**Original gap.** The sampling cloud and reparameterization are concrete. The reason for paying a distribution penalty is mostly verbal.

**Accept when** one random draw determines a decoded sample and the learner can describe the tension between reconstruction and closeness to the prior. Distinguish drawing from the prior from reconstructing an observed digit. Preserve Figure 4b attribution.

### Diffusion models · diffusion

**Original gap.** The fox walkthrough already follows one example across scales. Its blur, eight-fox sampler and the authors’ trained network can be mistaken for a single model.

**Accept when** a learner can identify the target noise, the prediction, the squared error and one reverse step. Name each demonstration’s assumptions beside it and separately attribute the authors’ visual and quantitative evidence.

### CLIP · clip

**Original gap.** The similarity matrix emphasizes its diagonal, but the effect of the other entries on learning remains implicit.

**Accept when** the learner can compare competitors for the same boat image and the same caption, explain both directions of training and predict what happens if the correct label is absent at test time.

### Latent diffusion · latent

**Original gap.** The grid-size arithmetic is memorable. A reader can still mistake the latent grid for a small pixel image and the prompt for a direct drawing instruction.

**Accept when** the reader separates compression training, latent denoising, prompt conditioning and final decoding. Connect a corrected latent to the mountain scene. Contrast the sixteenfold reduction in positions with the measured inpainting throughput.

## Reinforcement Learning

### Deep Q-learning · dqn

**Original gap.** The discounted target and replay sample are visible separately. The update to the selected action value is less concrete.

**Accept when** the reader can replay a transition, compute the target, compare it with the current estimate and predict the change. Show what disappears at a terminal state. Preserve the 2013 paper’s specific experimental setup.

### Proximal Policy Optimization · ppo

**Original gap.** Two separate controls adjust proposed probability. The plateau can look like a hard constraint on the resulting policy.

**Accept when** the same probability ratio can be traced through positive and negative advantages. Demonstrate where the objective flattens and explain why another sample can still move the probability farther.

### Dreamer · dreamer

**Original gap.** The imagined cup motion resembles an observed trajectory. The path from a real observation to the actor’s learning signal needs clearer boundaries.

**Accept when** one observation anchors a latent state, imagined actions produce predicted rewards and a critic supplies the tail value. Explain how model errors can mislead the actor and compare real environment steps fairly.

## AI Ethics and Fairness

### Gender Shades · shades

**Original gap.** Sticker rates illustrate averaging. The switch to people needs an explicit account of which arithmetic transfers and which assumptions do not.

**Accept when** the learner can reconstruct a pooled error from denominators, inspect an intersectional gap and state the benchmark’s label scheme, date and limits. Report differences in percentage points and avoid inferring identity from appearance.

### Datasheets for datasets · datasheets

**Original gap.** The brightness filter and documentation excerpts show omissions, but leave the reuse decision largely to the closing question.

**Accept when** a reader can follow an omitted photograph into a specific datasheet entry, identify an unknown and decide whether a day-versus-night comparison is justified. Distinguish the authors’ movie-review example from the invented camera record.

### Model cards · cards

**Original gap.** Threshold and subgroup errors are on different controls. It is easy to compare counts measured under different settings.

**Accept when** the reader can reproduce a confusion count and subgroup denominator at one threshold, explain the operational cost of changing it and record the intended use, version and unsupported uses on a miniature card.

## Meta-Learning and Few-Shot Learning

### Matching networks · matching

**Original gap.** One example per workshop makes the strongest individual match and winning class look interchangeable.

**Accept when** several support examples show how normalized votes accumulate by label. Demonstrate a possible win by a class without the single strongest match and keep the query outside its labeled support set.

### Model-agnostic meta-learning · maml

**Original gap.** Adjusting one tide is clear. The second update to the shared starting point can be confused with another correction to that same harbor.

**Accept when** a reader can trace a support update, a held-out error and its effect on the common initialization. Show a second task adapting from the same starting value and keep test tasks distinct.

### Prototypical networks · proto

**Original gap.** The fan-shell mean moves in one view, then the query uses fixed centers in another.

**Accept when** the learner can recompute a center and use the corresponding distances to explain a query’s label and confidence. Identify any reset between panels. Contrast averaging embeddings with adding example votes.

## Graph Neural Networks

### Graph convolutional networks · gcn

**Original gap.** Expanding the receptive field and lowering one edge coefficient do not yet expose the updated node feature.

**Accept when** one calculation includes the self-loop, both endpoint degrees and at least one neighboring feature. Explain why an unlabeled paper can contribute information while only labeled training nodes supply supervision.

### GraphSAGE · sage

**Original gap.** Sampling and the mean are visible, but it is hard to tell how the new post’s own evidence changes its representation.

**Accept when** the learner can sample outward, aggregate inward and combine the mean with the post’s features through a shared transformation. State what an unseen node must supply and what sampling can miss.

### Graph attention networks · gat

**Original gap.** Editable raw scores give shares and multiple heads, leaving both the origin of the scores and the final message abstract.

**Accept when** the learner can trace a transformed station feature into a permitted edge score and one normalized weighted sum. Keep unconnected stations excluded and distinguish head concatenation from final-layer averaging.

## Editorial sign-off

For each guide, record the section or figure that resolves its gap, one independently checked result and one remaining limitation. Run the shared browser checks separately. A correct diagram can still leave the reader unable to predict the next step.
