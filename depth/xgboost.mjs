export default [
  {
    heading: 'Fit a correction to the shape of the loss',
    ref: '§2.2 · Equations 2–5',
    page: 2,
    text: 'At each round, keep the earlier predictions fixed. For a proposed new correction w, XGBoost uses the first and second derivatives of the loss at each current prediction. The first derivative g tells which way to move. The second derivative h measures how fast that slope changes. The contribution of one example is approximately g × w + ½h × w², after dropping terms independent of w. For half squared error, this expression is exact and h is 1.\nFor a binary classification loss the tree can add to the log-odds score, before converting that score to a probability. If the current probability is 0.8 and the example is positive, the log-loss slope is 0.8 − 1 = −0.2 and the curvature is 0.8 × 0.2 = 0.16. The negative slope favors increasing the score. Curvature supplies information about the size of the change. The training algorithm can reuse these two derivatives across candidate splits within the same round.',
    after: 'The paper uses a loss that is differentiable to second order. The approximation is local. A new tree with a large correction can move far enough that the approximation becomes less accurate.'
  },
  {
    heading: 'Check one split using the aggregated derivatives',
    ref: '§2.2 · Equations 4–7 · Figure 2',
    page: 3,
    text: 'All orders in a leaf get the same correction. Sum their slopes to get G and their curvatures to get H. The total objective for that leaf is G × w + ½(H + λ) × w², plus a fixed charge γ for including the leaf. The slope of this quadratic vanishes at w = −G/(H + λ). Plug that value back in to get an improvement of ½G²/(H + λ) before the leaf charge. That is why we can compare candidate splits using only these two sums per leaf.\nIn the toy bridge example, sending the missing reading left gives left (G, H) = (−14, 3) and right (6, 2). The parent has (−8, 5). With λ = 1, the improvement is ½ × [196/4 + 36/3 − 64/6], about 25.17. Sending the missing reading right changes the left and right statistics to (−10, 2) and (2, 3), giving about 11.83. Both comparisons pay the same extra leaf charge γ, so left stays the preferred direction for this split.',
    after: 'The score is local to the proposed split and the current predictions. Building a tree by making a series of good local choices does not search all possible tree structures.'
  },
  {
    heading: 'Make many small changes and sometimes use fewer features',
    ref: '§2.3 · Table 3',
    page: 3,
    text: 'The training system also uses **shrinkage**. After fitting a tree, multiply its leaf contributions by a small rate before adding them. A fitted correction of +3.50 minutes and a rate of 0.1 move an estimate of 20 to 20.35 minutes. The next round sees that revised estimate and can add another small correction. Shrinkage acts across rounds. The λ penalty changes the leaf scores when fitting the tree. Both can curb overly large changes.\n**Column subsampling** limits the candidate features, such as distance or bridge readings, that a tree or split may try. This can reduce computation and may improve generalization. In the Higgs-1M benchmark, halving the columns cut the time per tree from 0.6841 to 0.6401 seconds and reduced test AUC from 0.8304 to 0.8245. On the ranking task in Table 4, the same setting instead gave a small gain in the reported ranking score.',
  },
  {
    heading: 'Choose candidate cutoffs by weighted rank',
    ref: '§§3.1–3.3 · Algorithms 1–2 · Figure 3',
    page: 4,
    text: 'An exact greedy search sorts the observed values of a feature, scans through them, and tries the candidate gaps in order. At each gap, update the left sums of g and h and subtract them from the parent sums to get the right sums. When there are too many values, the paper’s approximate method proposes fewer cutoffs based on **weighted quantiles**. These are positions that spread the buckets by accumulated h, rather than by the size of the raw feature values.\nConsider four routes sorted by distance, with curvature weights 1, 1, 5 and 1. Half the total weight is 4. After the second example, the cumulative weight is only 2. After the third, it is 7. So the middle of the weighted distribution falls at the third example, rather than at the ordinary middle of the four routes.',
    after: 'The paper’s sketch stores approximate weighted ranks in a compact form. It can merge summaries from separate data blocks and prune them to a smaller summary with bounds on rank accuracy. Those guarantees concern the cutoffs’ ranks. They do not guarantee the approximate tree will always choose the same split as the exact search. Figure 3 shows that local proposals can get similar Higgs AUC using fewer cutoffs by refining the candidates after splitting.'
  },
  {
    heading: 'Make the scans fit the hardware',
    ref: '§§3.4, 4.1–4.3 · Figures 4–9',
    page: 5,
    text: 'Many columns contain only a few entries, for example when each delivery zone has its own indicator. The sparsity-aware scan visits explicitly stored entries and uses totals to account for absent entries. It evaluates both default directions during training and follows the chosen branch when the value is missing at prediction time. This can save work when dense scans would mostly see absent entries. Whether zero counts as missing depends on how the input is represented and configured.\nThe authors store features in blocks sorted by column, with links back to the training rows. Columns can be scanned in parallel, and their sorted order can be reused across trees. Following those row links can scatter accesses to the current derivatives across memory. The exact algorithm uses cache-aware prefetching, gathering values into a buffer before the split calculation uses them. The approximate algorithm tunes block size to balance memory locality with enough parallel work.',
    after: 'When the data does not fit in RAM, the system compresses blocks on disk, reads them ahead of use and can split them across disks. A distributed run can compute local summaries on different machines and combine them. These changes address distinct costs in sorting, memory access, disk input and communication.'
  },
  {
    heading: 'What did the benchmarks measure?',
    ref: '§§6.2–6.6 · Tables 2–4 · Figures 11–13',
    page: 8,
    text: 'The paper studies distinct problems and workloads. The Higgs run measures binary classification AUC on simulated physics events. In Yahoo Learning to Rank, each query comes with documents to order by relevance. Table 4 reports NDCG@10, a score that gives more credit to relevant documents near the top ten positions. The ranking comparison used 500 trees and the official data split.',
    table: [
      ['Method on Yahoo LTRC', 'Seconds per tree', 'NDCG@10'],
      ['XGBoost, all columns', '0.826', '0.7892'],
      ['XGBoost, half the columns', '0.506', '0.7913'],
      ['pGBRT', '2.576', '0.7915'],
    ],
    after: 'On the Criteo click logs, the aim was to train on data larger than memory. The paper reports processing all 1.7 billion examples on one machine with out-of-core blocks and on as few as four machines in the distributed setting. It also compares with Spark and H2O in a 32-machine setup. Those are results for the authors’ software, hardware and preprocessing. The ranking table shows a speed difference at nearly the same quality, and the scaling work shows that fitting the data at all can be a separate achievement.'
  },
]
