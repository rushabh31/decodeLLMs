export default [
  {
    heading:'Reuse a visual encoder and a text decoder',
    ref:'§3.1 · Figure 3 · Table 1',page:9,
    text:`The visual backbone is NFNet-F6, a convolutional encoder first trained alongside a BERT text encoder with a contrastive image–text objective. During that pre-training, corresponding image and caption representations should get high similarity compared with unrelated pairs. Flamingo uses the visual feature maps from the resulting image encoder. The downstream decoder is an independently pretrained causal language model. The 80B version uses the 70B Chinchilla model.

During Flamingo training, these backbones are frozen. The 3.2B, 9.3B and 80B variants share a 435M-parameter vision encoder and 194M-parameter resampler. The differences are mostly in the frozen text model and newly inserted vision-to-text layers. The inserted layers occur at every original text block in 3B, every fourth in 9B, and every seventh in 80B. The largest model has about 10B parameters in those layers. This spacing changes both model size and the number of places where text can receive fresh visual input.`
  },
  {
    heading:'Resample space and time with learned queries',
    ref:'§3.1.1 · Figure 4',page:11,
    text:`The CNN produces a grid for each sampled frame. Flamingo independently encodes frames sampled at 1 FPS, adds a learned time vector to the grid for each frame, and flattens the grids into one list. An image is a one-frame item. The paper uses temporal encodings but found no improvement from adding explicit spatial grid position encodings in this component.

Inside each Resampler layer, learned latent vectors supply the queries. Both flattened visual features and the current latent vectors supply keys and values. Attention updates the latents, and a feed-forward layer updates them again, using residual additions. Imagine five frames with 16 feature positions per frame. The visual input list contains 80 entries, while the output is still 64 latents. With nine identical-size frames there are 144 visual entries and still 64 outputs. The changed input length affects work inside the resampler. The language cross-attention receives a fixed number of visual tokens per image or clip.`
  },
  {
    heading:'Make the new route initially behave like zero',
    ref:'§3.1.2 · Figure 5 · Appendix C.4, Figure 14',page:12,
    text:`A Flamingo block first computes cross-attention using normalized language representations as queries and visual tokens as keys and values. A learned scalar α controls the residual addition through tanh(α). A dense feed-forward layer then contributes its own residual update through a second, independent gate. Both start at zero so the inserted block initially preserves the frozen backbone’s forward computation.

For a toy update vector [4, −2], tanh(α) = 0.5 adds [2, −1] to the old language vector. At α = 0, tanh(0) is zero while its slope is 1, allowing the learned gate to begin moving. Figure 14 traces absolute gate values during Flamingo-3B training and shows that gates move away from zero. Later layers often have larger absolute values, but the authors caution that layer activation scales can vary, so the graph does not prove that deeper layers contribute proportionally more visual information.

Freezing a strong text backbone performed better than the tested alternatives that trained it from scratch or unfroze it and co-trained on MassiveText. A short four-shot ablation also drops from 68.4 to 64.0 on the paper’s seven-task normalized overall score when zero-initialized tanh gating is removed.`
  },
  {
    heading:'Trace the visual mask through an interleaved prompt',
    ref:'§3 · Equation 1 · §3.1.3 · Figure 6',page:13,
    text:`The paper writes the probability of the answer as a product of next-token probabilities conditioned on earlier text and available earlier visual input. Its architectural choice is stricter at each cross-attention layer. Keep an index for the last image seen. Before the first image the index is 0. After leaf A it is 1, after leaf B it is 2, and at the new leaf it is 3. Direct cross-attention allows only the tokens belonging to that index.

Language self-attention can still read prior words. Those earlier word representations were themselves conditioned on earlier images, so visual context need not be discarded completely when the next image arrives. The paper trains with at most five images per interleaved M3W example and demonstrates benefits from more visual examples in some test prompts. In its implementation the authors compute cross-attention then mask unused outputs. More efficient routing could avoid that extra computation.`
  },
  {
    heading:'Mix web pages, captioned images and captioned clips',
    ref:'§3.2 · Figure 7 · Equation 2 · Appendix A',page:14,
    text:`M3W extracts text and relative image positions from about 43 million webpages, covering 185 million images. The model samples a 256-token span of text and includes up to five nearby image markers. The image–text datasets ALIGN and LTIP and the video–text dataset VTP supply separate visual items with captions. ALIGN is large and has short alt text on average. LTIP and VTP provide richer descriptions, and the videos average about 22 seconds. The authors compare text placement relative to nearby images as a data augmentation.

Equation 2 adds the expected negative log-likelihood for each dataset with its own weight. The training loop draws a batch for each source, weights its gradient, accumulates all the gradients and then takes one update. The paper reports that switching datasets in round-robin fashion, with separate updates, performs worse in the short comparison.`,
    table:[
      ['Training source','Scale reported','Loss weight'],
      ['M3W interleaved pages','43M pages, 185M images','1.0'],
      ['ALIGN image–text','1.8B image–text pairs','0.2'],
      ['LTIP image–text','312M image–text pairs','0.2'],
      ['VTP video–text','27M video–text pairs','0.03']
    ],
    after:'Appendix A documents the datasets and deduplication limits. ALIGN and LTIP use image similarity against downstream benchmarks. The same removal procedure was not used directly on M3W pages, and VTP was not deduplicated against benchmark videos. The design aims to avoid benchmark contamination without establishing a guarantee that no overlap exists.'
  },
  {
    heading:'Format examples, choose support, and score only the answer',
    ref:'§3.3 · Figures 1 and 8 · §4.1.3',page:16,
    text:`For the leaf task, put each visual item before its matching question and answer. After the last visual, supply a question with an empty answer slot. The paper uses “Output:” for many caption-style tasks and “Question:” and “Answer:” for questions. The predicted end-of-chunk token terminates open-ended output. Caption and answer benchmarks normally use beam search of width three, while the paper’s qualitative samples use greedy decoding.

For fixed choices, Flamingo scores the text of each candidate appended after the same prompt. Option likelihoods accumulate across tokens. In a toy pair, candidate probabilities of 0.8 and 0.5 on two successive tokens multiply to 0.4, so the log score is ln(0.4), about −0.92. The decision is over complete options. The benchmark’s zero-shot open-ended setting uses two output-format examples as text alone, with their support images removed. Close-ended tests can omit text examples too.

The authors also study retrieval-based selection, called RICES. They find examples with visually similar images using the frozen encoder and order the closest example just before the test query. Because sample order and prompt length can affect results, the shot count alone does not fully specify the inference recipe.`
  },
  {
    heading:'Interpret the benchmarks and architecture ablations',
    ref:'§4.1–4.4 · Figures 2 and 9 · Tables 3, 6 and 7',page:22,
    text:`The authors select seven development benchmarks for architecture choices, then evaluate results over 16 multimodal tasks. For development benchmarks they separate support and query subsets for validation and for final tests. Figure 9 averages performance relative to each benchmark’s task-fine-tuned reference. Larger models and more examples generally help this aggregate. Individual rows can dip or exceed context limits. For example the 80B VisDial row is out of context at 32 shots, and its Flickr30K score falls from 78.9 at 16 shots to 75.4 at 32.

The selected raw scores below preserve each benchmark’s own metric. Task-fine-tuned baselines generally saw far more labels. The abstract’s broad claim of exceeding many fine-tuned methods should be read against Table 3 and its restricted comparison. The table caption reports seven tasks at 32 examples, while the main-results paragraph on the same sheet says six tasks with up to 32. The rows provide the clearest evidence for particular tasks.`,
    table:[
      ['Benchmark','Metric','80B with 4 shots','80B with 32 shots','Cited fine-tuned baseline'],
      ['OK-VQA','Reported accuracy score','57.4','57.8','54.4'],
      ['VQAv2','Reported accuracy score','63.1','67.6','80.2'],
      ['COCO captioning','CIDEr','103.2','113.8','143.3'],
      ['MSVD-QA','Top-1 accuracy','41.7','52.3','47.9']
    ],
    after:'In the short 3B ablation, the reference overall score is 68.4. Removing interleaved M3W drops it to 46.9, attending directly to all previous images instead of the latest one gives 60.8, and replacing the Perceiver with the tested MLP gives 63.3. These are comparisons within that training recipe. Separately, with task-specific fine-tuning, the paper reports 82.0 on VQAv2 test-dev, above its 67.6 in-context score.'
  },
  {
    heading:'Check what the answer actually comes from',
    ref:'§5–6 · Figures 10–13 · Table 8 · Appendix B',page:34,
    text:`The qualitative panels show that the same model can answer one image question, converse across several photos, or sometimes combine sampled video frames. Figure 13 supplies counterexamples. The model can lean on a familiar text association, answer a question irrelevant to the image, or confidently guess a detail that the picture cannot establish. A leaf photo can show a pointed shape without providing enough evidence to identify the exact species.

The paper also describes performance costs. A long question-and-answer history consumes context. In VisDial, 32 examples are at least 672 sentences, beyond the language backbone’s 2,048-token training length in many cases. Contrastive models remain stronger on some image classification tests. In-context examples can avoid training updates but increase inference effort, especially when a prompt cannot be reused across queries. Figure 12’s video examples contain only the sampled frames, so the system cannot reliably respond to brief events it never sees.

The model card treats Flamingo as a research model and the paper’s subgroup captioning analysis is preliminary. Table 8, for example, reports a darker-minus-lighter skin-tone CIDEr difference of −0.025 at 32 shots with p = 0.76 on the selected COCO-derived splits. That result does not establish fairness or grounding outside the benchmark. The authors also discuss possible offensive text, stereotypes, private information and training-data overlap inherited from pre-training.`
  }
];
