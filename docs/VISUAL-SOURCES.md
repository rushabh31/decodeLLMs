# Illustrated explanations and original exercises

Use the first link to try a decodeLLMs exercise. The second opens the illustrated explanation that informed it. Some sources explain a shared technique or one part of a larger paper. The original publications, results and figure numbers are indexed in the [paper map](PAPER-MAP.md) and [figure map](FIGURE-MAP.md).

## Model Architecture

### [The Transformer](https://decodellms.com/papers/attention#worked-example)

[Harvard NLP · The Annotated Transformer](https://nlp.seas.harvard.edu/annotated-transformer/#attention)

Follow the two matrix products in the scaled attention diagram. Our “make” example works through the first product one coordinate at a time and keeps the value aside until the shares are known.

### [The Illustrated Transformer](https://decodellms.com/papers/illustrated#visual-3-2)

[Transformer Explainer · Georgia Tech Polo Club](https://poloclub.github.io/transformer-explainer/)

This interactive explanation uses GPT-2 to show how attention heads rejoin. Our translation exercise isolates that shared operation with two small output rows and a projection you can check by hand.

### [Mixtral](https://decodellms.com/papers/mixtral#visual-5-1)

[Mixture of Experts Explained · Hugging Face (method-level)](https://huggingface.co/blog/moe)

Compare the Switch Transformer routing graphic with the expert-parallelism diagram. Mixtral chooses a pair per token, so our setup follows two-token assignments and counts their shared work.

### [DeepSeek-V2](https://decodellms.com/papers/deepseek-v2#visual-5-1)

[DeepSeek-V2 Model Architecture · DeepSeek-AI project guide](https://github.com/deepseek-ai/DeepSeek-V2#5-model-architecture)

Find the separate attention and MoE paths in the architecture drawing. Our decoding ledger counts why all those attention heads can consult the past through one shared latent and a small positional key.

### [DeepSeek-V3](https://decodellms.com/papers/deepseek-v3#visual-5-1)

[A Visual Guide to Mixture of Experts · Maarten Grootendorst (method-level)](https://newsletter.maartengrootendorst.com/p/a-visual-guide-to-mixture-of-experts)

Compare the router and load-balancing drawings, where many tokens may converge on a few experts. Our diagram implements V3’s alternative selection bias and then recomputes weights from the unchanged affinities of the winners.

### [FlashAttention](https://decodellms.com/papers/flashattention#visual-5-1)

[A Deep Dive into FlashAttention · Tiling and Online Softmax](https://mseyfi.github.io/posts/LLM/FlashAttention.html)

Follow the separate blue query and red key/value tile paths. Our worked backward pass opens one recreated probability and follows the gradient back through it.

### [FlashAttention-2](https://decodellms.com/papers/flashattention2#visual-5-1)

[FlashAttention-2 · Princeton NLP illustrated explanation](https://princeton-nlp.github.io/flash-atttention-2/)

Compare the arrows for splitting keys and splitting queries inside a block. Our diagram follows which backward gradient still has to meet across workers.

### [Grouped-Query Attention](https://decodellms.com/papers/gqa#visual-5-1)

[Grouped-Query Attention · Head Sharing and KV Cache](https://www.abhik.xyz/concepts/attention/grouped-query-attention)

Follow two queries into the same K/V group and inspect their separate score rows. Our example holds the shared values fixed while moving the focus between the two learned queries.

### [Rotary Position Embedding](https://decodellms.com/papers/rope#visual-5-1)

[Llama Nuts and Bolts · RoPE illustrated method guide](https://adalkiran.github.io/llama-nuts-and-bolts/10-ROPE-ROTARY-POSITIONAL-EMBEDDINGS/)

Compare the frequency diagrams at positions 300 and 301. Our two-plane exercise shows why components with different rotation rates can disagree about whether a displacement looks familiar.

### [Mamba](https://decodellms.com/papers/mamba#visual-5-1)

[The Annotated S4 · illustrated state-space background](https://srush.github.io/annotated-s4/)

Follow the recurrent diagram from the stored state into the next update. Our Mamba example adds the missing ingredient for selection by changing the effective step length with the input.

### [Ring Attention](https://decodellms.com/papers/ringattention#visual-5-1)

[Ring Attention Explained · Coconut Mode](https://coconut-mode.com/posts/ring-attention/)

Follow one colored K/V block as it moves across the GPU ring in the overlap animation. Our drawing keeps the query blocks still and shows which key group each device can process in every round.

## Image Generation

### [Diffusion models](https://decodellms.com/papers/diffusion#visual-1-2)

[Lilian Weng · What are Diffusion Models?](https://lilianweng.github.io/posts/2021-07-11-diffusion-models/#forward-diffusion-process)

Trace the two directions in the chain, then look at the shortcut to any noise level. Our experiment tracks the remaining signal through four steps and compares its distribution with one direct jump.

### [Generative adversarial networks](https://decodellms.com/papers/gan#worked-example)

[Google for Developers · Overview of GAN Structure](https://developers.google.com/machine-learning/gan/gan_structure)

Follow both streams into the discriminator in the training diagram. Our handwritten-card example traces what changes when you train the discriminator or the generator.

### [Variational autoencoders](https://decodellms.com/papers/vae#worked-example)

[From Autoencoder to Beta-VAE · Lil’Log](https://lilianweng.github.io/posts/2018-08-12-vae/)

Compare the encoder and decoder arrows in the VAE graphical model. Our digit sketch keeps the same drawing visible while you change its toy description, then lets you move through an original latent map.

### [Latent diffusion](https://decodellms.com/papers/latent#worked-example)

[The Illustrated Stable Diffusion · Jay Alammar](https://jalammar.github.io/illustrated-stable-diffusion/)

Compare the latent denoising loop with the one-time image decoder. Our mountain walkthrough separates the compact working grid from the reconstructed picture and shows how per-step costs accumulate.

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

### [Statistical learning](https://decodellms.com/papers/esl#visual-6-4)

[scikit-learn · Nearest Neighbors regression](https://scikit-learn.org/stable/auto_examples/neighbors/plot_regression.html)

This method demonstration compares equal and distance-based weights on the same observations. Try those rules on the bike shop’s two nearest days, then decide whether the forecast alone settles how many bikes to prepare.

## Retrieval & RAG

### [Retrieval-augmented generation](https://decodellms.com/papers/rag#worked-example)

[Retrieval Augmented Generation with Hugging Face Transformers and Ray](https://huggingface.co/blog/ray-rag)

Trace the document lookup between the question and the generator. Our Titan example opens the training step to show how a known answer gives different amounts of credit to retrieved passages.

### [MTEB](https://decodellms.com/papers/mteb#visual-5-1)

[Hugging Face · Massive Text Embedding Benchmark](https://huggingface.co/blog/mteb)

Use the task taxonomy and speed benchmark diagrams together. Our examples show why comparing a model’s score within the intended task tells you something a single leaderboard average can hide.

### [ColBERT](https://decodellms.com/papers/colbert#visual-5-1)

[Weaviate · Overview of Late Interaction Retrieval Models](https://weaviate.io/blog/late-interaction-overview)

Compare the full-interaction and late-interaction diagrams, then look at the single-vector versus multi-vector storage chart. Our example shows why ColBERT does an approximate token search before computing complete document scores.

### [GraphRAG](https://decodellms.com/papers/graphrag#visual-5-1)

[Microsoft Research · GraphRAG for Narrative Data](https://www.microsoft.com/en-us/research/blog/graphrag-unlocking-llm-discovery-on-narrative-private-data/)

Look at the color-coded clusters in the graph illustration and compare the provenance table underneath the retrieval example. Our bridge timeline shows where a duplicate name can change whether evidence comes together.

### [Ragas](https://decodellms.com/papers/ragas#visual-5-1)

[LangChain · Evaluating RAG Pipelines with Ragas and LangSmith](https://blog.langchain.com/evaluating-rag-pipelines-with-ragas-langsmith/)

Look at the evaluation-run screenshots and track which input, answer and retrieved context are inspected. Our figures show how the original Ragas metrics can give different diagnoses for the same row.

### [Self-RAG](https://decodellms.com/papers/self-rag#visual-5-1)

[Self-RAG Project · Illustrated Overview and Examples](https://selfrag.github.io/)

Follow the document branches in the overview, then compare the annotated training examples. Our ferry example marks which tokens are read as context and which tokens the generator must learn to predict.

### [Extrinsic Hallucinations](https://decodellms.com/papers/extrinsic-hallucinations#visual-5-1)

[SelfCheckGPT · Illustrated Consistency Prompt (method tutorial)](https://github.com/potsawee/selfcheckgpt)

In the worked prompt, compare a candidate sentence with another sample used as context. Our exercises distinguish finding contradictions among samples from collecting external support for factual coverage.

## Computer Vision

### [YOLO](https://decodellms.com/papers/yolo#worked-example)

[Anchor Boxes · Dive into Deep Learning](https://d2l.ai/chapter_computer-vision/anchor.html)

Use the intersection-over-union drawing and the before-and-after suppression example to see why two boxes can represent one object. Our YOLO bicycle exercise lets you move the second box and watch it cross the suppression cutoff.

### [ResNet](https://decodellms.com/papers/resnet#visual-3-2)

[Dive into Deep Learning · Residual Networks](https://d2l.ai/chapter_convolutional-modern/resnet.html)

Figure 7.4.3 shows both an identity shortcut and a projection for a shape change. Our shortcut diagrams let you calculate the addition in one location and see which locations survive a stride.

### [NeRF](https://decodellms.com/papers/nerf#worked-example)

[NeRF: Neural Radiance Fields · Authors’ Illustrated Project](https://www.matthewtancik.com/nerf)

Follow the camera rays into the scene and compare the observed and rendered pixels. Our mug example lets you switch between two views and inspect each one’s training error.

### [Vision Transformer](https://decodellms.com/papers/vit#worked-example)

[Transformers for Image Recognition at Scale · Google Research](https://research.google/blog/transformers-for-image-recognition-at-scale/)

Follow the patches into the Transformer and inspect the learned position grid. Our wing exercise lets you alter one pixel, calculate its projected token and see what changes when the identical patch moves.

### [AlexNet](https://decodellms.com/papers/alexnet#worked-example)

[Dive into Deep Learning · AlexNet and Learned Image Representations](https://d2l.ai/chapter_convolutional-modern/alexnet.html)

Compare the first-layer filters with the succession of layers in Figures 7.1.1 and 7.1.2. Our leopard example follows one local clue through a filter, pooling and the ranked predictions.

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

## AI Foundations

### [Information theory](https://decodellms.com/papers/shannon#visual-1-3)

[Christopher Olah · Visual Information Theory](https://colah.github.io/posts/2015-09-Visual-Information/)

In the variable-length coding diagrams, rectangle area represents average message length. Our weather exercise counts the transmitted bits for eight reports so you can check that average directly.

### [Backpropagation](https://decodellms.com/papers/backprop#worked-example)

[3Blue1Brown · Backpropagation Calculus](https://www.3blue1brown.com/lessons/backpropagation-calculus/)

Follow the arrows in the dependency tree and the matching factors in the chain-rule breakdown. Our mirror-light example lets you apply the factors one at a time and see the number that reaches the weight.

### [The Dartmouth proposal](https://decodellms.com/papers/dartmouth#visual-5-1)

[Artificial Intelligence: Foundations of Computational Agents · Informed Search](https://artint.info/3e/html/ArtInt3e.Ch3.S6.html)

Figure 3.12 shows how a promising-looking route can lead a greedy search into a cycle. Our shelf-search exercise tests the related trade-off between checking fewer candidates and keeping a fallback.

### [The lottery ticket hypothesis](https://decodellms.com/papers/lottery#worked-example)

[Lil’Log · Large Transformer Model Inference Optimization](https://lilianweng.github.io/posts/2023-01-10-inference-optimization/#nm-sparsity-via-pruning)

The structured-sparsity diagram makes the locations of removed weights visible. Our weight-grid exercise uses unstructured pruning and holds those locations fixed while you switch between starting values.

### [The perceptron](https://decodellms.com/papers/perceptron#worked-example)

[Cornell CS 4780 · Perceptron Algorithm](https://www.cs.cornell.edu/courses/cs4780/2022sp/notes/LectureNotes06.html)

Follow the update illustration to see how a labeled mistake changes a linear decision boundary. Our guide goes back to Rosenblatt’s circuit and shows which active associations contribute to a response.

## Language Models

### [BERT](https://decodellms.com/papers/bert#worked-example)

[The Illustrated BERT, ELMo, and co. · Masked Language Model](https://jalammar.github.io/illustrated-bert/#masked-language-model)

Follow the missing word from its input slot to the prediction. Our exercise lets you swap the mask for a random or unchanged token while keeping the answer key fixed.

### [GPT-3](https://decodellms.com/papers/gpt3#worked-example)

[Jay Alammar · How GPT3 Works](https://jalammar.github.io/how-gpt3-works-visualizations-animations/)

Watch a single sentence supply several training examples. Move the boundary in Noor’s sentence here to see exactly what the model knows and how much the next prediction costs.

### [GPT-2](https://decodellms.com/papers/gpt2#worked-example)

[The Illustrated GPT-2](https://jalammar.github.io/illustrated-gpt2/#the-illustrated-masked-self-attention)

Read one row of the triangular attention mask and count the positions it can use. Our library announcement shows how the same restriction supplies training targets before the model ever sees a summary cue.

### [GPT-1](https://decodellms.com/papers/gpt1#visual-5-1)

[The Illustrated GPT-2 · Jay Alammar (method-level)](https://jalammar.github.io/illustrated-gpt2/)

In Masked Self-Attention, follow why a token position cannot see later words. Then compare GPT-1’s use of the final delimiter to summarize a complete formatted input.

### [T5](https://decodellms.com/papers/t5#visual-5-1)

[Exploring Transfer Learning with T5 · Google Research](https://research.google/blog/exploring-transfer-learning-with-t5-the-text-to-text-transfer-transformer/)

Look at the animated text-to-text examples and the masked-segment flowchart. Follow our cross-attention drawing to see how one output position can read the entire input and only its available target prefix.

### [RoBERTa](https://decodellms.com/papers/roberta#visual-5-1)

[Fine-tuning a masked language model · Hugging Face LLM Course (method-level)](https://huggingface.co/learn/llm-course/chapter7/3)

Compare the before-and-after token-prediction lists and the ULMFiT pretrain/transfer diagram. Our worked example opens up the collator and shows how a selected target can be masked, replaced or left visible.

### [GPT-4](https://decodellms.com/papers/gpt4#visual-5-1)

[Comparison of Calibration of Classifiers · scikit-learn (method-level)](https://scikit-learn.org/stable/auto_examples/calibration/plot_compare_calibration.html)

Find the diagonal in the calibration plot and match the confidence bins to their histograms. Our scoring ledger shows how predictions with equal accuracy can carry very different probability errors.

### [LLaMA](https://decodellms.com/papers/llama#visual-5-1)

[Inside RoPE: Rotary Magic into Position Embeddings · LearnOpenCV (method-level)](https://learnopencv.com/rope-position-embeddings/)

Start with the paired-dimension drawing and inspect the angular spacing in its fast-clock and slow-clock plots. Our two-arrow figure holds the query fixed and shows exactly how relative rotation changes one component of an attention comparison.

### [Llama 2](https://decodellms.com/papers/llama2#visual-5-1)

[Llama 2 is here · Hugging Face](https://huggingface.co/blog/llama2)

Follow the alignment pipeline diagram from a base model through demonstrations and iterative feedback. Our Ghost Attention diagram enlarges one training example to show which turns become context and which reply contributes the loss.

### [Llama 3](https://decodellms.com/papers/llama3#visual-5-1)

[The Ultra-Scale Playbook · Hugging Face Nanotron (method-level)](https://nanotron-ultrascale-playbook.static.hf.space/index.html)

Compare the pipeline timelines and the zig-zag context allocation diagram. Our worked timeline isolates pipeline idle slots, while the context tiles show why Llama 3 pairs early and late source chunks.

### [Mistral 7B](https://decodellms.com/papers/mistral7b#visual-5-1)

[Mistral 7B · Mistral AI](https://mistral.ai/news/announcing-mistral-7b/)

In Flash and Furious: Attention drift, follow the local slots of each layer. Our procession diagram tracks the farthest token that can influence a specific position after one, two and three layers.

### [Qwen3](https://decodellms.com/papers/qwen3#visual-5-1)

[Qwen3 · Think Deeper, Act Faster](https://qwenlm.github.io/blog/qwen3/)

Inspect the author team’s thinking-budget plot and mode example. Our controls separate turn-by-turn mode selection from the numerical benefit of later training stages.

### [Gemma 2](https://decodellms.com/papers/gemma2#visual-5-1)

[Sliding Window Attention · illustrated method guide](https://www.abhik.xyz/concepts/attention/sliding-window-attention)

Switch between causal and symmetric windows and inspect the direct keys. Our Gemma 2 walkthrough keeps the causal setting and follows one distant clue through an intervening layer.

### [ModernBERT](https://decodellms.com/papers/modernbert#visual-5-1)

[Finally, a Replacement for BERT · ModernBERT](https://huggingface.co/blog/modernbert)

Inspect the alternating-attention and sequence-packing diagrams to see how tokens receive contextual representations. Our MaxSim exercise starts with those representations and shows how their individual matches rank whole documents.

## Word Embeddings

### [Word2Vec](https://decodellms.com/papers/word2vec#visual-2-1)

[The Illustrated Word2vec](https://jalammar.github.io/illustrated-word2vec/#skipgram)

Follow the sliding window to see one center word create several separate prediction examples. Our diagrams follow one of those targets into a tree decision and show how its error moves the model’s score.

### [GloVe](https://decodellms.com/papers/glove#worked-example)

[Pretrained Word Embeddings · GloVe co-occurrence](https://www.analyticsvidhya.com/blog/2020/03/pretrained-word-embeddings-nlp/)

Look for the little cricket and football co-occurrence table. Our ice and steam exercise lets you change one observation and trace it through the row total, probability ratio and fitting target.

### [ELMo](https://decodellms.com/papers/elmo#worked-example)

[The Illustrated BERT, ELMo, and co. · ELMo: Context Matters](https://jalammar.github.io/illustrated-bert/#elmo-context-matters)

Follow the two arrows through the same word from opposite directions. Our exercise joins those states at “play,” then shows how their contribution changes when a downstream task reweights the layers.

## Fine-Tuning

### [LoRA](https://decodellms.com/papers/lora#worked-example)

[LoRA Recap in Improving LoRA: Implementing DoRA from Scratch](https://magazine.sebastianraschka.com/p/lora-and-dora-from-scratch)

In the LoRA recap, trace the small matrix factors beside the frozen weights. Our drawing uses the paper’s column-vector convention and lets you change which correction directions the factors can represent.

### [QLoRA](https://decodellms.com/papers/qlora#visual-5-1)

[Hugging Face · 4-bit Quantization and QLoRA](https://huggingface.co/blog/4bit-transformers-bitsandbytes)

Compare the animated LoRA correction with the article’s description of 4-bit storage and 16-bit computation. Our block exercise isolates how compressing the frozen path changes its inputs before that correction is added.

### [DoRA](https://decodellms.com/papers/dora#visual-5-1)

[DoRA Project Page · Method Overview](https://nbasyl.github.io/DoRA-project-page/)

Follow one weight column through the magnitude and direction branches in the overview. Our worked figures recombine a rotated column and compare the gradient with and without differentiation through normalization.

### [Prefix-Tuning](https://decodellms.com/papers/prefix-tuning#visual-5-1)

[Hugging Face PEFT · Soft Prompts](https://huggingface.co/docs/peft/main/en/conceptual_guides/prompting)

Compare the prefix-tuning and prompt-tuning diagrams. Look for the difference between feeding a vector into the embedding layer and supplying trainable context directly across layers.

### [A Guide to PEFT](https://decodellms.com/papers/peft-guide#visual-5-1)

[Hugging Face · Beyond LoRA](https://huggingface.co/blog/peft-beyond-lora)

Inspect the visual comparison of six PEFT techniques across quality and resource measures. Our examples open a layer to show why small task checkpoints, low memory and fast inference can favor different methods.

### [LLaMA-Factory](https://decodellms.com/papers/llamafactory#visual-5-1)

[LLaMA-Factory Documentation · WebUI](https://llamafactory.readthedocs.io/en/latest/getting_started/webui.html)

Find the model, data and training controls in the WebUI screenshot. Our token exercise follows what those selections do to one training record before a recipe reaches the optimizer.

## Multimodal Models

### [CLIP](https://decodellms.com/papers/clip#worked-example)

[CLIP: Connecting Text and Images · OpenAI](https://openai.com/index/clip/)

In the training and zero-shot diagram, follow how photos and captions enter the same comparison space. Our sailboat slider rotates one toy image vector while keeping both caption options fixed.

### [Flamingo](https://decodellms.com/papers/flamingo#visual-6-2)

[Tackling Multiple Tasks With a Single Visual Language Model · Google DeepMind](https://deepmind.google/discover/blog/tackling-multiple-tasks-with-a-single-visual-language-model/)

Compare the different example input and output formats next to Figure 2. Our leaf example uses the same prompt format and opens the calculation for ranking whole candidate answers.

### [LLaVA](https://decodellms.com/papers/llava#visual-5-1)

[LLaVA project · visual instruction data and architecture](https://llava-vl.github.io/)

Compare the architecture illustration with the conversation, detailed description, and reasoning example panels. A single connector handles the image features while the written request tells the decoder which kind of response to produce.

### [Gemini 1.0](https://decodellms.com/papers/gemini#visual-5-1)

[Introducing Gemini: Google’s most capable AI model yet](https://blog.google/innovation-and-ai/technology/ai/google-gemini-ai/)

Compare the multimodal benchmark image with the article’s illustrated examples of mixed inputs. Then check how the report changes the MMMU result when it changes from one answer to aggregation.

### [ColPali](https://decodellms.com/papers/colpali#visual-5-1)

[ColPali: Efficient Document Retrieval with Vision Language Models](https://huggingface.co/blog/manu/colpali)

Compare the indexing pipeline with the visual patch matching examples. The page heatmaps show where a term can match, and the worked loss here explains how the match scores change during training.

### [Pixtral 12B](https://decodellms.com/papers/pixtral#visual-5-1)

[Pixtral 12B · Architecture and multiple-image examples](https://mistral.ai/news/pixtral-12b/)

Compare the vision encoder and full model drawings. The sequence can isolate pictures while it encodes them, then the language decoder can compare details across pictures.

### [Molmo](https://decodellms.com/papers/molmo#visual-5-1)

[Molmo · Ai2 demonstrations and evaluation charts](https://allenai.org/blog/molmo)

Watch the pointing example, then compare the benchmark bars with the human-preference chart. A visually checkable point gives a different type of evidence from a benchmark score or a preference vote.

## Ethics & Fairness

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

## Meta-Learning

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

## Alignment & Safety

### [Direct preference optimization](https://decodellms.com/papers/dpo#worked-example)

[Preference Tuning LLMs with Direct Preference Optimization Methods](https://huggingface.co/blog/pref-tuning#alignment-without-reinforcement-learning)

Look at the dataset illustration with two answers to one prompt. Our example opens those two answers into token probabilities and shows why each answer is compared against its own frozen reference score.

### [InstructGPT](https://decodellms.com/papers/instructgpt#visual-5-1)

[Illustrating Reinforcement Learning from Human Feedback · Hugging Face and collaborators](https://huggingface.co/blog/rlhf)

Follow the reward-model diagram from pairwise feedback to a score, then look at the PPO diagram’s separate reference model. Our worked comparison shows exactly what the reference penalty can subtract from one token’s reward.

### [Deliberative Alignment](https://decodellms.com/papers/deliberative-alignment#visual-5-1)

[Deliberative alignment: reasoning enables safer language models · OpenAI](https://openai.com/index/deliberative-alignment/)

Find the diagram that distinguishes policy-conditioned training from prompting with a policy at inference. Our three-stage view tracks when the relevant excerpt is visible to the teacher, to the learner, and to the policy grader.

### [Helpful and Harmless RLHF](https://decodellms.com/papers/hh-rlhf#visual-5-1)

[Illustrating Reinforcement Learning from Human Feedback · general workflow](https://huggingface.co/blog/rlhf)

Trace the reward-model and policy arrows as distinct parts of the diagram. Our worked example compares reward before and after the reference penalty and shows why a better raw score can still lose.

### [Constitutional AI](https://decodellms.com/papers/constitutional-ai#visual-5-1)

[Constitutional AI with Open LLMs · illustrated workflow](https://huggingface.co/blog/constitutional_ai)

Trace the fork from critique and revision into different kinds of training data. The tutorial uses DPO for its own implementation, while our figures follow the original paper’s learned preference model and reinforcement stage.

### [GRPO](https://decodellms.com/papers/grpo#visual-5-1)

[Hugging Face TRL · GRPO Trainer, method guide](https://huggingface.co/docs/trl/grpo_trainer)

Follow the sampling group, advantages and reference policy in the GRPO diagram. Our calculation keeps the token fixed and shows how the reference term changes as its probability moves.

### [SPIN](https://decodellms.com/papers/spin#visual-5-1)

[Self-Play Fine-Tuning · author project diagrams](https://uclaml.github.io/SPIN/)

Follow the algorithm figure to see how the previous checkpoint supplies rivals. Our update opens the distribution-level step and shows how the target-to-old ratio tilts an already-trained writer.

### [DAPO](https://decodellms.com/papers/dapo#visual-5-1)

[DAPO · author project overview](https://dapo-sia.github.io/)

Inspect the cumulative AIME results and read how the mixed-group filter was introduced. Our experiment opens a single input buffer so you can count discarded groups and kept responses separately.

### [Let’s Verify Step by Step](https://decodellms.com/papers/verify-step-by-step#visual-5-1)

[Improving Mathematical Reasoning with Process Supervision · OpenAI](https://openai.com/index/improving-mathematical-reasoning-with-process-supervision/)

Compare the process and outcome curves as the candidate pool grows. Our small worksheet opens that selection step and shows why the chosen reduction can favor a different solution.

## Prompting

### [Chain-of-thought prompting](https://decodellms.com/papers/cot#worked-example)

[Prompt Engineering Guide · Chain-of-Thought Prompting](https://www.promptingguide.ai/techniques/cot)

Compare the example prompts with and without worked steps before the answer. Our exercise follows a generated result into the next step and checks whether an apparently correct answer came from valid arithmetic.

### [Zero-Shot CoT](https://decodellms.com/papers/zero-shot-cot#visual-5-1)

[Prompt Engineering Guide · Zero-Shot CoT illustration](https://www.promptingguide.ai/techniques/cot)

Compare the two responses in the zero-shot illustration and spot the first arithmetic difference. Our diagrams follow the answer suffix into the parser and then test cases where better formatting cannot repair faulty reasoning.

### [Tree of Thoughts](https://decodellms.com/papers/tree-of-thoughts#visual-5-1)

[Prompt Engineering Guide · Tree of Thoughts](https://www.promptingguide.ai/techniques/tot)

Look at the value prompt under Game of 24, where a partial arithmetic state gets a qualitative rating. Our exercise shows how repeating that prompt can switch which branch is expanded.

### [Self-Consistency](https://decodellms.com/papers/self-consistency#visual-5-1)

[Learn Prompting · Self-Consistency Prompting](https://learnprompting.org/docs/intermediate/self_consistency)

Follow the separate reasoning arrows into the repeated answer in the opening example. Our scoring exercise shows how changing from a count to raw path likelihood can select a different ending from those same attempts.

### [The Prompt Report](https://decodellms.com/papers/prompt-report#visual-5-1)

[Learn Prompting · Understanding Prompt Structure](https://learnprompting.org/docs/basics/prompt_structure)

Use the formal prompt diagram to identify instructions, examples and query input. Then hold our library ticket fixed while the reply parser changes how those same outputs score.

## Data & Scaling

### [Chinchilla](https://decodellms.com/papers/chinchilla#worked-example)

[Google DeepMind · An empirical analysis of compute-optimal large language model training](https://deepmind.google/blog/an-empirical-analysis-of-compute-optimal-large-language-model-training/)

Locate Gopher and Chinchilla on the authors’ plot of parameters and training tokens. Our fixed-area exercise lets you change those two quantities together and check where the simplified cost estimate differs from the reported runs.

### [Language model scaling laws](https://decodellms.com/papers/scaling#visual-8-4)

[Stanford CS336 · Scaling Laws Basics, lecture 9](https://raw.githubusercontent.com/stanford-cs336/spring2025-lectures/fb79eb018fa047bf99c4c785dcbbd62fff361e54/nonexecutable/2025%20Lecture%209%20-%20Scaling%20laws%20basics.pdf#page=42)

On slide 42, compare training a small model longer with stopping a larger model sooner. Our calculation separates the effect of model size from the work left unfinished at a fixed budget.

### [Emergent Abilities](https://decodellms.com/papers/emergent-abilities#visual-5-1)

[Characterizing Emergent Phenomena in Large Language Models · Google Research](https://research.google/blog/characterizing-emergent-phenomena-in-large-language-models/)

Find the small worked examples in the prompt graphic and then inspect the accuracy graphs for arithmetic, MMLU, and word context. Our examples separate target probability and task score while using the same outputs.

### [Emergence Mirage](https://decodellms.com/papers/emergence-mirage#visual-5-1)

[The Unpredictable Abilities Emerging From Large AI Models · Quanta Magazine](https://www.quantamagazine.org/the-unpredictable-abilities-emerging-from-large-ai-models-20230316/)

Read the illustrated discussion of arithmetic, few-shot examples and the sudden appearance of new scores in The Emergence of Emergence. Then apply the paper’s two scoring rules to the same answer probabilities below and compare where their curves start changing.

### [Data-Constrained Scaling](https://decodellms.com/papers/data-constrained-scaling#visual-5-1)

[Will we run out of data? · Epoch AI (method-level)](https://epoch.ai/publications/will-we-run-out-of-data-limits-of-llm-scaling-based-on-human-generated-data)

Inspect Figure 4, where the toy data bottleneck flattens gains from extra training compute. Then compare our worked equal-compute allocations to see what changes once distinct documents are capped.

### [FineWeb](https://decodellms.com/papers/fineweb#visual-5-1)

[FineWeb · Interactive data curation report](https://huggingfacefw-blogpost-fineweb-v1.static.hf.space/index.html)

Look at the MinHash parameter figure and the different curves for global and local deduplication. The example below turns one amount of similarity into its match probability.

## AI Agents

### [ReAct](https://decodellms.com/papers/react#worked-example)

[ReAct: Synergizing Reasoning and Acting in Language Models](https://react-lm.github.io/)

Follow the Wikipedia and household traces and distinguish each action from the reply it receives. Our drawings let you inspect when a failed search should switch to a fallback and how new evidence can redirect the next action.

### [Toolformer](https://decodellms.com/papers/toolformer#visual-5-1)

[Lil’Log · Prompt Engineering, External APIs](https://lilianweng.github.io/posts/2023-03-15-prompt-engineering/#external-apis)

Follow the illustrated Toolformer pipeline from sampled calls into executed results and the scored suffix. Our trace makes the additional distinction between the tokens the model writes and the result the tool inserts.

### [Voyager](https://decodellms.com/papers/voyager#visual-5-1)

[Voyager project walkthrough](https://voyager.minedojo.org/)

Compare the automatic curriculum and iterative prompting diagrams. Follow the inventory into task choice and then watch execution feedback return to the program writer.

### [MemGPT](https://decodellms.com/papers/memgpt#visual-5-1)

[Agent Memory: How to Build Agents That Learn and Remember](https://www.letta.com/blog/agent-memory/)

Use the memory hierarchy illustration to locate current context, recall, and archival data. The tool trace here isolates when an archived result becomes visible to the model.

### [SWE-agent](https://decodellms.com/papers/swe-agent#visual-5-1)

[Workflows and agents — LangGraph](https://docs.langchain.com/oss/python/langgraph/workflows-agents#agents)

In the illustrated Agent loop, follow a tool result back to the model. SWE-agent changes what that result contains, including a focused view of a file and enough information to retry a rejected edit.

### [Effective Agents](https://decodellms.com/papers/effective-agents#visual-5-1)

[Workflows and agents — LangGraph](https://docs.langchain.com/oss/python/langgraph/workflows-agents)

Compare the parallelization, routing, and orchestrator diagrams. All can contain several model calls, and the arrows show whether routing, predefined branches, or an LLM decides what tasks to run.

### [Generative Agents](https://decodellms.com/papers/generative-agents#visual-5-1)

[Generative Agents · Smallville simulation and replays](https://github.com/joonspk-research/generative_agents)

Look at the Smallville map and its character replays. Compare locations visible to the viewer with the smaller hierarchy of surroundings available to one simulated resident.

## Code Generation

### [Codex](https://decodellms.com/papers/codex#visual-5-1)

[StarCoder: A State-of-the-Art LLM for Code · BigCode](https://huggingface.co/blog/starcoder#evaluation)

In the evaluation tables, compare how the same leaderboard displays HumanEval and MBPP for each code model. Our selector diagram shows why performance on such function tests depends on how the candidate handed to the test is chosen.

### [SWE-bench](https://decodellms.com/papers/swe-bench#visual-5-1)

[SWE-bench project overview and benchmark diagram](https://github.com/SWE-bench/SWE-bench)

Follow the teaser from issue and repository to patch and tests. Compare its full benchmark task with the narrower oracle setup that reveals where to look.

### [StarCoder](https://decodellms.com/papers/starcoder#visual-5-1)

[StarCoder: A State-of-the-Art LLM for Code](https://huggingface.co/blog/starcoder)

Compare the illustrated chat examples with the code completion discussion. The same pretrained model can use different prompt layouts, including the marked infilling example in this guide.

### [DeepSeek-Coder](https://decodellms.com/papers/deepseek-coder#visual-5-1)

[DeepSeek Coder · data creation and pretraining walkthrough](https://github.com/deepseek-ai/DeepSeek-Coder)

Follow the data creation pipeline into the pretraining diagram. The walkthrough here isolates how the chosen deduplication unit can preserve the files a training example depends on.

### [AlphaCode](https://decodellms.com/papers/alphacode#visual-5-1)

[Competitive programming with AlphaCode](https://deepmind.google/blog/competitive-programming-with-alphacode/)

Trace the architecture diagram from large-scale sampling through filtering and clustering. Compare that search with the separate work of building trustworthy contest tests.

### [Qwen2.5-Coder](https://decodellms.com/papers/qwen25-coder#visual-5-1)

[Qwen2.5-Coder Series: Powerful, Diverse, Practical](https://qwenlm.github.io/blog/qwen2.5-coder-family/)

Compare the code completion chart with the separate code-generation and repair results. Its discussion of execution and exact match explains why completion and repair scores answer different questions.

### [AlphaCodium](https://decodellms.com/papers/alphacodium#visual-5-1)

[AlphaCodium flow diagrams and example problem](https://github.com/Codium-ai/AlphaCodium)

Trace the proposed-flow diagram from reflection to public tests to generated tests. Compare it with the iteration picture and watch for the moment earlier passes become conditions on a later repair.

## Reasoning

### [DeepSeek-R1](https://decodellms.com/papers/deepseekr1#visual-5-1)

[Open-R1 · DeepSeek-R1 training pipeline](https://huggingface.co/blog/open-r1)

Trace the separate training branches for R1-Zero and final R1. Our vote exercise picks up after training and shows what happens when one trained checkpoint tries the same question several times.

### [Scaling Test-Time Compute](https://decodellms.com/papers/test-time-compute#visual-5-1)

[Hugging Face H4 · Scaling Test-Time Compute for Open Models](https://huggingfaceh4-blogpost-scaling-test-time-compute.hf.space/)

Compare the search-strategy diagrams that spend the same generation budget on different paths. Our probability exercise shows one condition that favors independent starts and one that favors revision.

### [STaR](https://decodellms.com/papers/star#visual-5-1)

[Learn Prompting · Chain-of-Thought Prompting (method overview)](https://learnprompting.org/docs/intermediate/chain_of_thought)

Look at the side-by-side examples where one answer includes intermediate reasoning and the other omits it. STaR uses the worked output as training material after checking its final answer.

### [Reasoning Survey](https://decodellms.com/papers/reinforced-reasoning-survey#visual-5-1)

[Learning to Reason with LLMs · Evals](https://openai.com/index/learning-to-reason-with-llms/)

Look at the solid pass@1 bars and shaded 64-sample consensus. Both use the same evaluation questions, while the second spends more samples and adds a rule for selecting an answer.

### [Reasoning Blueprint](https://decodellms.com/papers/reasoning-blueprint#visual-5-1)

[Prompt Engineering Guide · Tree of Thoughts](https://www.promptingguide.ai/techniques/tot)

Find the 24-game diagram and follow one candidate from generation to evaluation. The exercise here keeps the mathematical task small and makes changes to the active tree explicit.

### [s1](https://decodellms.com/papers/s1#visual-5-1)

[s1 · Test-time scaling plots](https://github.com/simplescaling/s1#s1-simple-test-time-scaling)

Trace the horizontal thinking-token budget on the repository’s scaling figure. Our scorecard separates following a budget from improving under a larger one.

### [Kimi k1.5](https://decodellms.com/papers/kimi-k15#visual-5-1)

[Kimi k1.5 · Training system overview](https://github.com/MoonshotAI/Kimi-k1.5#key-ingredients-of-kimi-k15)

Compare the system’s reinforcement-learning diagram with the response segments below. Notice why a long response can span more than one training iteration.

### [LIMO](https://decodellms.com/papers/limo#visual-5-1)

[LIMO · Overview and original v1 resources](https://github.com/GAIR-NLP/LIMO#overview)

Compare the 100,000- and 800-example runs in the project overview’s AIME24 chart. The exercise below opens one of the curation decisions behind the smaller training set.

### [Long Chain of Thought](https://decodellms.com/papers/long-cot#visual-5-1)

[Understanding Reasoning LLMs · Sebastian Raschka](https://magazine.sebastianraschka.com/p/understanding-reasoning-llms)

Compare the diagram of a short direct answer and an answer with intermediate steps. This guide adds a way to distinguish repeated text from a new line of useful work.

## Long Context

### [ALiBi](https://decodellms.com/papers/alibi#visual-5-1)

[ALiBi visual walkthrough and implementation notes](https://github.com/ofirpress/attention_with_linear_biases)

Read the illustrated bias matrix row by row. Compare its fixed linear penalty with the evaluation windows below, which change which earlier tokens are even available to receive a score.

### [YaRN](https://decodellms.com/papers/yarn#visual-5-1)

[Adil Alper Dalkıran · RoPE in Llama Nuts and Bolts](https://adalkiran.github.io/llama-nuts-and-bolts/10-ROPE-ROTARY-POSITIONAL-EMBEDDINGS/)

Scroll to the polar charts for positions 300 and 301. Follow the same coordinate pair across both. Which pairs turn a long way in one step? Compare that with the two clocks here.

### [LongBench v2](https://decodellms.com/papers/longbench-v2#visual-5-1)

[Chroma · Context Rot](https://research.trychroma.com/context-rot)

Find the plots under “Impact of Distractors”. Compare adding unrelated text with adding a plausible alternative answer. Which change does the second travel memo model? Those plots use a separate experiment.

### [Self-Route](https://decodellms.com/papers/self-route#visual-6-1)

[Anthropic · Introducing Contextual Retrieval](https://www.anthropic.com/engineering/contextual-retrieval)

Find the ACME filing and the diagram showing how context is added before indexing. Which part of the search below might that change? Self-Route makes its decision later, after the passages have been selected.

### [Michelangelo](https://decodellms.com/papers/michelangelo#visual-5-1)

[Context Rot · Needle-in-a-haystack setup](https://www.trychroma.com/research/context-rot)

Compare Chroma’s diagram of one inserted needle with the list exercise below. The first asks where an answer is written. The second asks what state follows from several distant edits.

## Efficient Inference

### [GPTQ](https://decodellms.com/papers/gptq#visual-5-1)

[Hugging Face · Quantization schemes in Transformers](https://huggingface.co/blog/overview-quantization-transformers#diving-into-speed-benchmarks)

Compare the A100 and T4 benchmark figures. The curves change with hardware and batch size. Here we open the weight update so you can follow the source of reconstruction accuracy before looking at timing.

### [AWQ](https://decodellms.com/papers/awq#visual-5-1)

[MIT Han Lab · AWQ method overview](https://github.com/mit-han-lab/llm-awq#awq-activation-aware-weight-quantization-for-llm-compression-and-acceleration)

Follow the activation-aware overview from measured activations to channel scaling. Here the same scaling can also change a neighboring channel’s ruler.

### [vLLM](https://decodellms.com/papers/vllm#visual-5-1)

[vLLM · How PagedAttention shares memory](https://vllm.ai/blog/2023-06-20-vllm)

In the animated parallel-sampling example, follow the shared block references. Our exercise pauses at the instant one reply needs to write into the shared tail.

### [Speculative Decoding](https://decodellms.com/papers/speculative-decoding#visual-5-1)

[Hugging Face · Assisted Generation](https://huggingface.co/blog/assisted-generation)

Look at the sampling-temperature speed plot and the explanation of how one target pass scores several positions. Our timing exercise lets you ask where drafting more tokens stops paying off.

### [Medusa](https://decodellms.com/papers/medusa#visual-5-1)

[Medusa project · Tree attention and typical acceptance](https://sites.google.com/view/medusa-llm)

Compare the project’s tree-attention diagram with its typical acceptance explanation. Our threshold exercise opens the decision made at one checked position on that tree.

## Model Evaluation

### [MMLU](https://decodellms.com/papers/mmlu#visual-5-1)

[Hugging Face · MMLU evaluation implementations](https://huggingface.co/blog/open-llm-leaderboard-mmlu)

Compare the illustrated prompts and scoring paths for the same MMLU item. The exercise below shows why the selected letter can differ from the most likely unrestricted next token.

### [GPQA](https://decodellms.com/papers/gpqa#visual-5-1)

[Learning to Reason with LLMs · GPQA Diamond evaluation](https://openai.com/index/learning-to-reason-with-llms/#evals)

Compare the GPQA Diamond pass@1 bar with its 64-response consensus region. The guide’s validation panels distinguish changes in model inference budget from changes to the questions admitted to a subset.

### [IFEval](https://decodellms.com/papers/ifeval#visual-5-1)

[Scale Labs · Instruction-following evaluation](https://labs.scale.com/leaderboard/instruction_following)

Compare the chart of prompt categories in this benchmark with IFEval’s verifiable types. Ask which conditions could be reduced to a deterministic checker and which require a person to judge the answer.

### [On the Measure of Intelligence](https://decodellms.com/papers/arc#visual-5-1)

[ARC Prize · ARC-AGI-1 and ARC-AGI-2 technical guide](https://arcprize.org/guide/1)

Compare the example’s color grids with their numeric JSON. Look for where the solver decides which cells form objects and what dimensions to return. Here that choice can change the score.
