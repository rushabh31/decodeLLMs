export default [
  {
    heading: 'Why start one factor at zero and the other at random?',
    ref: '§4.1 · Figure 1 and Equation 3',
    page: 4,
    text: "For a frozen matrix W₀ with d output rows and k input columns, the change is ΔW = (α/r)BA. A has r rows and k columns. B has d rows and r columns. Multiplying by A creates r coefficients. Multiplying by B combines its r columns using those coefficients. Thus the update has rank at most r even if the combined matrix W₀ + ΔW still has full rank. α controls the scale of the correction. The paper uses α/r to make choices about rank less entangled with the optimizer’s step size.\nThe paper draws A from a Gaussian distribution and sets B to zero so the first prediction equals that of the pretrained model. In the first gradient step, a prediction error can reach B through the nonzero coefficients Ax. An update to A at this point has no effect on the prediction because B is zero. After B moves, both factors can learn. Starting both factors at zero would block both of those initial signals.\n\nFollow the first update using the toy Ax calculation. A may already respond with a nonzero coefficient like 1. When B starts at zero the branch contributes nothing to the output, but a small change to one of B’s entries would multiply that coefficient and shift the result. A change to A at that moment is still multiplied by zero. This is how the model starts at the base behavior while leaving one factor ready to learn.",
    after: 'A and B are a parameterization of the change. Many factor pairs can produce the same update. With sufficiently high rank, the factorization can express any update to the selected matrix. To recover the flexibility of full fine-tuning across a whole network, the chosen matrices and other trained parameters also have to cover the relevant parts of the network.'
  },
  {
    heading: 'Where to spend one budget across the attention layer',
    ref: '§§4.2, 7.1–7.2 · Tables 5–6',
    page: 10,
    text: "A Transformer attention block computes queries, keys and values with three different matrices. Queries and keys determine which earlier tokens to attend to. Values hold the information that is mixed using those attention scores. A fourth matrix maps that mixed information back into the model. The paper often adapts query and value projections and freezes the rest. It also tests alternatives at a similar parameter budget across all 96 layers of GPT-3 175B.\n\nA query adjustment can change which earlier words a token looks at. A value adjustment can change the information those words offer for mixing. Those two roles make changing both useful in some cases, even with a small rank for each. Holding the rough total parameter allowance constant makes the placement comparison more informative than giving each possible target matrix the same rank but a different total number of trainable weights.",
    table: [
      ['Projections adapted', 'Rank per matrix', 'WikiSQL validation', 'MultiNLI validation'],
      ['Queries only', '8', '70.4%', '91.0%'],
      ['Values only', '8', '73.0%', '91.0%'],
      ['Queries and values', '4', '73.7%', '91.3%'],
      ['All four attention matrices', '2', '73.7%', '91.7%']
    ],
    after: 'These runs train about 18 million entries. At rank one per query and value matrix, Table 6 still reports 73.4% on WikiSQL and 91.3% on MultiNLI. Query-only adaptation at rank one reaches 68.8% and 90.7%. Placement and rank both matter. The experiment leaves feedforward layers outside this comparison, and a new domain or task can need a larger update.'
  },
  {
    heading: 'Optimizer memory, stored changes and latency differ',
    ref: '§§3, 4.1–4.2 · Table 1 and footnotes 4–5',
    page: 5,
    text: "Adam normally keeps running estimates for each trainable weight. Freezing W₀ removes its need for those optimizer states and weight gradients. It still needs storage for the base and enough intermediate information to learn downstream changes. In the authors’ GPT-3 175B comparison, training VRAM fell from 1.2 TB to 350 GB. A rank-4 query-and-value adaptation checkpoint took roughly 35 MB versus 350 GB for one full model. The 350 GB base still has to be available at deployment.\nMerging ΔW into W₀ gives one ordinary matrix multiply at inference. An unmerged branch adds work and gives flexibility when requests in a batch need different adapters. The latency study used GPT-2 medium and an RTX8000, averaging 100 runs. For batch size one and sequences of length 128, the fused LoRA or fine-tuning baseline measured 19.8 ms, while two inserted-adapter configurations took 23.9 and 25.8 ms.\n\n**Inference** is the stage when a trained model produces outputs without weight updates. Its latency depends on how many device operations and transfers happen before a reply. **Optimizer states** belong to training. They track recent update directions or gradient magnitudes. Removing them for a frozen matrix can save memory even though that matrix still participates in forward computation and a training signal can still travel through its operation to other learned parts.",
    after: 'Training memory and inference latency both depend on hardware and workload. Prefix-based adaptation also leaves base weights fixed, but spends part of the context on learned prefix features. A nonlinear adapter generally needs separate computations that cannot be folded into one affine weight matrix.'
  },
  {
    heading: 'How the comparisons span classification and generation',
    ref: '§§5.1–5.5 · Tables 2–4 and Figure 2',
    page: 8,
    text: "The comparisons include full fine-tuning, updating only biases with BitFit, prompt or prefix methods, and inserted bottleneck adapters. Encoder models RoBERTa and DeBERTa are tested on GLUE language-understanding tasks. Table 2 gives a GLUE average of 87.2 from RoBERTa-base LoRA with 0.3 million trainable entries, compared with a published full fine-tuning score of 86.4 with 125 million. For GPT-2 medium generating text from structured restaurant records, Table 3 reports 70.4 BLEU for LoRA and 68.2 for full fine-tuning. BLEU measures matching word sequences against reference outputs.\nThe largest tests use GPT-3 175B across WikiSQL query prediction, MultiNLI sentence inference and SAMSum chat summaries. Performance varies with the architecture, task and rank. The paper’s baselines include prior reported runs as well as experiments trained by the authors.\n\nIn the classification experiment, the output chooses among a fixed set of labels. In SAMSum the adapted model writes a sequence of tokens. ROUGE-L gives credit for preserving an ordered sequence of reference words despite intervening words. That metric and validation accuracy answer different questions, so their numbers cannot be pooled as if a point in one were the same kind of gain as a point in the other.",
    table: [
      ['GPT-3 adaptation', 'Trainable', 'WikiSQL', 'MultiNLI-m', 'SAMSum ROUGE-L'],
      ['Full fine-tuning', '175.3B', '73.8%', '89.5%', '44.5'],
      ['Prefix at layers', '20.2M', '70.1%', '89.5%', '43.5'],
      ['Inserted adapter', '40.1M', '73.2%', '91.5%', '45.1'],
      ['LoRA', '4.7M', '73.4%', '91.7%', '45.9'],
      ['LoRA', '37.7M', '74.0%', '91.6%', '45.1']
    ],
    after: 'The SQL and MultiNLI columns are validation accuracy. Table 4 reports typical variations of about ±0.5 points for WikiSQL, ±0.1 for MultiNLI-m and ±0.1 for SAMSum ROUGE-L. The 4.7 million and 37.7 million rows are separate configurations. The smaller LoRA configuration scored higher on MultiNLI and SAMSum, while the larger one scored higher on WikiSQL.'
  },
  {
    heading: 'Which directions does a small correction recover?',
    ref: '§§7.2–7.3 · Figures 3–4 and Table 7',
    page: 11,
    text: "The authors decompose the learned factors into singular directions, orthogonal patterns ordered by the amount of variation they carry. They compare how much of the space spanned by the most prominent directions in a rank-8 factor also appears in a rank-64 factor. Their similarity is the sum of squared overlaps divided by the smaller number of directions. Two identical unit directions give one. Perpendicular directions give zero. Several of the strongest directions overlap across ranks and random seeds. Many remaining directions overlap much less.\nTable 7 projects the frozen query matrix onto directions taken from the update, from the frozen weight itself, and from a random reference. In the rank-4 comparison at layer 48, the magnitude along update directions is 0.32, compared with 0.02 for random directions and 21.67 for the frozen matrix’s leading directions. The update therefore aligns with some existing structure while emphasizing directions the base gives little weight.\n\nFor two directions with unit length, the dot product tells how aligned they are. Squaring that overlap treats both parallel and antiparallel vectors as representing the same line. If the strongest direction from two adapter sizes lines up, it supports the idea that a useful component can often be learned in the small branch. A poor overlap in weaker directions can coexist with a similar benchmark score.",
    after: 'The paper interprets this as evidence that some adaptation tasks amplify a small number of useful directions. It is an empirical observation about the trained factors and tasks. Neither the experiment nor the algebra requires a low-rank update to work for every change of domain.'
  }
];
