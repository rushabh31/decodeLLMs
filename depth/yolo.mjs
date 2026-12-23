export default [
  {
    heading:'Where the single-pass detector gets its features',
    ref:'§2.1–2.2 · Figure 3',
    page:3,
    text:"Imagine the bicycle photograph going through the network twice in the project’s history. Pretraining at 224 × 224 teaches its first 20 convolutional layers to classify ImageNet photographs. Detection starts with those weights, adds randomly initialized detection layers and raises the input to 448 × 448. The larger image gives a wheel or handlebar more pixels to show up in the features used for placing a box. It also means more feature-map computation.\n\nThe standard detector has 24 convolutional layers and two fully connected layers. The 1 × 1 convolutions can reduce channel count before a 3 × 3 convolution mixes neighboring positions. Fast YOLO uses nine convolutional layers and fewer filters. At the end of one forward pass, the full photograph gives one 7 × 7 × 30 tensor. Each cell has 20 class values and two sets of five box values. A proposal-based pipeline would need another stage to select and score regions. The fixed tensor has a known size and a fixed allocation of prediction slots, which can be tight when the centers of small objects cluster in one cell."
  },
  {
    heading:'Decode all thirty numbers in each cell',
    ref:'§2 · Figure 2',
    page:2,
    text:"The model returns a 7 × 7 × 30 output for PASCAL VOC. Decode one cell’s thirty entries. Two boxes each need four coordinates and a confidence, which uses ten entries. The remaining twenty are conditional class probabilities for the cell. “Bicycle” comes from that shared list, while the two confidence values describe different rectangles.\nPut a cell-relative center at (0.5, 0.5). A width of 0.4 and a height of 0.2 describe fractions of the entire input image. On a 448 × 448 input, the rectangle covers about 179 × 90 pixels, so its width can exceed the cell’s 64 pixels. Multiplying the box confidence by the shared class probability gives a score for that class. At most two rectangles start from this cell, which constrains a cluster of objects whose centers land close together."
  },
  {
    heading:'Learn from the winning box and lightly penalize empty boxes',
    ref:'§2.2 · Equation 3',
    page:4,
    text:"Start with the cell that contains the labeled bicycle’s center. It has two predicted boxes. The paper gives coordinate responsibility to the one with higher overlap with the labeled rectangle. In the toy control B is fixed at 0.55 IoU. At 0.60, A wins and gets the coordinate loss. At 0.50, B wins. The object cell also gets a class loss. The responsible box’s confidence target is the overlap with the label, and boxes without an assigned object have confidence target zero. Across examples, different box predictors can specialize because the one already better at a particular shape receives that shape’s coordinate correction.\n\nThe loss adds squared differences, multiplying coordinate terms by 5 and confidence terms for boxes without assigned objects by 0.5. In the width example, true width 0.04 and prediction 0.08 give (√0.08 − √0.04)² ≈ 0.00686. With true width 0.64 and prediction 0.68, the same absolute overestimate gives about 0.00061. The square-root transformation makes a four-percentage-point width mistake more costly on the narrow box. The control shows this one penalty before the outer weight, the height penalty and the other parts of the detection objective."
  },
  {
    heading:'Count what went wrong at a fixed cutoff',
    ref:'§4.2 · Figure 4',
    page:6,
    text:"Suppose our bicycle rectangle is shifted into the road, still overlaps the labeled bicycle by 0.30, and carries the correct class. The paper counts this as localization error. Its rule uses IoU between 0.1 and 0.5 with the correct class. A rectangle with overlap below 0.1 with every label counts as background. A close box with the wrong name is a class error. The classes of error let us see whether a detector is mostly mistaken about where an object ends, what it is or whether anything is there.\n\nFor each class the authors retained the top N predicted scores, where N is the number of ground-truth objects in that class. They then averaged the proportions across 20 classes. This fixed cutoff makes the plotted comparisons about similarly ranked outputs, leaving lower-scoring predictions outside the analysis.",
    table:[
      ['Outcome among top detections','Fast R-CNN','YOLO'],
      ['Correct','71.6%','65.5%'],
      ['Localization error','8.6%','19.0%'],
      ['Similar class error','4.3%','6.75%'],
      ['Other class error','1.9%','4.0%'],
      ['Background error','13.6%','4.75%']
    ],
    after:"In Figure 4, 19.0% of YOLO’s selected detections are localization errors versus 8.6% for Fast R-CNN. For background errors, the figures are 4.75% and 13.6%. A model can make fewer false alarms on pavement and still place more loose rectangles on true objects. Mean average precision evaluates scores across a range of recall and does not use this one cutoff."
  },
  {
    heading:'Combine complementary detectors and test outside photos',
    ref:'§4.3–4.5 · Tables 2–3 · Figure 5',
    page:6,
    text:"Suppose Fast R-CNN places a high-quality rectangle around the bicycle and YOLO also sees a bicycle in a similar place. The paper increases the Fast R-CNN detection score using YOLO’s score and the overlap of their rectangles. It keeps the fast detector’s ability to rule out much of the background and the region detector’s more accurate localization. On VOC 2007 the strongest reported Fast R-CNN moves from 71.8 to 75.0 mAP when combined with YOLO. Combining that same strongest Fast R-CNN with other Fast R-CNN variants instead raises its score by 0.3 to 0.6 points. On VOC 2012 YOLO scores 57.9 and the combination 70.7. That larger system spends time on both networks, giving up much of the speed benefit shown by YOLO alone.\n\nOn artwork the scene can lose familiar textures and proportions while keeping clues to a person’s shape. Figure 5 reports YOLO person AP of 53.3 on Picasso images and 45 on People-Art, versus R-CNN at 10.4 and 26. That measures transfer for one class in these collections. Figure 6 also shows a person misclassified as an airplane. The detector struggles with unfamiliar shapes and crowds of small adjacent objects. In the webcam demonstration, frame-by-frame inference has no learned state connecting the current rectangle to the one from the preceding frame."
  }
];
