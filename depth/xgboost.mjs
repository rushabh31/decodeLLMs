export default [
  {
    heading: 'Fit a correction to the shape of the loss',
    ref: '§2.2 · Equations 2–5',
    page: 2,
    text: "Freeze what the existing trees predict for each delivery. A new tree adds a correction w to those predictions, so the training problem is to estimate how that addition changes the loss. If the old prediction is a minute too high under half squared error, the derivative g is +1, and a correction of −0.5 contributes 1 × (−0.5) + ½ × 1 × (−0.5)² = −0.375. Dropping the old loss leaves g w + ½ h w², with h the second derivative. For half squared error h = 1 and the change formula is exact.\n\nUnder binary log loss, the change is an approximation around the current score. Suppose a breakdown case has current probability 0.8. Its gradient with respect to the log-odds score is 0.8 − 1 = −0.2, and its curvature is 0.8 × (1 − 0.8) = 0.16. Raising the score reduces the loss locally. The positive curvature says the benefit tapers as that score rises. Every candidate split uses the same g and h for each case in the current training round, so the search can reuse their sums.",
    after: "The paper assumes a loss with first and second derivatives. When a proposed tree moves scores far from their current values, the local quadratic can be an inaccurate estimate of the actual change."
  },
  {
    heading: 'Check one split using the aggregated derivatives',
    ref: '§2.2 · Equations 4–7 · Figure 2',
    page: 3,
    text: "A leaf solves one small problem shared by all its deliveries. Sum the loss slopes into G and curvatures into H. The part of the objective affected by its score w is Gw + ½(H + λ)w²; the leaf also costs a fixed γ. The quadratic has its best score at −G/(H + λ), with improvement ½G²/(H + λ) before that fixed charge. Once we have the two sums for a group, the optimizer can compare candidate groups without recomputing earlier predictions.\nTry the invented bridge split at λ = 1. Sending the missing value left makes child statistics (−14, 3) and (6, 2), whose sum is the parent (−8, 5). The split gains ½[196/4 + 36/3 − 64/6] ≈ 25.17 before γ. Sending the missing value right changes the statistics to (−10, 2) and (2, 3), with gain about 11.83. The parent is unchanged and each choice costs one extra leaf. At γ = 5, left still wins with net gain 20.17. Raising λ changes all three objective terms and can also change whether the split pays off.",
    after: 'The winning split answers a narrow question about these predictions at this node. Repeat that choice on the child nodes and you have a way to grow a tree. A different first choice might still produce a better finished tree.'
  },
  {
    heading: 'Make many small changes and sometimes use fewer features',
    ref: '§2.3 · Table 3',
    page: 3,
    text: "The first tree suggests adding 3.50 minutes to a 20-minute forecast for a bridge route. Shrinkage at rate 0.1 adds 0.35, leaving the next tree to train against 20.35 minutes. That next tree can learn a new correction after the old residual has changed. Shrinkage scales the fitted leaf contributions after training, while λ is already part of the objective that produces the leaf scores.\n\n**Column subsampling** narrows the search for what to split. A tree might be offered the distance column while the bridge sensor is left out. On Higgs-1M, halving the columns cut time per tree from 0.6841 to 0.6401 seconds and reduced AUC from 0.8304 to 0.8245. On the ranking comparison in Table 4, the corresponding test score rose slightly. Leaving out useful features can cost predictive quality, while restricting the search can also reduce competition among redundant features.",
  },
  {
    heading: 'Choose candidate cutoffs by weighted rank',
    ref: '§§3.1–3.3 · Algorithms 1–2 · Figure 3',
    page: 4,
    text: "An exact split search walks training routes in order of distance. At each gap it adds the new row’s g and h to the left totals and subtracts those from the parent totals to get the right side. That gives every candidate gap a gain calculation. An approximate search saves work by offering cutoffs at selected weighted ranks. It spends roughly equal portions of the accumulated curvature h on the intervals between cutoffs.\n\nTake four ordered routes with Hessian weights 1, 1, 5 and 1. Their accumulated weights are 1, 2, 7 and 8. The halfway mark is 4, so the third route contains the weighted median. In the sketch, width means curvature weight, not physical distance between routes. Reducing the third route’s weight makes the halfway mark closer to the middle of the ordered list. After the candidate cutoffs have been chosen, the algorithm still computes gains to choose the split.",
    after: "The weighted quantile sketch keeps an approximate table of ranks. Separate blocks can build local summaries, merge them, then prune the result with bounds on rank error. The same bounds do not guarantee the exact search’s winning split. Figure 3 shows that recalculating candidates for each split can preserve similar Higgs AUC with fewer cutoffs than some global settings."
  },
  {
    heading: 'Make the scans fit the hardware',
    ref: '§§3.4, 4.1–4.3 · Figures 4–9',
    page: 5,
    text: "Suppose a bridge reading is present for three deliveries and absent for ten. Scan the three stored rows. The parent’s total g and h lets the algorithm infer the aggregate values of the ten omitted rows. Test a split on the stored readings twice, once sending missing cases left and once sending them right. Save the better default direction for prediction. A represented zero can be a real reading or a missing marker, depending on the input format and configuration.\n\nThe system sorts each feature into blocks before scanning candidate cutoffs. Neighboring entries might point to delivery rows 14, 91 and 3, scattered in memory. The exact algorithm gathers their current gradients into a buffer before the split calculation needs them. The approximate algorithm tunes block size so it can keep several workers busy and reuse cache lines. Very large blocks can worsen locality, while very small blocks create more overhead per block. The sorted column order can be reused across training rounds.",
    after: "Out-of-core training compresses blocks on disk, reads ahead and can spread block reads across drives. Distributed workers compute local summaries to combine. These techniques tackle different costs. Moving the gradients in and out of cache is a different problem from fitting the data on a single drive or communicating a summary between machines."
  },
  {
    heading: 'What did the benchmarks measure?',
    ref: '§§6.2–6.6 · Tables 2–4 · Figures 11–13',
    page: 8,
    text: "A ranking query may have one strongly relevant document. Put that document in position one and the ranking earns more credit than if it appears in position ten. NDCG@10 applies a position discount and divides by the ideal discounted score for the query. The Yahoo comparison used 500 trees and the official split. On Higgs, AUC instead asks how well the classifier ranks positive simulated events above negative ones across score thresholds. A point on either scale needs the corresponding task and test setup.",
    table: [
      ['Method on Yahoo LTRC', 'Seconds per tree', 'NDCG@10'],
      ['XGBoost, all columns', '0.826', '0.7892'],
      ['XGBoost, half the columns', '0.506', '0.7913'],
      ['pGBRT', '2.576', '0.7915'],
    ],
    after: "For Criteo, the size of the data is part of the test. The authors report processing all 1.7 billion examples on one machine with out-of-core blocks and on as few as four distributed machines. The comparison with Spark and H2O used 32 machines. Read those speed and memory results with the paper’s software, hardware and preprocessing. The task scores separately measure the quality of the fitted tree ensemble."
  },
]
