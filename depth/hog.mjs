export default [
  {
    heading:'Follow the full feature extraction route',
    ref:'§3 · Figure 1',page:2,
    text:`The reference detector uses RGB values without gamma correction. For each channel it subtracts opposite neighbors using a centered [−1, 0, 1] filter along each axis. It chooses the channel with the largest gradient magnitude at a pixel. If the red differences are (6, 8) and the blue differences are (9, 0), red wins because 10 exceeds 9. The resulting gradient angle belongs to the red pair. This differs from first averaging the colors, which can make distinct color boundaries vanish.

The pipeline assigns each selected vector to nearby orientation bins and cells, scales local blocks, concatenates them in a fixed spatial order and runs the SVM. The paper scans across positions and image scales and suppresses nearby detections. Its main experiments compare the descriptor and choices inside the window classifier.`
  },
  {
    heading:'Keep the orientation while moving an edge between cells',
    ref:'§6.2–6.3 · Figure 4a–b',page:5,
    text:`Gradients record local brightness change. Their angles are only useful if neighboring pixels still show that change. Gaussian smoothing before differentiation softens the boundaries the authors found useful. At a fixed false-positive rate of 10⁻⁴ per window, a Gaussian derivative experiment dropped from 89% recall without smoothing to 80% at σ = 2. The simple centered filter gave the reference detector its fine-scale derivative.

HOG interpolates a vote in orientation and spatial position. Suppose a magnitude-10 gradient splits evenly between two bin centers and a move across a one-dimensional cell boundary gives spatial shares 0.7 and 0.3. The two cells receive 3.5 and 1.5 in each orientation bin. The four contributions still sum to 10. The real calculation interpolates in both image directions. A nine-bin unsigned histogram worked better here than coarser orientation bins or signed gradients. The paper reports that signed gradients can help in other classes such as cars and motorbikes.`,
    table:[
      ['Gaussian derivative setting','Recall at 10⁻⁴ FPPW','Miss rate'],
      ['σ = 0','89%','11%'],['σ = 2','80%','20%']
    ],
    after:'Figure 4 contains six related but separate comparisons. Panels c–f test block normalization, overlap, window margins and the classifier. Holding the window-level false-positive rate fixed makes the individual decisions easier to read.'
  },
  {
    heading:'Choose how much neighborhood one block captures',
    ref:'§6.4 · Figures 4c–d and 5',page:5,
    text:`A block pools local contrast around several cells. If it is very large, shadows and brightness changes can differ across its area. If it contains a single cell, scaling that cell by itself removes useful contrasts between nearby parts of the outline. The authors compare rectangular grids with a circular log-polar layout, whose cells divide the center and surrounding rings. They report close performance for tuned R-HOG and C-HOG.

Figure 5 changes cell width and cells per side while fixing the stride at half the block width. The best point in that particular sweep uses 6 × 6 pixel cells and a 3 × 3 cell block, for 10.4% misses at 10⁻⁴ FPPW. The reference descriptor elsewhere uses 8 × 8 cells and 2 × 2 cell blocks. The general finding is that 6–8 pixel cells and moderately sized blocks work well here.

The default L2-Hys procedure scales, clips to 0.2 and scales again. L2 and L1-sqrt achieved similar performance in Figure 4c. Simple L1 and omitting normalization performed worse. Overlapping blocks improve the measurements because one cell keeps contrast relationships with several different neighborhoods.`
  },
  {
    heading:'Train on false positives before measuring recall',
    ref:'§4 · Figure 2',page:3,
    text:`MIT provides 509 pedestrian training images and 200 test images, with reflected versions. The authors introduce INRIA with 1,805 normalized pedestrian crops, drawn from varied personal photos. From INRIA they use 1,239 positive crops with their horizontal mirrors, making 2,478 training positives. Their initial background set contains 12,180 patches from 1,218 person-free photos.

After training a first classifier, they scan those negative photos again and collect windows that fool it, such as a wall pattern or post. Retraining with these hard examples improves the reference detector markedly. Further rounds did little in their tests. The detector sees the found false positives as negatives, so it can learn to discount clues like a strong internal vertical stripe in the wrong context.`
  },
  {
    heading:'Read the error curves and the learned weights',
    ref:'§5–6.7 · Figures 3 and 6',page:4,
    text:`A detection error trade-off curve sweeps the score threshold and plots misses against false positives per window. Lower is better on both axes. A false-positive rate of 10⁻⁴ means one false alarm per 10,000 tested negative windows on average. Thousands of windows can be scanned in one photo, so this is not the same as the probability of a false alarm per image. The authors estimate about 0.8 raw false alarms per 640 × 480 test image at this point in their multiscale setup, with fewer after suppression.

Figure 3 compares HOG against their tested wavelets, PCA-SIFT and shape-context methods. The old MIT detector points taken from earlier work are difficult to compare exactly because the training/test partition and original negatives were unavailable. Figure 6 shows average gradients, positive and negative SVM weights, and a weighted test example. The strongest positive clues frequently lie just outside the head, shoulders and feet. Internal vertical gradients can contribute negatively. This explains why a lone vertical pole can score differently from the full person silhouette.`,
    after:'The real detector keeps about 16 pixels of context around its reference pedestrian. The tested Gaussian kernel SVM improves the miss rate over the linear classifier at the cost of much higher runtime. The authors present part-based models and motion as future directions for harder poses and scenes.'
  }
];
