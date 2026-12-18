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
