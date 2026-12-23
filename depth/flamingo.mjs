export default [
  {
    heading:'What had each backbone already learned?',
    ref:'§3.1 · Figure 3 · Table 1',page:9,
    text:"Start where the pixels enter Figure 3. NFNet-F6 is a convolutional image encoder. It trained alongside a BERT text encoder to give corresponding images and captions higher similarity than unrelated pairs. Flamingo keeps the visual feature maps. Its causal text generator comes from separate pretraining. In the largest variant that generator is the 70B Chinchilla model.\nFlamingo freezes both backbones. The trainable connections let a writer that already produces text use clues from an encoder that already recognizes visual patterns. All three variants, 3.2B, 9.3B and 80B, use a 435M vision encoder and 194M resampler.\nCount the opportunities for new visual input. A connector appears at every original text block in 3B, every fourth in 9B and every seventh in 80B. In the largest model these inserted layers alone account for about 10B parameters. Both the text backbone and the new connections contribute to the differences in size."
  },
  {
    heading:'How do nine frames fit into 64 visual tokens?',
    ref:'§3.1.1 · Figure 4',page:11,
    text:"Sample a clip at one frame per second. The CNN encodes each frame separately. Add a learned time vector to each frame’s grid and flatten the grids into a list. A still image supplies one grid. In this component the authors found no improvement from adding explicit spatial position encodings to the temporal ones.\nGive each frame 16 feature positions. Five frames supply 80 entries and nine supply 144. In either case the resampler starts with 64 learned queries. A query is a trainable way to request information. Several can inspect the same region or frame with different weights.\nIn each layer the current latent vectors supply queries. Both those vectors and the flattened features supply keys and values. Attention and a feed-forward transformation update the latents through residual additions. More frames add work inside the resampler. Language cross-attention still receives 64 vectors per item, with contents that depend on what was visible."
  },
  {
    heading:'How can a new visual path start out silent?',
    ref:'§3.1.2 · Figure 5 · Appendix C.4, Figure 14',page:12,
    text:"Use normalized language states as queries and visual tokens as keys and values. Before adding the cross-attention output back to the text, multiply it by tanh(α). A dense feed-forward layer has its own separately gated residual addition. Both gates start at zero. The new block initially leaves the text backbone’s computation intact.\nAt zero, tanh has slope one, so the gate can begin learning. At tanh(α) = 0.5, an update of [4, −2] contributes [2, −1]. Figure 14 tracks absolute gate values during 3B training. They move away from zero and are often larger in later layers. A large multiplier on a small activation can still yield a small contribution. Different layer scales complicate interpretation.\nIn the short four-shot ablation, removing zero-initialized tanh gating lowers the seven-task normalized score from 68.4 to 64.0. Freezing the pretrained text model also beat the tested alternatives of training from scratch or unfreezing it and co-training on MassiveText."
  },
  {
    heading:'Trace the visual mask through an interleaved prompt',
    ref:'§3 · Equation 1 · §3.1.3 · Figure 6',page:13,
    text:"Give each text position a visual index. It is zero before the first leaf, one after leaf A and two after leaf B. At the third card the index becomes three. At that position only the newest leaf’s tokens, with index three, can contribute directly through cross-attention. The factorization in Equation 1 conditions on earlier text and visual input, while this architectural routing rule limits direct attention inside each layer.\nBefore the third photo, text describing the rounded first leaf could have attended to that leaf. Those states can carry image information indirectly into later text through language self-attention, even after the visual index changes. A question about the first photograph can therefore use context without opening a direct route back to the original tokens.\nDuring M3W training the paper uses at most five visuals per example. It reports benefits with more examples on some tasks at test time. The implementation computes cross-attention before masking unused outputs. A more direct route could avoid performing work that will be discarded."
  },
  {
    heading:'How does one update learn from both a page and a clip?',
    ref:'§3.2 · Figure 7 · Equation 2 · Appendix A',page:14,
    text:"A caption pairs a description with one item. A web page places pictures among stretches of text. M3W preserves those relative positions across about 43 million pages containing 185 million images. The sampler takes 256 text tokens with up to five nearby image markers. The authors also compare placements of text relative to nearby images as augmentation.\nALIGN supplies many short descriptions. LTIP adds richer image descriptions and VTP pairs text with videos averaging about 22 seconds. The table separates the size of each source from the weight it receives.\nEquation 2 combines expected negative log-likelihoods. Take a batch from each source, multiply each gradient by its weight, accumulate and apply one update. The shared layers receive feedback from all sources together. In the short comparison, alternating separate updates by dataset performed worse.",
    table:[
      ['Training source','Scale reported','Loss weight'],
      ['M3W interleaved pages','43M pages, 185M images','1.0'],
      ['ALIGN image–text','1.8B image–text pairs','0.2'],
      ['LTIP image–text','312M image–text pairs','0.2'],
      ['VTP video–text','27M video–text pairs','0.03']
    ],
    after:'Appendix A describes similarity checks against downstream images for ALIGN and LTIP. The same removal procedure did not apply directly to M3W pages, and VTP lacked deduplication against benchmark videos. These checks leave some possible overlap unresolved.'
  },
  {
    heading:'Which parts of the leaf prompt count toward the score?',
    ref:'§3.3 · Figures 1 and 8 · §4.1.3',page:16,
    text:"Put each image before its question and answer. End with a new leaf and a question whose answer slot is empty. Many captions use an output marker. Questions use separate question and answer markers. In open generation an end-of-chunk token stops the reply. The benchmarks generally use beam width three for captions and answers. The qualitative examples use greedy decoding.\nFor a fixed list of choices, append each candidate to the same prompt. Two successive token probabilities of 0.8 and 0.5 give 0.4 for the candidate, or ln(0.4) ≈ −0.92. A strong first token can lead into a weak continuation. Compare the complete options.\nIn open-ended zero-shot tests two text-only examples show the format with their support images removed. Closed choices can omit the text examples too. RICES selects support images by similarity from the frozen encoder and puts the closest last, next to the test query. Record order and prompt length as well as shot count. A similar-looking image can suggest a helpful analogy or a misleading one."
  },
  {
    heading:'Which tasks benefit from more examples?',
    ref:'§4.1–4.4 · Figures 2 and 9 · Tables 3, 6 and 7',page:22,
    text:"Seven development benchmarks guide architecture choices. Their support and query sets are separated for validation and final tests. Across 16 multimodal tasks, Figure 9 divides each performance by a task-specific fine-tuned reference before averaging. A large metric scale alone then carries less influence. Larger models and more examples generally improve the aggregate.\nInspect the exceptions. At 32 shots the 80B VisDial input exceeds context limits. Flickr30K falls from 78.9 at 16 shots to 75.4 at 32. In the table below, 32-shot MSVD-QA passes its cited baseline while COCO remains below its own. Compare within each metric. Fine-tuned systems generally had access to many more labels.\nEven the count of wins needs care. Table 3’s caption says seven tasks at 32 examples. The main-results paragraph says six with up to 32. Use the individual rows for a claim about a specific task.",
    table:[
      ['Benchmark','Metric','80B with 4 shots','80B with 32 shots','Cited fine-tuned baseline'],
      ['OK-VQA','Reported accuracy score','57.4','57.8','54.4'],
      ['VQAv2','Reported accuracy score','63.1','67.6','80.2'],
      ['COCO captioning','CIDEr','103.2','113.8','143.3'],
      ['MSVD-QA','Top-1 accuracy','41.7','52.3','47.9']
    ],
    after:'The short 3B study starts at 68.4. Removing M3W gives 46.9, attending directly to all earlier images gives 60.8 and the tested MLP replacement for the Perceiver gives 63.3. In a separate setting, task-specific fine-tuning reaches 82.0 on VQAv2 test-dev compared with 67.6 in context.'
  },
  {
    heading:'What would show that the answer depends on the image?',
    ref:'§5–6 · Figures 10–13 · Table 8 · Appendix B',page:34,
    text:"Keep the question fixed. Change a round leaf edge to a pointed one and check whether the description changes. Even a correct account of shape may leave the species uncertain. Figures 10–13 cover single images, multi-photo conversations and sampled video. The failures include following familiar language associations, answering an irrelevant question and confidently inventing details. An event between the sampled frames in Figure 12 may never be visible.\nContext also has a price. A 32-example VisDial history contains at least 672 sentences and can exceed the text model’s 2,048-token training length. Repeating a long prompt across queries can cost substantial inference work even without training updates. Contrastive models remain stronger on some image classification tests.\nThe model card describes research use. Table 8 reports a 32-shot darker-minus-lighter skin-tone CIDEr difference of −0.025 on selected COCO-derived splits with p = 0.76. This preliminary captioning comparison cannot settle broader questions about fairness or visual grounding. The paper also discusses offensive language, stereotypes, private information and overlap inherited from pretraining."
  }
];
