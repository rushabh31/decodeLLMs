# Illustrated explanations and original exercises

Use the first link to try a decodeLLMs exercise. The second opens the illustrated explanation that informed it. Some sources explain a shared technique or one part of a larger paper. The original publications, results and figure numbers are indexed in the [paper map](PAPER-MAP.md) and [figure map](FIGURE-MAP.md).

## Foundational Papers

### [The Transformer](https://decodellms.com/papers/attention#worked-example)

[Harvard NLP · The Annotated Transformer](https://nlp.seas.harvard.edu/annotated-transformer/#attention)

Follow the two matrix products in the scaled attention diagram. Our “make” example works through the first product one coordinate at a time and keeps the value aside until the shares are known.

### [Information theory](https://decodellms.com/papers/shannon#visual-1-3)

[Christopher Olah · Visual Information Theory](https://colah.github.io/posts/2015-09-Visual-Information/)

In the variable-length coding diagrams, rectangle area represents average message length. Our weather exercise counts the transmitted bits for eight reports so you can check that average directly.

### [Backpropagation](https://decodellms.com/papers/backprop#worked-example)

[3Blue1Brown · Backpropagation Calculus](https://www.3blue1brown.com/lessons/backpropagation-calculus/)

Follow the arrows in the dependency tree and the matching factors in the chain-rule breakdown. Our mirror-light example lets you apply the factors one at a time and see the number that reaches the weight.

### [The Dartmouth proposal](https://decodellms.com/papers/dartmouth#visual-5-1)

[Artificial Intelligence: Foundations of Computational Agents · Informed Search](https://artint.info/3e/html/ArtInt3e.Ch3.S6.html)

Figure 3.12 shows how a promising-looking route can lead a greedy search into a cycle. Our shelf-search exercise tests the related trade-off between checking fewer candidates and keeping a fallback.

### [The perceptron](https://decodellms.com/papers/perceptron#worked-example)

[Cornell CS 4780 · Perceptron Algorithm](https://www.cs.cornell.edu/courses/cs4780/2022sp/notes/LectureNotes06.html)

Follow the update illustration to see how a labeled mistake changes a linear decision boundary. Our guide goes back to Rosenblatt’s circuit and shows which active associations contribute to a response.

## Generative and Multimodal AI

### [Diffusion models](https://decodellms.com/papers/diffusion#visual-1-2)

[Lilian Weng · What are Diffusion Models?](https://lilianweng.github.io/posts/2021-07-11-diffusion-models/#forward-diffusion-process)

Trace the two directions in the chain, then look at the shortcut to any noise level. Our experiment tracks the remaining signal through four steps and compares its distribution with one direct jump.

### [Variational autoencoders](https://decodellms.com/papers/vae#worked-example)

[From Autoencoder to Beta-VAE · Lil’Log](https://lilianweng.github.io/posts/2018-08-12-vae/)

Compare the encoder and decoder arrows in the VAE graphical model. Our digit sketch keeps the same drawing visible while you change its toy description, then lets you move through an original latent map.

### [CLIP](https://decodellms.com/papers/clip#worked-example)

[CLIP: Connecting Text and Images · OpenAI](https://openai.com/index/clip/)

In the training and zero-shot diagram, follow how photos and captions enter the same comparison space. Our sailboat slider rotates one toy image vector while keeping both caption options fixed.

### [Latent diffusion](https://decodellms.com/papers/latent#worked-example)

[The Illustrated Stable Diffusion · Jay Alammar](https://jalammar.github.io/illustrated-stable-diffusion/)

Compare the latent denoising loop with the one-time image decoder. Our mountain walkthrough separates the compact working grid from the reconstructed picture and shows how per-step costs accumulate.

### [Flamingo](https://decodellms.com/papers/flamingo#visual-6-2)

[Tackling Multiple Tasks With a Single Visual Language Model · Google DeepMind](https://deepmind.google/discover/blog/tackling-multiple-tasks-with-a-single-visual-language-model/)

Compare the different example input and output formats next to Figure 2. Our leaf example uses the same prompt format and opens the calculation for ranking whole candidate answers.

## Machine Learning

### [Random forests](https://decodellms.com/papers/forest#worked-example)

[scikit-learn · Decision Surfaces of Tree Ensembles on Iris](https://scikit-learn.org/stable/auto_examples/ensemble/plot_forest_iris.html)

Compare the single-tree and random-forest columns for the same pair of measurements. Our apple example opens up that forest vote so you can see which trees contribute to a prediction.

### [Support vector machines](https://decodellms.com/papers/svm#worked-example)

[scikit-learn · SVM Margins Example](https://scikit-learn.org/stable/auto_examples/svm/plot_svm_margin.html)

Compare the margin lines at low and high values of C. Our grain example isolates one observation and shows how much of its required margin it falls short of.

### [XGBoost](https://decodellms.com/papers/xgboost#worked-example)

[XGBoost Documentation · Introduction to Boosted Trees](https://xgboost.readthedocs.io/en/stable/tutorials/model.html)

In the two-tree diagram, trace the same person to a leaf in each tree and add the two scores. Our delivery example lets you watch the running estimate change after each tree.

### [The lottery ticket hypothesis](https://decodellms.com/papers/lottery#worked-example)

[Lil’Log · Large Transformer Model Inference Optimization](https://lilianweng.github.io/posts/2023-01-10-inference-optimization/#nm-sparsity-via-pruning)

The structured-sparsity diagram makes the locations of removed weights visible. Our weight-grid exercise uses unstructured pruning and holds those locations fixed while you switch between starting values.

### [Statistical learning](https://decodellms.com/papers/esl#visual-6-4)

[scikit-learn · Nearest Neighbors regression](https://scikit-learn.org/stable/auto_examples/neighbors/plot_regression.html)

This method demonstration compares equal and distance-based weights on the same observations. Try those rules on the bike shop’s two nearest days, then decide whether the forecast alone settles how many bikes to prepare.

## Large Language Models and Foundation Models

### [Retrieval-augmented generation](https://decodellms.com/papers/rag#worked-example)

[Retrieval Augmented Generation with Hugging Face Transformers and Ray](https://huggingface.co/blog/ray-rag)

Trace the document lookup between the question and the generator. Our Titan example opens the training step to show how a known answer gives different amounts of credit to retrieved passages.

### [LoRA](https://decodellms.com/papers/lora#worked-example)

[LoRA Recap in Improving LoRA: Implementing DoRA from Scratch](https://magazine.sebastianraschka.com/p/lora-and-dora-from-scratch)

In the LoRA recap, trace the small matrix factors beside the frozen weights. Our drawing uses the paper’s column-vector convention and lets you change which correction directions the factors can represent.

### [GPT-3](https://decodellms.com/papers/gpt3#worked-example)

[Jay Alammar · How GPT3 Works](https://jalammar.github.io/how-gpt3-works-visualizations-animations/)

Watch a single sentence supply several training examples. Move the boundary in Noor’s sentence here to see exactly what the model knows and how much the next prediction costs.

### [Direct preference optimization](https://decodellms.com/papers/dpo#worked-example)

[Preference Tuning LLMs with Direct Preference Optimization Methods](https://huggingface.co/blog/pref-tuning#alignment-without-reinforcement-learning)

Look at the dataset illustration with two answers to one prompt. Our example opens those two answers into token probabilities and shows why each answer is compared against its own frozen reference score.

### [Chain-of-thought prompting](https://decodellms.com/papers/cot#worked-example)

[Prompt Engineering Guide · Chain-of-Thought Prompting](https://www.promptingguide.ai/techniques/cot)

Compare the example prompts with and without worked steps before the answer. Our exercise follows a generated result into the next step and checks whether an apparently correct answer came from valid arithmetic.

### [Chinchilla](https://decodellms.com/papers/chinchilla#worked-example)

[Google DeepMind · An empirical analysis of compute-optimal large language model training](https://deepmind.google/blog/an-empirical-analysis-of-compute-optimal-large-language-model-training/)

Locate Gopher and Chinchilla on the authors’ plot of parameters and training tokens. Our fixed-area exercise lets you change those two quantities together and check where the simplified cost estimate differs from the reported runs.

### [ReAct](https://decodellms.com/papers/react#worked-example)

[ReAct: Synergizing Reasoning and Acting in Language Models](https://react-lm.github.io/)

Follow the Wikipedia and household traces and distinguish each action from the reply it receives. Our drawings let you inspect when a failed search should switch to a fallback and how new evidence can redirect the next action.

### [Language model scaling laws](https://decodellms.com/papers/scaling#visual-8-4)

[Stanford CS336 · Scaling Laws Basics, lecture 9](https://raw.githubusercontent.com/stanford-cs336/spring2025-lectures/fb79eb018fa047bf99c4c785dcbbd62fff361e54/nonexecutable/2025%20Lecture%209%20-%20Scaling%20laws%20basics.pdf#page=42)

On slide 42, compare training a small model longer with stopping a larger model sooner. Our calculation separates the effect of model size from the work left unfinished at a fixed budget.

## Computer Vision

### [YOLO](https://decodellms.com/papers/yolo#worked-example)

[Anchor Boxes · Dive into Deep Learning](https://d2l.ai/chapter_computer-vision/anchor.html)

Use the intersection-over-union drawing and the before-and-after suppression example to see why two boxes can represent one object. Our YOLO bicycle exercise lets you move the second box and watch it cross the suppression cutoff.

### [NeRF](https://decodellms.com/papers/nerf#worked-example)

[NeRF: Neural Radiance Fields · Authors’ Illustrated Project](https://www.matthewtancik.com/nerf)

Follow the camera rays into the scene and compare the observed and rendered pixels. Our mug example lets you switch between two views and inspect each one’s training error.

### [Vision Transformer](https://decodellms.com/papers/vit#worked-example)

[Transformers for Image Recognition at Scale · Google Research](https://research.google/blog/transformers-for-image-recognition-at-scale/)

Follow the patches into the Transformer and inspect the learned position grid. Our wing exercise lets you alter one pixel, calculate its projected token and see what changes when the identical patch moves.

### [Oriented gradients](https://decodellms.com/papers/hog#worked-example)

[Histogram of Oriented Gradients Explained Using OpenCV](https://learnopencv.com/histogram-of-oriented-gradients/)

Follow the arrows in one 8 × 8 cell into the orientation histogram. Our sleeve example isolates one vote and then follows its contribution through block normalization.

### [Faster R-CNN](https://decodellms.com/papers/faster-rcnn#visual-1-2)

[Region-Based CNNs · Dive into Deep Learning](https://d2l.ai/chapter_computer-vision/rcnn.html)

Compare the 2 × 2 region-of-interest pooling diagram with the Faster R-CNN diagram. Our bicycle exercise changes the proposal width so you can watch the pooled numbers change while the output shape stays fixed.

## Reinforcement Learning

### [PPO](https://decodellms.com/papers/ppo#visual-1-1)

[Hugging Face Deep RL Course · The Clipped Surrogate Objective Function](https://huggingface.co/learn/deep-rl-course/unit8/clipped-surrogate-objective)

Compare where the positive and negative advantage curves flatten. Our cart example lets the probability ratio cross the clipping threshold so you can see which sampled move has stopped improving the objective.

### [Deep Q-learning](https://decodellms.com/papers/dqn#visual-3-2)

[Hugging Face Deep RL Course · The Deep Q-Network](https://huggingface.co/learn/deep-rl-course/unit3/deep-q-network)

Look at how the four-frame stack enters the network and comes out as one score per action. Our delivery fork lets you reveal those frames and test what happens when the robot sometimes ignores its highest score.

### [Dreamer](https://decodellms.com/papers/dreamer#worked-example)

[Google Research · Introducing Dreamer](https://research.google/blog/introducing-dreamer-scalable-reinforcement-learning-using-world-models/)

Follow the compact green states from camera frames through imagined actions. Our cup example pauses at the next image so you can compare the model’s forecast with what the camera actually sees.

### [AlphaGo](https://decodellms.com/papers/alphago#visual-4-2)

[Modern Descartes · A Deep Dive into Monte Carlo Tree Search (method tutorial)](https://www.moderndescartes.com/essays/deep_dive_mcts/#uct-upper-confidence-bounds-applied-to-trees)

Follow the tree diagram from the selected branch to the leaf and then back up. Our abstract tree shows how a pending evaluation can briefly change which branch a second worker chooses.

### [Asynchronous reinforcement learning](https://decodellms.com/papers/a3c#visual-3-3)

[Lil’Log · Policy Gradient Algorithms](https://lilianweng.github.io/posts/2018-04-08-policy-gradient/#a3c)

The A3C and A2C diagram shows which workers can send updates independently. Our warehouse example follows one worker whose local weights are already out of date when its update reaches the shared model.

## Deep Learning

### [ResNet](https://decodellms.com/papers/resnet#visual-3-2)

[Dive into Deep Learning · Residual Networks](https://d2l.ai/chapter_convolutional-modern/resnet.html)

Figure 7.4.3 shows both an identity shortcut and a projection for a shape change. Our shortcut diagrams let you calculate the addition in one location and see which locations survive a stride.

### [Generative adversarial networks](https://decodellms.com/papers/gan#worked-example)

[Google for Developers · Overview of GAN Structure](https://developers.google.com/machine-learning/gan/gan_structure)

Follow both streams into the discriminator in the training diagram. Our handwritten-card example traces what changes when you train the discriminator or the generator.

### [BERT](https://decodellms.com/papers/bert#worked-example)

[The Illustrated BERT, ELMo, and co. · Masked Language Model](https://jalammar.github.io/illustrated-bert/#masked-language-model)

Follow the missing word from its input slot to the prediction. Our exercise lets you swap the mask for a random or unchanged token while keeping the answer key fixed.

### [AlexNet](https://decodellms.com/papers/alexnet#worked-example)

[Dive into Deep Learning · AlexNet and Learned Image Representations](https://d2l.ai/chapter_convolutional-modern/alexnet.html)

Compare the first-layer filters with the succession of layers in Figures 7.1.1 and 7.1.2. Our leopard example follows one local clue through a filter, pooling and the ranked predictions.

## Natural Language Processing (NLP)

### [Word2Vec](https://decodellms.com/papers/word2vec#visual-2-1)

[The Illustrated Word2vec](https://jalammar.github.io/illustrated-word2vec/#skipgram)

Follow the sliding window to see one center word create several separate prediction examples. Our diagrams follow one of those targets into a tree decision and show how its error moves the model’s score.

### [GloVe](https://decodellms.com/papers/glove#worked-example)

[Pretrained Word Embeddings · GloVe co-occurrence](https://www.analyticsvidhya.com/blog/2020/03/pretrained-word-embeddings-nlp/)

Look for the little cricket and football co-occurrence table. Our ice and steam exercise lets you change one observation and trace it through the row total, probability ratio and fitting target.

### [ELMo](https://decodellms.com/papers/elmo#worked-example)

[The Illustrated BERT, ELMo, and co. · ELMo: Context Matters](https://jalammar.github.io/illustrated-bert/#elmo-context-matters)

Follow the two arrows through the same word from opposite directions. Our exercise joins those states at “play,” then shows how their contribution changes when a downstream task reweights the layers.

### [GPT-2](https://decodellms.com/papers/gpt2#worked-example)

[The Illustrated GPT-2](https://jalammar.github.io/illustrated-gpt2/#the-illustrated-masked-self-attention)

Read one row of the triangular attention mask and count the positions it can use. Our library announcement shows how the same restriction supplies training targets before the model ever sees a summary cue.

### [The Illustrated Transformer](https://decodellms.com/papers/illustrated#visual-3-2)

[Transformer Explainer · Georgia Tech Polo Club](https://poloclub.github.io/transformer-explainer/)

This interactive explanation uses GPT-2 to show how attention heads rejoin. Our translation exercise isolates that shared operation with two small output rows and a projection you can check by hand.

## AI Ethics and Fairness

### [Gender Shades](https://decodellms.com/papers/shades#worked-example)

[Gender Shades project overview](https://gendershades.org/overview.html)

Look at the benchmark composition and the table of subgroup error rates. Our scanner example lets you change the test mix while keeping subgroup rates fixed, so you can see why pooled accuracy alone cannot describe that table.

### [Datasheets for datasets](https://decodellms.com/papers/datasheets#visual-4-2)

[The Data Cards Playbook](https://sites.research.google/datacardsplaybook/)

Open the template themes for dataset version and maintenance, then trace our rejected frame from capture to its documented exclusion and later review.

### [Model cards](https://decodellms.com/papers/cards#visual-2-1)

[Introducing the Model Card Toolkit for Easier Model Transparency Reporting](https://research.google/blog/introducing-the-model-card-toolkit-for-easier-model-transparency-reporting/)

Look at the illustrated card with one panel for training data and another for evaluation. Our parcel matrix opens up the quantitative panel so you can see exactly which cases belong in each reported error rate.

### [The mythos of interpretability](https://decodellms.com/papers/mythos#visual-1-2)

[The Building Blocks of Interpretability](https://distill.pub/2018/building-blocks/)

Follow the example from feature visualization to attribution and the hovered spatial heatmap, then compare it with our single-image edit and the separate audit of which frost alerts were missed.

### [Fairness and abstraction](https://decodellms.com/papers/abstraction#visual-3-2)

[Fairness and Machine Learning — Causality](https://fairmlbook.org/causal.html)

Compare the alternative Berkeley admissions diagrams to see how including another relationship can change the question being asked. Our library example widens the decision boundary to include confirmation and timely appeal.

## Meta-Learning and Few-Shot Learning

### [Matching networks](https://decodellms.com/papers/matching#worked-example)

[Lil’Log · Matching Networks](https://lilianweng.github.io/posts/2018-11-30-meta-learning/#matching-networks)

Trace the separate arrows from the query to the labeled support examples. Our tiles let you add a second vote for one studio and see why the closest individual match can lose.

### [MAML](https://decodellms.com/papers/maml#worked-example)

[Berkeley AI Research · Learning to Learn](https://bair.berkeley.edu/blog/2017/07/18/learning-to-learn/#model-agnostic-meta-learning-maml)

Follow the gray arrows from a shared starting point toward different task solutions. Our harbor example gives each adapted copy a held-out error, then uses both errors to move the shared start.

### [Prototypical networks](https://decodellms.com/papers/proto#visual-1-2)

[UvA Deep Learning Notebooks · Prototypical Networks](https://uvadlc-notebooks.readthedocs.io/en/latest/tutorial_notebooks/tutorial16/Meta_Learning.html#Prototypical-Networks)

Notice how each black prototype sits at the mean of its class’s colored points. Our shell example lets you move a candidate center to see exactly why the mean minimizes the sum of squared distances.

### [Learning to optimize](https://decodellms.com/papers/l2l#visual-2-2)

[Berkeley AI Research · Learning to Learn (method overview)](https://bair.berkeley.edu/blog/2017/07/18/learning-to-learn/#few-shot-learning)

The example meta-learning setup shows training from repeated tasks. Our brightness dial opens the learned-optimizer version of that setup and shows how the outer learning signal depends on a sequence of small updates.

### [An optimizer for few-shot learning](https://decodellms.com/papers/meta-lstm#visual-4-2)

[Lil’Log · LSTM Meta-Learner](https://lilianweng.github.io/posts/2018-11-30-meta-learning/#lstm-meta-learner)

In the learner and meta-learner diagram, follow support feedback into the weight updates and query feedback into training the optimizer. Our leaf episode also shows why its test predictions use normalization statistics from the current support images.

## Graph Neural Networks

### [Graph convolutional networks](https://decodellms.com/papers/gcn#visual-2-2)

[Understanding Convolutions on Graphs](https://distill.pub/2021/understanding-gnns/)

Select a node in the convolution explorer and look at the update equation for that node. Our Sensors walkthrough works out an edge multiplier and shows how known labels supply training loss.

### [GraphSAGE](https://decodellms.com/papers/sage#visual-1-2)

[GraphSAGE Project: Inductive Representation Learning on Large Graphs](https://snap.stanford.edu/graphsage/)

Follow the sample-and-aggregate illustration outward to selected neighbors and back to the target. Our example then lets you alter an aggregated clue and see what unit-length normalization preserves.

### [Graph attention networks](https://decodellms.com/papers/gat#visual-1-2)

[Graph Attention Networks project overview](https://petar-v.com/GAT/)

Inspect the comparison between graph convolution and attention, then look at the different weights from the heads. Our railway example separates the score used for weighting from the delay carried by each message.

### [Graph isomorphism networks](https://decodellms.com/papers/gin#visual-2-2)

[GIN: How to Design the Most Powerful Graph Neural Network](https://mlabonne.github.io/blog/posts/2022-04-25-Graph_Isomorphism_Network.html)

Compare the examples that show how sum, mean and max summarize node features. Our whole-graph readout exercise repeats a feature bag to show why retaining counts matters even after the neighborhood updates.

### [PATCHY-SAN](https://decodellms.com/papers/patchy-san#visual-3-2)

[A Gentle Introduction to Graph Neural Networks](https://distill.pub/2021/gnn-intro/)

Compare the two adjacency matrices for the same graph. Our PATCHY-SAN example shows how renaming devices changes their input IDs while the normalized patch follows their rooted structural roles.

## Transformer Foundations

### [GPT-1](https://decodellms.com/papers/gpt1#visual-1-1)

[The Illustrated GPT-2](https://jalammar.github.io/illustrated-gpt2/#the-illustrated-masked-self-attention)

Find the masked attention pattern in GPT-2. Which positions can the original GPT use to predict the next word?

### [T5](https://decodellms.com/papers/t5#visual-1-1)

[Harvard NLP · The Annotated Transformer](https://nlp.seas.harvard.edu/annotated-transformer/#attention)

Trace a decoder query to the encoder’s keys. Then trace it to earlier output tokens. The two routes use different masks.

### [RoBERTa](https://decodellms.com/papers/roberta#visual-1-1)

[The Illustrated BERT, ELMo, and co. · Masked Language Model](https://jalammar.github.io/illustrated-bert/#masked-language-model)

Look at the masked word in the BERT example. Imagine erasing a different word each time the same sentence comes back.

## The GPT Lineage

### [Codex](https://decodellms.com/papers/codex#visual-1-1)

[Codex · Figure 3](https://arxiv.org/pdf/2107.03374v2#page=3)

Compare the test cases with the problem statement. Which behavior could pass those tests while still violating the request?

### [InstructGPT](https://decodellms.com/papers/instructgpt#visual-3-1)

[Preference Tuning LLMs with Direct Preference Optimization Methods](https://huggingface.co/blog/pref-tuning#alignment-without-reinforcement-learning)

Follow the winning answer and its rejected partner. Locate the separate reward model that InstructGPT trains before policy optimization.

### [GPT-4](https://decodellms.com/papers/gpt4#visual-1-1)

[Stanford CS336 · Scaling Laws Basics, lecture 9](https://raw.githubusercontent.com/stanford-cs336/spring2025-lectures/fb79eb018fa047bf99c4c785dcbbd62fff361e54/nonexecutable/2025%20Lecture%209%20-%20Scaling%20laws%20basics.pdf#page=42)

Look at the smaller runs that inform a scaling curve. Mark where a prediction for the largest run would sit beyond the observations.

### [Deliberative Alignment](https://decodellms.com/papers/deliberative-alignment#visual-1-1)

[Deliberative Alignment · Figure 3](https://arxiv.org/pdf/2412.16339v2#page=5)

Find the point at which a written safety rule enters the training process. Which input will the deployed model still need?

## Scaling Laws & Training Theory

### [Emergent Abilities](https://decodellms.com/papers/emergent-abilities#visual-1-1)

[Stanford CS336 · Scaling Laws Basics, lecture 9](https://raw.githubusercontent.com/stanford-cs336/spring2025-lectures/fb79eb018fa047bf99c4c785dcbbd62fff361e54/nonexecutable/2025%20Lecture%209%20-%20Scaling%20laws%20basics.pdf#page=42)

Compare the smooth trend in language modeling loss with the score on a single task. The two vertical axes measure different things.

### [Emergence Mirage](https://decodellms.com/papers/emergence-mirage#visual-1-1)

[Emergence Mirage · Figure 3](https://arxiv.org/pdf/2304.15004v2#page=5)

Follow one set of predictions as the scoring rule changes. Which information does exact matching discard?

### [Data-Constrained Scaling](https://decodellms.com/papers/data-constrained-scaling#visual-2-1)

[Google DeepMind · An empirical analysis of compute-optimal large language model training](https://deepmind.google/blog/an-empirical-analysis-of-compute-optimal-large-language-model-training/)

Trace the training tokens assigned to a model at one compute budget. Which of those tokens would be repeats if the supply of fresh text ran out?

## Open-Source LLM Milestones

### [LLaMA](https://decodellms.com/papers/llama#visual-2-1)

[Google DeepMind · An empirical analysis of compute-optimal large language model training](https://deepmind.google/blog/an-empirical-analysis-of-compute-optimal-large-language-model-training/)

Look at how the preferred model size changes with the training budget. Consider how the choice changes if the model must serve many more predictions later.

### [Llama 2](https://decodellms.com/papers/llama2#visual-2-1)

[Preference Tuning LLMs with Direct Preference Optimization Methods](https://huggingface.co/blog/pref-tuning#alignment-without-reinforcement-learning)

Identify the preference pair. In Llama 2, ask whether the rating rewards a helpful response or a safe one.

### [Llama 3](https://decodellms.com/papers/llama3#visual-1-1)

[Stanford CS336 · Scaling Laws Basics, lecture 9](https://raw.githubusercontent.com/stanford-cs336/spring2025-lectures/fb79eb018fa047bf99c4c785dcbbd62fff361e54/nonexecutable/2025%20Lecture%209%20-%20Scaling%20laws%20basics.pdf#page=42)

Trace the lowest loss attainable along each fixed compute budget. Those points help choose how to divide the next training run between model size and data.

### [Mistral 7B](https://decodellms.com/papers/mistral7b#visual-1-1)

[Harvard NLP · The Annotated Transformer](https://nlp.seas.harvard.edu/annotated-transformer/#attention)

Start with a single row of attention scores. Slide a short window across it and notice which older positions become unreachable in one layer.

### [Mixtral](https://decodellms.com/papers/mixtral#visual-1-1)

[Mixtral · Figure 1](https://arxiv.org/pdf/2401.04088v1#page=2)

Count the routes that receive weight for a single token. Then compare that count with the total number of available experts.

### [DeepSeek-V2](https://decodellms.com/papers/deepseek-v2#visual-1-1)

[Harvard NLP · The Annotated Transformer](https://nlp.seas.harvard.edu/annotated-transformer/#attention)

Identify the keys and values associated with old positions. Which information would you need to recover from one stored latent vector?

### [DeepSeek-V3](https://decodellms.com/papers/deepseek-v3#visual-2-1)

[DeepSeek-V3 · Figure 5](https://arxiv.org/pdf/2412.19437v2#page=13)

Identify the pieces of work that can run at once. A shorter wait for communication changes elapsed time without deleting model layers.

### [DeepSeek-R1](https://decodellms.com/papers/deepseekr1#visual-1-1)

[DeepSeek-R1 · Figure 2](https://arxiv.org/pdf/2501.12948v2#page=6)

Read the horizontal axis as training progress. Compare how the evaluation score changes with how much reasoning the model generates.

### [Qwen3](https://decodellms.com/papers/qwen3#visual-1-1)

[Prompt Engineering Guide · Chain-of-Thought Prompting](https://www.promptingguide.ai/techniques/cot)

Find the worked reasoning in the prompt example. Qwen3 also lets the user influence whether the model spends tokens working through the answer.

### [Gemma 2](https://decodellms.com/papers/gemma2#visual-1-1)

[Harvard NLP · The Annotated Transformer](https://nlp.seas.harvard.edu/annotated-transformer/#attention)

Follow the scores just before the softmax. Soft-capping changes how far an extreme score can pull away from its neighbors.

## Efficient Attention & Architecture Innovations

### [FlashAttention](https://decodellms.com/papers/flashattention#visual-4-1)

[Harvard NLP · The Annotated Transformer](https://nlp.seas.harvard.edu/annotated-transformer/#attention)

Locate the large matrix between the query–key product and the value product. FlashAttention computes parts of that matrix only when needed.

### [FlashAttention-2](https://decodellms.com/papers/flashattention2#visual-1-1)

[Harvard NLP · The Annotated Transformer](https://nlp.seas.harvard.edu/annotated-transformer/#attention)

Trace one query row to its output. Which quantities would two workers have to combine if they split the row across keys?

### [Grouped-Query Attention](https://decodellms.com/papers/gqa#visual-1-1)

[Harvard NLP · The Annotated Transformer](https://nlp.seas.harvard.edu/annotated-transformer/#attention)

Count the query, key and value projections in the multi-head example. Keep the queries separate while sharing keys and values within a group.

### [Rotary Position Embedding](https://decodellms.com/papers/rope#visual-1-1)

[Rotary Position Embedding · Figure 1](https://arxiv.org/pdf/2104.09864v5#page=5)

Trace each vector from its original direction to its rotated one. Move both positions equally and check what happens to their angular difference.

### [Mamba](https://decodellms.com/papers/mamba#visual-1-1)

[Mamba · Figure 2](https://arxiv.org/pdf/2312.00752v2#page=6)

Follow the recurrent state through one input. Look for the quantities computed from the current token that control what enters and leaves that state.

### [Ring Attention](https://decodellms.com/papers/ringattention#visual-1-1)

[Harvard NLP · The Annotated Transformer](https://nlp.seas.harvard.edu/annotated-transformer/#attention)

Pick one block of queries. Follow the information it needs from keys and values as each new block reaches its device.

### [ModernBERT](https://decodellms.com/papers/modernbert#visual-1-1)

[The Illustrated BERT, ELMo, and co. · Masked Language Model](https://jalammar.github.io/illustrated-bert/#masked-language-model)

Find the two directions of context in the masked-word example. A local layer keeps both directions but limits how far each one can reach.

## Alignment & Safety

### [Helpful and Harmless RLHF](https://decodellms.com/papers/hh-rlhf#visual-2-1)

[Preference Tuning LLMs with Direct Preference Optimization Methods](https://huggingface.co/blog/pref-tuning#alignment-without-reinforcement-learning)

Track two answers to the same prompt. Which reward signal could prefer an answer that gives less information to a risky request?

### [Constitutional AI](https://decodellms.com/papers/constitutional-ai#visual-1-1)

[Constitutional AI · Figure 1](https://arxiv.org/pdf/2212.08073v1#page=2)

Locate the written principle used to critique a draft. Then find where model-generated comparisons change later training.

### [GRPO](https://decodellms.com/papers/grpo#visual-1-1)

[Hugging Face Deep RL Course · The Clipped Surrogate Objective Function](https://huggingface.co/learn/deep-rl-course/unit8/clipped-surrogate-objective)

Find the ratio comparing the current and old policies. GRPO also needs an advantage, which it estimates from other answers to the same prompt.

### [SPIN](https://decodellms.com/papers/spin#visual-1-1)

[Preference Tuning LLMs with Direct Preference Optimization Methods](https://huggingface.co/blog/pref-tuning#alignment-without-reinforcement-learning)

Trace the source of the losing answer in a preference pair. In SPIN the current model supplies its own competing response.

### [DAPO](https://decodellms.com/papers/dapo#visual-1-1)

[Hugging Face Deep RL Course · The Clipped Surrogate Objective Function](https://huggingface.co/learn/deep-rl-course/unit8/clipped-surrogate-objective)

Inspect both boundaries of the clipping region. What changes if only the upper boundary moves farther from one?

### [Let’s Verify Step by Step](https://decodellms.com/papers/verify-step-by-step#visual-1-1)

[Let’s Verify Step by Step · Figure 2](https://arxiv.org/pdf/2305.20050v1#page=6)

Compare scoring the final answer with scoring each line. Find the earliest place a faulty solution could be detected.

## Prompting & Reasoning Strategies

### [Zero-Shot CoT](https://decodellms.com/papers/zero-shot-cot#visual-1-1)

[Prompt Engineering Guide · Chain-of-Thought Prompting](https://www.promptingguide.ai/techniques/cot)

Locate the examples in the illustrated prompt. What information disappears when only a short instruction to reason remains?

### [Tree of Thoughts](https://decodellms.com/papers/tree-of-thoughts#visual-1-1)

[Prompt Engineering Guide · Chain-of-Thought Prompting](https://www.promptingguide.ai/techniques/cot)

Trace one chain of intermediate results. At which point could a second candidate be worth keeping until a later check?

### [Self-Consistency](https://decodellms.com/papers/self-consistency#visual-2-1)

[Prompt Engineering Guide · Chain-of-Thought Prompting](https://www.promptingguide.ai/techniques/cot)

Cover the intermediate steps and compare only the proposed final answers. Different paths can vote for the same outcome.

### [The Prompt Report](https://decodellms.com/papers/prompt-report#visual-1-1)

[The Prompt Report · Figure 2.2](https://arxiv.org/pdf/2406.06608v6#page=9)

Locate a technique you use in the taxonomy. Which of its neighboring techniques could you test without changing the task?

### [Scaling Test-Time Compute](https://decodellms.com/papers/test-time-compute#visual-2-1)

[Scaling Test-Time Compute · Figure 2](https://arxiv.org/pdf/2408.03314v1#page=8)

Follow the score for one level of problem difficulty as the budget changes. Repeat at another difficulty before choosing a search strategy.

### [STaR](https://decodellms.com/papers/star#visual-4-1)

[STaR · Figure 4](https://arxiv.org/pdf/2203.14465v2#page=6)

Find the return arrow from accepted explanations to training. Which attempted explanations get a second chance with an answer hint?

## Parameter-Efficient Fine-Tuning

### [QLoRA](https://decodellms.com/papers/qlora#visual-4-1)

[LoRA Recap in Improving LoRA: Implementing DoRA from Scratch](https://magazine.sebastianraschka.com/p/lora-and-dora-from-scratch)

Separate the frozen weights from the update path. Identify which storage cost falls when the frozen part uses fewer bits.

### [DoRA](https://decodellms.com/papers/dora#visual-1-1)

[LoRA Recap in Improving LoRA: Implementing DoRA from Scratch](https://magazine.sebastianraschka.com/p/lora-and-dora-from-scratch)

Trace direction and magnitude separately in the weight diagram. Which part changes if you turn a vector without stretching it?

### [Prefix-Tuning](https://decodellms.com/papers/prefix-tuning#visual-1-1)

[Harvard NLP · The Annotated Transformer](https://nlp.seas.harvard.edu/annotated-transformer/#attention)

Locate the key and value rows. Imagine inserting learned rows before the positions occupied by the example.

### [A Guide to PEFT](https://decodellms.com/papers/peft-guide#visual-1-1)

[LoRA Recap in Improving LoRA: Implementing DoRA from Scratch](https://magazine.sebastianraschka.com/p/lora-and-dora-from-scratch)

Mark the trainable matrices in the adapter. Then compare their placement with methods that add new positions to attention.

### [LLaMA-Factory](https://decodellms.com/papers/llamafactory#visual-1-1)

[LoRA Recap in Improving LoRA: Implementing DoRA from Scratch](https://magazine.sebastianraschka.com/p/lora-and-dora-from-scratch)

Identify the small trainable update. Which other settings must stay fixed for a fair comparison between two fine-tuning runs?

## Retrieval-Augmented Generation

### [MTEB](https://decodellms.com/papers/mteb#visual-1-1)

[The Illustrated Word2vec](https://jalammar.github.io/illustrated-word2vec/#skipgram)

Look at the distance between two vectors. The benchmark changes what counts as a good neighbor from task to task.

### [ColBERT](https://decodellms.com/papers/colbert#visual-1-1)

[The Illustrated Word2vec](https://jalammar.github.io/illustrated-word2vec/#skipgram)

Trace one word to its vector. For late interaction, keep a vector for each contextualized token and find its best partner separately.

### [GraphRAG](https://decodellms.com/papers/graphrag#visual-1-1)

[Retrieval Augmented Generation with Hugging Face Transformers and Ray](https://huggingface.co/blog/ray-rag)

Find the point where passages enter the generator. Compare this evidence with a set of reports summarizing communities in a graph.

### [Ragas](https://decodellms.com/papers/ragas#visual-1-1)

[Retrieval Augmented Generation with Hugging Face Transformers and Ray](https://huggingface.co/blog/ray-rag)

Separate the retrieved passages from the generated answer. Which comparison would catch a true statement unrelated to the question?

### [Self-RAG](https://decodellms.com/papers/self-rag#visual-1-1)

[Retrieval Augmented Generation with Hugging Face Transformers and Ray](https://huggingface.co/blog/ray-rag)

Follow the retriever’s output into the generator. Mark the extra decisions needed to skip retrieval or reject weak support.

### [Extrinsic Hallucinations](https://decodellms.com/papers/extrinsic-hallucinations#visual-1-1)

[Extrinsic Hallucinations · Retrieval-Augmented Evaluation](https://lilianweng.github.io/posts/2024-07-07-hallucination/)

Trace a claim back to its apparent support. Ask whether the evidence actually entails the statement or simply shares its vocabulary.

## Agents & Tool Use

### [Toolformer](https://decodellms.com/papers/toolformer#visual-4-1)

[ReAct: Synergizing Reasoning and Acting in Language Models](https://react-lm.github.io/)

Find where an observation enters the model’s context. Toolformer evaluates whether the inserted result helps predict the text that follows.

### [Voyager](https://decodellms.com/papers/voyager#visual-1-1)

[ReAct: Synergizing Reasoning and Acting in Language Models](https://react-lm.github.io/)

Trace action and observation around one cycle. Voyager adds a library so a verified behavior can be retrieved in another cycle.

### [MemGPT](https://decodellms.com/papers/memgpt#visual-1-1)

[Retrieval Augmented Generation with Hugging Face Transformers and Ray](https://huggingface.co/blog/ray-rag)

Identify what sits outside the prompt. What operation would let a reader revise a stored fact instead of only retrieving it?

### [SWE-bench](https://decodellms.com/papers/swe-bench#visual-1-1)

[SWE-bench · Figure 2](https://arxiv.org/pdf/2310.06770v3#page=2)

Locate the issue, the initial repository state and the tests. Which of these establishes whether a proposed repair succeeds?

### [SWE-agent](https://decodellms.com/papers/swe-agent#visual-1-1)

[ReAct: Synergizing Reasoning and Acting in Language Models](https://react-lm.github.io/)

Follow one action into the environment and examine the returned observation. What would change if the tool showed a smaller part of a file?

### [Effective Agents](https://decodellms.com/papers/effective-agents#visual-1-1)

[Effective Agents · Workflow: Prompt chaining and Workflow: Evaluator-optimizer](https://www.anthropic.com/research/building-effective-agents)

Compare who chooses the next operation in a fixed chain and in the agent loop. Locate where a person could inspect a result.

### [Generative Agents](https://decodellms.com/papers/generative-agents#visual-1-1)

[Generative Agents · Figure 7](https://arxiv.org/pdf/2304.03442v2#page=10)

Trace a remembered event into a later plan. Look for the separate operation that turns several observations into a broader reflection.

## Code Generation

### [StarCoder](https://decodellms.com/papers/starcoder#visual-2-1)

[The Illustrated GPT-2](https://jalammar.github.io/illustrated-gpt2/#the-illustrated-masked-self-attention)

Look at the tokens available before each prediction. Consider how rearranging a suffix into the prefix lets a causal model fill a gap.

### [DeepSeek-Coder](https://decodellms.com/papers/deepseek-coder#visual-2-1)

[The Illustrated GPT-2](https://jalammar.github.io/illustrated-gpt2/#the-illustrated-masked-self-attention)

Trace the earlier context a generated token can use. What changes when related source files are presented together in a useful order?

### [AlphaCode](https://decodellms.com/papers/alphacode#visual-1-1)

[AlphaCode · Figure 4](https://arxiv.org/pdf/2203.07814v1#page=9)

Find the transition from generated candidates to submissions. Which tests can eliminate a candidate without identifying the correct solution?

### [Qwen2.5-Coder](https://decodellms.com/papers/qwen25-coder#visual-1-1)

[Qwen2.5-Coder · Figure 2](https://arxiv.org/pdf/2409.12186v3#page=6)

Track which data enters each training stage. Look for the change from learning code patterns to answering explicit requests.

### [AlphaCodium](https://decodellms.com/papers/alphacodium#visual-1-1)

[ReAct: Synergizing Reasoning and Acting in Language Models](https://react-lm.github.io/)

Follow the model’s action into a tool. A failed test can become a concrete observation for the next proposed program.

## Multimodal Models

### [LLaVA](https://decodellms.com/papers/llava#visual-1-1)

[Tackling Multiple Tasks With a Single Visual Language Model · Google DeepMind](https://deepmind.google/discover/blog/tackling-multiple-tasks-with-a-single-visual-language-model/)

Find where image features enter the language model. Compare a learned projection with a separate cross-attention pathway.

### [Gemini 1.0](https://decodellms.com/papers/gemini#visual-1-1)

[CLIP: Connecting Text and Images · OpenAI](https://openai.com/index/clip/)

Compare pairing a whole image with a caption to reasoning over a mixture of visual and written information in one input.

### [ColPali](https://decodellms.com/papers/colpali#visual-4-1)

[Transformers for Image Recognition at Scale · Google Research](https://research.google/blog/transformers-for-image-recognition-at-scale/)

Trace one patch from a page into the visual encoder. Keep that patch representation available so an individual query token can select it.

### [Pixtral 12B](https://decodellms.com/papers/pixtral#visual-1-1)

[Transformers for Image Recognition at Scale · Google Research](https://research.google/blog/transformers-for-image-recognition-at-scale/)

Count the patches along the width and height of the input. Which counts change if the image becomes wider at the same patch size?

### [Molmo](https://decodellms.com/papers/molmo#visual-1-1)

[Molmo · Figure 2](https://arxiv.org/pdf/2409.17146v2#page=3)

Follow one description or pointing example into training. What extra information does a location provide beyond an object’s name?

## Long Context

### [ALiBi](https://decodellms.com/papers/alibi#visual-1-1)

[Harvard NLP · The Annotated Transformer](https://nlp.seas.harvard.edu/annotated-transformer/#attention)

Find the score matrix before normalization. Place a larger penalty on each successively more distant key and compare two heads with different slopes.

### [YaRN](https://decodellms.com/papers/yarn#visual-3-1)

[YaRN · Figure 3](https://arxiv.org/pdf/2309.00071v3#page=8)

Separate the curve for next-token surprise from the passkey result. Which measurement actually requires returning one specific distant fact?

### [LongBench v2](https://decodellms.com/papers/longbench-v2#visual-2-1)

[LongBench v2 · Figure 2](https://arxiv.org/pdf/2412.15204v2#page=5)

Follow a submitted question through both review steps. Which answers cause the question to return to its author for revision?

### [Self-Route](https://decodellms.com/papers/self-route#visual-2-1)

[Self-Route · Figure 2](https://arxiv.org/pdf/2407.16833v2#page=3)

Locate the cases where the paired scores agree. Agreement alone leaves open the possibility that both answers are wrong.

### [Michelangelo](https://decodellms.com/papers/michelangelo#visual-3-1)

[Michelangelo · Figure 3](https://arxiv.org/pdf/2409.12640v2#page=12)

Track the requested turn through the conversation. How would you distinguish selecting the wrong occurrence from copying the right occurrence incorrectly?

## Reasoning Models

### [Reasoning Survey](https://decodellms.com/papers/reinforced-reasoning-survey#visual-1-1)

[Prompt Engineering Guide · Chain-of-Thought Prompting](https://www.promptingguide.ai/techniques/cot)

Locate the generated intermediate steps. Which could receive a reward while training, and which consume extra time only when answering?

### [Reasoning Blueprint](https://decodellms.com/papers/reasoning-blueprint#visual-1-1)

[Reasoning Blueprint · Figure 5](https://arxiv.org/pdf/2501.11223v5#page=8)

Locate the components that affect training and those used during inference. Which could you change while keeping model weights fixed?

### [s1](https://decodellms.com/papers/s1#visual-1-1)

[s1 · Figure 2](https://arxiv.org/pdf/2501.19393v3#page=3)

Find where the model tries to stop. Compare ending the response there with extending the available reasoning budget.

### [Kimi k1.5](https://decodellms.com/papers/kimi-k15#visual-2-1)

[Kimi k1.5 · Figure 7](https://arxiv.org/pdf/2501.12599v4#page=14)

Follow the relationship between response length and performance. Compare a long reasoning trace with a model trained to produce a shorter one.

### [LIMO](https://decodellms.com/papers/limo#visual-1-1)

[LIMO · Figure 2](https://arxiv.org/pdf/2502.03387v3#page=4)

Look at how the examples are chosen. Which control would separate the effect of the selection process from the effect of dataset size?

### [Long Chain of Thought](https://decodellms.com/papers/long-cot#visual-1-1)

[Long Chain of Thought · Figure 3](https://arxiv.org/pdf/2502.03373v1#page=5)

Compare two reasoning paths reaching the same answer. Check how a length-dependent reward can rank the two paths differently.

## Quantization & Inference Optimization

### [GPTQ](https://decodellms.com/papers/gptq#visual-1-1)

[GPTQ · Figure 2](https://arxiv.org/pdf/2210.17323v2#page=4)

Follow the error introduced by rounding a weight. Locate where the algorithm adjusts the weights still waiting to be rounded.

### [AWQ](https://decodellms.com/papers/awq#visual-2-1)

[AWQ · Figure 2](https://arxiv.org/pdf/2306.00978v6#page=3)

Identify the channels activated most strongly by the calibration data. Look for how scaling those channels changes the effect of rounding.

### [vLLM](https://decodellms.com/papers/vllm#visual-1-1)

[vLLM · Figure 6](https://arxiv.org/pdf/2309.06180v1#page=6)

Follow a request’s logical blocks to their physical locations. Adjacent tokens can occupy different regions of memory.

### [Speculative Decoding](https://decodellms.com/papers/speculative-decoding#visual-2-1)

[The Illustrated GPT-2](https://jalammar.github.io/illustrated-gpt2/#the-illustrated-masked-self-attention)

Find the next-token distribution of the large model. A smaller proposer can draft several guesses before the larger model verifies them.

### [Medusa](https://decodellms.com/papers/medusa#visual-3-1)

[The Illustrated GPT-2](https://jalammar.github.io/illustrated-gpt2/#the-illustrated-masked-self-attention)

Trace a single next-token prediction. What extra guesses become possible if different heads predict farther ahead from the same state?

## Data Engineering & Evaluation

### [FineWeb](https://decodellms.com/papers/fineweb#visual-1-1)

[FineWeb · Figure 3](https://arxiv.org/pdf/2406.17557v2#page=5)

Compare the document collections before and after each filtering decision. Check what the authors measure to decide whether a filter helped.

### [MMLU](https://decodellms.com/papers/mmlu#visual-2-1)

[Jay Alammar · How GPT3 Works](https://jalammar.github.io/how-gpt3-works-visualizations-animations/)

Find the examples placed before a test question. What would you hold constant when comparing scores across different subjects?

### [GPQA](https://decodellms.com/papers/gpqa#visual-1-1)

[GPQA · §3, Table 2](https://arxiv.org/pdf/2311.12022v1#page=6)

Look at how the benchmark separates expert and non-expert responses. Which evidence would help distinguish a hard question from an ambiguous one?

### [IFEval](https://decodellms.com/papers/ifeval#visual-3-1)

[IFEval · Figure 2](https://arxiv.org/pdf/2311.07911v1#page=5)

Identify the verifiable requirements in the instruction. Which ones can be tested separately, and when does the entire response pass?

### [On the Measure of Intelligence](https://decodellms.com/papers/arc#visual-1-1)

[On the Measure of Intelligence · Figure 4](https://arxiv.org/pdf/1911.01547v2#page=48)

Trace one colored cell from the demonstration input to the output. Apply the same transformation to a test grid with a different color.
