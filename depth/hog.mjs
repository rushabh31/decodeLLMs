export default [
  {
    heading:'Follow the full feature extraction route',
    ref:'§3 · Figure 1',page:2,
    text:"At each pixel, calculate centered horizontal and vertical differences for each of red, green and blue, using [−1, 0, 1]. The default detector uses RGB without gamma correction. Select the channel giving the largest gradient magnitude. For an invented comparison, red gives (6, 8) with length 10 and blue gives (9, 0) with length 9. If green is weaker than both, retain red’s angle and magnitude. Averaging channels before taking differences could wash out a color boundary.\nSplit the winning gradient among nearby orientation bins and cells. Assemble overlapping blocks of cells and normalize each block, then concatenate the blocks in a fixed spatial order and apply the learned linear SVM. Repeat across scanned windows and scales. Overlap suppression combines nearby candidate windows after scoring. An identical edge on the pavement and near a shoulder remains at different places in the descriptor vector."
  },
  {
    heading:'How does one edge vote in two cells?',
    ref:'§6.2–6.3 · Figure 4a–b',page:5,
    text:"Slide a sleeve boundary across the cell grid. Its gradient measures local brightness change. Suppose its magnitude is 10 and its angle is halfway between two bin centers. Give each direction five votes. At spatial shares of 0.7 and 0.3, each bin receives 3.5 in one cell and 1.5 in the next. Add all four contributions to recover 10.\nThe actual interpolation also accounts for the other spatial axis. Sharing votes lets an edge move gradually between cells. A nine-bin unsigned histogram worked well for these pedestrians, outperforming coarser bins and signed gradients. The authors note benefits from signed gradients for other classes, including cars and motorbikes.\nBlur changes the edge before the vote. Gaussian smoothing spreads a narrow boundary across more pixels. In the derivative comparison at 10⁻⁴ false positives per window, recall fell from 89% without smoothing to 80% at σ = 2. The reference detector uses a simple centered difference to retain fine contours.",
    table:[
      ['Gaussian derivative setting','Recall at 10⁻⁴ FPPW','Miss rate'],
      ['σ = 0','89%','11%'],['σ = 2','80%','20%']
    ],
    after:'Figure 4 contains six comparisons. Hold the false-positive rate fixed as you move from derivatives and orientation to panels c–f on normalization, overlap, window margins and the classifier.'
  },
  {
    heading:'How much of the outline should share one contrast scale?',
    ref:'§6.4 · Figures 4c–d and 5',page:5,
    text:"Put a sleeve cell at the edge of a shadow. One block compares it with darker pixels and an overlapping block puts it beside the sunlit torso. Both descriptions enter the full window. Normalizing one cell in isolation loses relative contrast. Using a huge block mixes lighting conditions that may vary across the scene.\nCompare rectangular R-HOG cells with C-HOG’s center and surrounding log-polar rings. The tuned layouts perform similarly. Figure 5 holds stride at half the block width while varying cell size and cells per side. Its best combination, 6 × 6 pixels per cell and 3 × 3 cells per block, misses 10.4% at 10⁻⁴ FPPW. The reference elsewhere uses 8 × 8 pixels and 2 × 2 cells. Both illustrate the useful 6–8 pixel range here.\nL2-Hys normalizes, clips entries at 0.2 and normalizes again. Clipping limits the influence of a strong stripe. The second pass restores the scale. In Figure 4c, L2 and L1-sqrt are close. Plain L1 and omitting normalization fare worse."
  },
  {
    heading:'Why put a convincing street sign into the training set?',
    ref:'§4 · Figure 2',page:3,
    text:"A narrow sign and two shadows earn a high pedestrian score. That window is a **hard negative**, a background patch the current classifier finds confusing. Showing it the mistake gives a more targeted lesson than adding another stretch of empty sky.\nThe MIT collection supplies 509 pedestrian training images and 200 test images, with reflections. The authors introduce INRIA with 1,805 normalized pedestrian crops from varied personal photos. Mirroring 1,239 training crops makes 2,478 positives. The initial negatives come from 12,180 patches in 1,218 person-free images.\nTrain once, scan the negative training photos again and keep windows that trigger a false alarm. Retraining on those failures substantially improves the reference detector. Additional rounds help little in these tests. Keep the test images out of the search for hard negatives so their background details remain unseen when measuring recall."
  },
  {
    heading:'Does one false alarm per 10,000 windows sound rare?',
    ref:'§5–6.7 · Figures 3 and 6',page:4,
    text:"At 10⁻⁴ FPPW the detector averages one false positive per 10,000 negative windows. A single image supplies thousands of windows across scales. In the paper’s setup a 640 × 480 test image produces about 0.8 raw false alarms at that point, with fewer after suppression.\nLowering the score threshold can recover a partly hidden walker and admit more posts. A detection error trade-off curve plots misses against false positives per window across thresholds. Lower is better on each axis. Fix one rate and compare the other. Figure 3 includes wavelets, PCA-SIFT and shape-context alternatives. Earlier MIT results lack the original negatives and exact split needed for a clean comparison.\nIn Figure 6 compare average gradients, positive and negative SVM weights and the weighted test example. Strong positive cues often sit just outside the head, shoulders and feet. Internal vertical gradients can count against a detection. A pole may match one bright region, but the score combines the whole ordered descriptor.",
    after:'The reference window retains roughly 16 pixels of context around a pedestrian. A Gaussian-kernel SVM improves on the linear classifier’s miss rate at much greater runtime. The authors suggest movement and body parts as possible clues for harder scenes.'
  }
];
