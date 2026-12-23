export default [
  {
    heading: 'Why start one factor at zero and the other at random?',
    ref: '§4.1 · Figure 1 and Equation 3',
    page: 4,
    text: "Keep the selected base matrix W₀ at shape d × k and set ΔW = (α/r) BA. Multiplying by the r × k matrix A makes r coefficients. B has r columns, each of length d. The correction is a combination of these columns, so its rank is at most r. The frozen matrix and correction together can still have full rank. The α/r scale sets the size of the added branch and helps separate a change in rank from a change in the optimizer settings.\nAt initialization A is random and B is zero. Try the toy input whose Ax produces 1. No correction reaches the output. A small change to B could now multiply that 1 and affect the prediction, so a gradient can reach B. A small change to A is initially still multiplied by zero. Once B moves, the loss can update both factors. With both factors initialized to zero, neither has a first-order signal.\nSeveral pairs of factors can produce the same ΔW. At high enough rank the selected matrix can express an arbitrary change. Matching full fine-tuning across a network would also require adapting the relevant matrices and other parameters.",
    after: 'Try initializing the other way round. With A zero and B nonzero, the first update can change A while the gradient for B starts at zero.'
  },
  {
    heading: 'Where to spend one budget across the attention layer',
    ref: '§§4.2, 7.1–7.2 · Tables 5–6',
    page: 10,
    text: "In the attention block, updating the query projection can change where the current token looks. Updating the value projection can change what one of those positions contributes without having to move the attention weights. The keys also affect those weights, and the output projection reshapes the mixed content for the rest of the block. Table 5 allocates a similar total number of trainable weights to different projections across the 96 layers of GPT-3 175B. It lets a two-projection scheme use smaller ranks in each, so the comparison tests where a common budget is spent.",
    table: [
      ['Projections adapted', 'Rank per matrix', 'WikiSQL validation', 'MultiNLI validation'],
      ['Queries only', '8', '70.4%', '91.0%'],
      ['Values only', '8', '73.0%', '91.0%'],
      ['Queries and values', '4', '73.7%', '91.3%'],
      ['All four attention matrices', '2', '73.7%', '91.7%']
    ],
    after: "Table 6 also varies the rank. Queries and values at rank one each reach 73.4% WikiSQL and 91.3% MultiNLI. Query-only at rank one gives 68.8% and 90.7%, with fewer trained entries. This comparison varies placement and budget together. The separate budget-matched placement comparison in Table 5 uses around 18 million entries and leaves feedforward blocks outside its study."
  },
  {
    heading: 'Optimizer memory, stored changes and latency differ',
    ref: '§§3, 4.1–4.2 · Table 1 and footnotes 4–5',
    page: 5,
    text: "A frozen base matrix W₀ still runs on every input. Keeping it fixed saves its parameter gradients and Adam’s running statistics, while training still needs the input and intermediate information that affects the small learned branch and other trainable layers. In the GPT-3 175B example memory falls from 1.2 TB to 350 GB. A checkpoint containing a rank-4 change to queries and values is about 35 MB, and loading it still requires the 350 GB base. Small adapters let multiple tasks share that stored base instead of making a full checkpoint per task.\n\nIf one adapter is active for a repurposed model, multiply B × A once and add the appropriately scaled result to W₀. Inference can then use a single ordinary matrix multiply. An unmerged branch spends additional operations but can let requests in a batch use different adapters. On GPT-2 medium using an RTX8000, the paper’s 100-run measurements at batch one and 128 tokens give 19.8 ms for merged LoRA or ordinary fine-tuning, versus 23.9 and 25.8 ms for two inserted adapters.",
    after: "A prefix method adds learned positions to the context. An inserted nonlinear adapter requires its own computations and cannot generally be folded into a single weight matrix. Training-memory and serving-time comparisons depend on the hardware and workloads used."
  },
  {
    heading: 'How the comparisons span classification and generation',
    ref: '§§5.1–5.5 · Tables 2–4 and Figure 2',
    page: 8,
    text: "For a restaurant record containing a name, location and price range, the adapted GPT-2 model writes descriptive text. Table 3’s GPT-2 medium run gets 70.4 BLEU with LoRA and 68.2 with fine-tuning. BLEU scores matches to sequences in a reference. For a GLUE entailment task, by contrast, the encoder chooses a discrete label. The reported RoBERTa-base average is 87.2 using 0.3 million trained LoRA parameters, versus 86.4 in a published full fine-tuning run with 125 million. The other methods in the paper include bias-only BitFit, prompt and prefix methods, and inserted bottleneck adapters. Baselines come from a mix of new and previously reported runs.\n\nThe GPT-3 experiments compare predicting WikiSQL queries, assigning MultiNLI sentence-relation labels and writing SAMSum chat summaries. A summary can gain ordered overlap with a reference between other words and improve its ROUGE-L. Classification accuracy counts answer choices. Looking across these tasks tests how widely the adaptation works and carries no assumption that the metrics’ points can be pooled.",
    table: [
      ['GPT-3 adaptation', 'Trainable', 'WikiSQL', 'MultiNLI-m', 'SAMSum ROUGE-L'],
      ['Full fine-tuning', '175.3B', '73.8%', '89.5%', '44.5'],
      ['Prefix at layers', '20.2M', '70.1%', '89.5%', '43.5'],
      ['Inserted adapter', '40.1M', '73.2%', '91.5%', '45.1'],
      ['LoRA', '4.7M', '73.4%', '91.7%', '45.9'],
      ['LoRA', '37.7M', '74.0%', '91.6%', '45.1']
    ],
    after: "In Table 4 WikiSQL and MultiNLI-m are scored using validation accuracy and SAMSum using ROUGE-L. Typical variation is about ±0.5, ±0.1 and ±0.1 points, respectively. The 4.7-million-parameter configuration scores higher on MultiNLI and SAMSum, while the 37.7-million configuration wins on WikiSQL."
  },
  {
    heading: 'Which directions does a small correction recover?',
    ref: '§§7.2–7.3 · Figures 3–4 and Table 7',
    page: 11,
    text: "Compare the strongest learned correction at rank 8 with the strongest one at rank 64. If the two unit directions point along the same line, their squared dot product is one. If perpendicular, it is zero. The paper generalizes this to spaces spanned by several singular directions, summing their squared overlaps and dividing by the smaller dimension. Some of the strongest learned directions align across ranks and random seeds, and the agreement is weaker for many other directions.\n\nNow project the frozen query weights onto three reference spaces at layer 48. In Table 7’s rank-4 comparison, the magnitude along update directions is 0.32, along random directions 0.02, and along the base matrix’s leading directions 21.67. The update can align more than a random direction while emphasizing directions that the base had given much less weight than its dominant ones.",
    after: "The paper interprets this as a small number of task-useful directions carrying much of the observed adaptation. The result depends on the factors learned for these tasks and does not bound the rank a new task might need."
  }
];
