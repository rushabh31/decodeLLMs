# Can the reader work it out?

Astra and Sol · Concept review of 57 illustrated readings

A useful test for a diagram is to cover its answer. Can a reader point to the input, predict the direction of the change and give a reason? If a reader can only repeat a caption, the drawing still has work to do.

## Where the explanations needed help

The starting versions of the 56 standard guides had **309 opening concepts**. Of those, 196 had controls, 111 had fixed drawings and two relied entirely on prose. Those two omissions mattered. RAG skipped over how a known answer could teach a retriever. *The Elements of Statistical Learning* stopped just where a bike shop had to turn its estimate into a decision. The separate diffusion lesson contributed nine more illustrated concepts. The transfer questions are excluded from these counts.

The **350 deeper sections** often contained charts and experiments already. A figure count missed four recurring problems.

- **A jump in scale.** A colored word becomes a row of numbers, then a head becomes a single arrow. Take one row all the way through one calculation before returning to a whole layer.
- **An ambiguous change.** A curve moves, but the reader cannot tell whether parameters, data or work stayed fixed. Label the fixed quantity and let the reader recover the cost of the change.
- **A hidden denominator.** A pooled score can move when the mix of cases changes. Keep the original cases visible when switching between rates.
- **A missing boundary.** A model may see an answer in training, a photograph in the real world or a label in a support set. Show exactly when access ends. A convincing exercise should fail if a reader tries to use information that is still hidden.

## How to repeat the review

Use the [paired exercises and online illustrations](VISUAL-SOURCES.md) or follow the reference beside each exercise. Look for a useful operation, such as reading off a curve or adding two votes. Where a reference teaches a related method, check its assumptions against the actual reading. A GPT-2 demonstration can explain joining heads in an encoder–decoder Transformer. Its causal mask cannot be transferred to the source encoder.

Follow the guide’s own example, with its own artwork, down to the smallest quantity that explains the effect. Try both endpoints and one boundary case. Read the result aloud with the picture hidden. Check a reported number against the source and identify which quantities are invented for teaching. Use the [design system](DESIGN-SYSTEM.md) for production checks and the [figure map](FIGURE-MAP.md) to find published evidence.

The following checks identify the teaching problem and a way to test it. Some require comparing adjacent diagrams or consulting the table. They are acceptance criteria for the lesson as a whole.

## Foundational papers

| Guide | What to test |
| --- | --- |
| Attention Is All You Need (`attention`) | Follow “make” into a query. Multiply [2, 0] by the corresponding entries of [√2, 1] and divide the sum by √2. Why is the resulting 2 a score, and why is the value still waiting? |
| A Mathematical Theory of Communication (`shannon`) | Count 16 fixed bits versus 14 prefix bits for eight reports. Flip the middle bit of 110. Explain how a valid three-bit transmission can now be read as two different reports. |
| Backpropagation (`backprop`) | Trace one hidden weight in the mirror-light task. Multiply the local derivatives, add contributions from downstream paths and check whether a small downhill step lowers this example’s error. |
| Dartmouth proposal (`dartmouth`) | Walk the helper through a shelf search. Change how often the room rule succeeds and count candidates inspected. Keep an explicit fallback. The invented search tests a proposal, without supplying historical experimental results. |
| The Perceptron (`perceptron`) | Mark the association units active for one flash. Move the second flash, count shared activations and explain when strengthening the first response also affects the second. |

## Machine learning

| Guide | What to test |
| --- | --- |
| Random Forests (`forest`) | Pick one apple. Exclude every tree that trained on it before counting the votes for its out-of-bag prediction. Explain why sampling features at a split is a different source of variation. |
| Support-vector networks (`svm`) | Slide a damaged grain into the margin while it still lies on the correct side. Show its positive shortfall before it becomes a classification error. Then test a point far beyond the margin. |
| XGBoost (`xgboost`) | Start with one delivery estimate and add each selected leaf. At a split, count the gain after the leaf charge and route the missing reading. Can an apparently useful split now lose? |
| Lottery Ticket Hypothesis (`lottery`) | Keep the surviving wire locations fixed. Reset them to their original values, then try a fresh draw. Compare how quickly the two runs reach a chosen score as well as where they finish. |
| The Elements of Statistical Learning (`esl`) | At 15°C, verify that both two-neighbor rules predict 18.5 rentals. Prepare 19 bikes and average the two possible costs, five and twelve dollars. Why can preparing 23 be cheaper? |

## Deep learning

| Guide | What to test |
| --- | --- |
| AlexNet (`alexnet`) | Move a local leopard feature across a filter and pooling window. Compare the class ranking from one crop with averaging predictions over ten crops. Identify where class scores turn into probabilities. |
| ResNet (`resnet`) | Set the learned change to zero and trace the shortcut. When channels or spatial dimensions change, identify which input locations survive and how the two branches become addable. |
| Generative Adversarial Nets (`gan`) | Pause on a generator turn. Trace a score through the fixed discriminator to the seed’s output. Compare generated frequencies with individual card quality so a single plausible card cannot conceal a missing mode. |
| BERT (`bert`) | Keep the selected answer fixed as its visible input changes between a mask, another token and the original. In the span task, check a proposed end against its start before combining their scores. |

## Natural language processing

| Guide | What to test |
| --- | --- |
| Word2Vec (`word2vec`) | Keep the same window when reversing context and target. Trace a prediction down one tree path, then compare the angle between two word vectors before and after rescaling one. |
| GloVe (`glove`) | Add one “solid” beside “ice.” Recompute the row total before taking the ratio with “steam.” Distinguish the log count fitted by the model from the ratio used to motivate it. |
| ELMo (`elmo`) | Keep “play” and its prefix fixed while changing the ending. Identify which direction can see the change. Reweight the layers for a downstream task without rewriting the original sentence. |
| GPT-2 (`gpt2`) | Follow one library notice from text pieces into successive prediction targets. Change the continuation cue while holding the model fixed. Check whether a higher overlap score guarantees the right opening time. |
| The Illustrated Transformer (`illustrated`) | Take the first head’s [1.4, 0.8] at “her” into the two-head projection. Set the second head’s first entry to 1.4. Explain why one output cancels while the other remains 2.8. |

## Large language models and foundation models

| Guide | What to test |
| --- | --- |
| Scaling Laws (`scaling`) | Double size from 100M to 200M while halving adjusted steps. Read the vertical gap between the size limit and finite training. Why might the larger model finish with higher loss under this budget? |
| Chinchilla (`chinchilla`) | Reallocate a fixed approximate training budget between parameters and tokens. Then compare Wikipedia’s 1% share and 3.4 passes with books’ 30% and 0.75 passes. What determines repetition? |
| LoRA (`lora`) | Send the same input down the frozen and trainable paths. Identify the narrow intermediate dimension and try to move the correction outside its available directions. Check the result after merging the weights. |
| GPT-3 (`gpt3`) | Reveal Noor’s sentence one token at a time. For a separate answer choice, multiply 0.8 by 0.5 and compare with 0.55. Why does a per-token geometric mean reverse this ranking? |
| Retrieval-Augmented Generation (`rag`) | Keep the Titan question fixed. Move from a known answer during training to generation at test time. Explain how a passage can receive credit without a human marking it as the right source. |
| Chain-of-Thought Prompting (`cot`) | Carry each generated subtotal into the next operation. Locate the first invalid transition and check the final answer independently. A correct result alone cannot certify the reasoning shown. |
| ReAct (`react`) | Trace the museum lookup through Port Vale to the river. Remove a useful result, observe the fallback and label which new text came from the environment. Can an edited note redirect the search? |
| Direct Preference Optimization (`dpo`) | Score both summaries against their own frozen probabilities. Alter one token’s probability, recompute the answer-level log ratios and check the direction of the preference loss when their difference grows. |

## Computer vision

| Guide | What to test |
| --- | --- |
| HOG (`hog`) | Change a sleeve edge, follow its angle vote into neighboring bins and vary contrast through normalization. Show how a false positive from the first detector becomes a hard training example. |
| Faster R-CNN (`faster-rcnn`) | Shift the bicycle anchor, decode its proposed box and change the width on the feature map. Identify which cells now supply each pooled maximum and why the output size stays fixed. |
| YOLO (`yolo`) | Locate the cell responsible for the bicycle center. Multiply conditional class probability by box confidence. Move a competing box across the overlap cutoff and explain why a high-scoring prediction can disappear. |
| NeRF (`nerf`) | Follow one ray through the mug. Raise the first sample’s opacity and track how much light can still come from farther away. Change cameras and recompute the discrepancy against the corresponding observed pixel. |
| Vision Transformer (`vit`) | Edit one wing pixel before projection, then move the unchanged patch. Separate the content change from the position change and show how a new query alters the normalized attention shares. |

## Generative and multimodal AI

| Guide | What to test |
| --- | --- |
| Denoising diffusion (`diffusion`) | Track the fraction of the fox’s signal variance through four steps. Compare the remaining signal with a direct jump to the same noise level. Explain why matching distributions can still produce different individual noisy pictures. |
| Variational autoencoder (`vae`) | Keep the original zero visible while changing the encoder’s center and spread. Hold a random draw fixed to locate its effect. Compare reconstruction quality with the cost of moving away from the prior. |
| CLIP (`clip`) | Rotate the sailboat image vector between two fixed captions. Check the winner before and after scaling the logits. Explain how changing a prompt vector can instead change the ranking itself. |
| Latent diffusion (`latent`) | Trace a mountain from pixels to the compressed working grid, through repeated denoising and back to pixels. Count which operations repeat and use measured throughput to check a prediction based on grid size. |
| Flamingo (`flamingo`) | Move the question past successive visual examples. Identify which image the token may attend to directly. Vary the chance of a second answer token and compare the likelihoods of the complete candidate strings. |

## Reinforcement learning

| Guide | What to test |
| --- | --- |
| PPO (`ppo`) | Sample a cart move from the old policy. Hold that probability fixed, vary its proposed replacement and locate where the clipped objective stops rewarding a change. Repeat with a negative advantage. |
| DQN (`dqn`) | Use the frame history to infer motion at the fork. Trace the discounted reward back into a target and change the exploration rate. Include the chance that a random move also picks the greedy action. |
| Dreamer (`dreamer`) | Mark the last camera observation before an imagined push. Change the actor’s mean and track the predicted future. Pinpoint when the model can next check its forecast against a real observation. |
| AlphaGo (`alphago`) | Separate move priors, visit counts and value estimates. Follow two workers into a search and identify which temporary bookkeeping changes while one evaluation is outstanding. Compare the final move with the largest prior. |
| A3C (`a3c`) | Pause one robot after it copies the shared weights. Let another finish an update. Identify the weights used to collect the first robot’s experience and the version that finally receives its gradient. |

## AI ethics and fairness

| Guide | What to test |
| --- | --- |
| Gender Shades (`shades`) | Hold the toy subgroup error rates fixed while changing the test mix. Recover each denominator, compare pooled rates and return to the paper’s actual intersectional table before interpreting the reported gaps. |
| Datasheets for Datasets (`datasheets`) | Track one rejected dim frame from capture to exclusion and later review. Locate the reason, affected version and maintenance decision. Who could discover that this case was absent from the released data? |
| Model Cards (`cards`) | Freeze all four parcel counts. Put a finger on the false positives and switch between all actual negatives and all positive decisions. Explain why the same count answers two different questions. |
| The Mythos of Model Interpretability (`mythos`) | Compare equally accurate models with different missed frost alerts. Ask whether a spatial highlight for one prediction would reveal that difference. Specify the evidence needed to audit the costly misses. |
| Fairness and Abstraction (`abstraction`) | Follow one library award through confirmation and appeal. Move the review beyond the deadline. Count awards actually used as well as offers made and name the intervention still available to staff. |

## Meta-learning and few-shot learning

| Guide | What to test |
| --- | --- |
| Matching Networks (`matching`) | Keep the query tile fixed while adding another Reed example. Normalize across individual references before pooling votes by label. Distinguish attention used to construct a feature from the final label vote. |
| MAML (`maml`) | Start two harbors from the same tide amplitude. Trace their separate local changes and measure error on held-out observations. Show why the best common start can depend on how far adaptation moves. |
| Prototypical Networks (`proto`) | Move a candidate center among fan shells and add squared distances. Check the minimum at the mean. Move the query across the boundary without using its unknown label to recompute either center. |
| Learning to learn by gradient descent (`l2l`) | Keep the brightness problem fixed and change the history of gradients. Trace how an earlier update changes a later loss. Identify which derivative paths disappear in the approximation used for training. |
| LSTM meta-learner (`meta-lstm`) | Separate retention of the old leaf-classifier weight from its gradient update. Grade on a different photograph. Check how a change in the examples supplying normalization statistics affects that query. |

## Graph neural networks

| Guide | What to test |
| --- | --- |
| Graph Convolutional Networks (`gcn`) | Attach a citation to Roots and recompute the multiplier on its message to Sensors. Include self-loops in both degrees. Trace a known label into the loss and explain how unlabeled nodes still matter. |
| GraphSAGE (`sage`) | List the sampled neighbors before taking the mean. Join their evidence to the target’s own features and normalize. Test which changes in length or direction survive that last operation. |
| Graph Attention Networks (`gat`) | Vary a railway delay while holding attention weights fixed. Then vary a score before normalization. Identify when the receiver’s shared contribution can affect the weights through the activation’s change of slope. |
| Graph Isomorphism Network (`gin`) | Duplicate a bag of features. Compare sum, mean and maximum at a node and again at graph readout. Name the stage at which the count becomes unrecoverable under a chosen aggregation. |
| PATCHY-SAN (`patchy-san`) | Renumber the same devices. Match rooted structural roles before applying a filter to ordered slots. Test what happens when two roles tie and distinguish a change of IDs from a changed edge. |

## Sign-off

For each edited exercise, record the input, one intermediate quantity and the visible result. Check the beginning, middle and end of the control, including a tie or zero where relevant. Repeat at phone width, with the keyboard and with reduced motion. Preserve existing source links when adding a new teaching example. Numbers from paper tables, reconstructed calculations and hypothetical examples should be identifiable from the text immediately beside the drawing.
