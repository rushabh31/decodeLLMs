export default [
  {
    heading:'Where the single-pass detector gets its features',
    ref:'§2.1–2.2 · Figure 3',
    page:3,
    text:`The standard network uses 24 convolutional layers followed by two fully connected layers. The 1 × 1 convolutions reduce the number of channels before more expensive 3 × 3 layers. The authors first train the first 20 convolutional layers for ImageNet classification at 224 × 224. They then add randomly initialized detection layers and use 448 × 448 inputs to keep more detail for box placement. Fast YOLO uses nine convolutional layers and fewer filters.

A single forward pass outputs all the cells’ predictions. The network reads the entire image and learns the features and detection outputs together. By comparison, a proposal-based design first identifies promising regions and then scores or refines the regions. YOLO’s fixed output grid makes its test-time computation predictable, while limiting how many objects can be assigned to one cell.`
  },
  {
    heading:'Decode all thirty numbers in each cell',
    ref:'§2 · Figure 2',
    page:2,
    text:`Each of seven rows has seven cells. The two predicted boxes in a cell each receive five numbers, their x and y center offsets, width and height, and confidence. The same cell adds 20 conditional class scores for PASCAL VOC, giving 2 × 5 + 20 = 30 outputs per cell and 1,470 numbers across the grid. Those numbers describe 98 raw boxes.

Say a bicycle is centered at (0.5, 0.5) within zero-indexed cell column 3 and row 3. With an image width and height of 448, each cell spans 64 pixels. The predicted center is (3 × 64 + 0.5 × 64, 3 × 64 + 0.5 × 64) = (224, 224). A normalized width of 0.25 is 112 pixels across, so the box extends from x = 168 to x = 280 and crosses both cell boundaries. The cell’s class scores are shared across its two boxes, but each box confidence adjusts its class-specific scores individually.`
  },
  {
    heading:'Learn from the winning box and lightly penalize empty boxes',
    ref:'§2.2 · Equation 3',
    page:4,
    text:`A labeled bicycle belongs to the cell containing its center. Within that cell, the candidate with the highest current IoU with the labeled rectangle becomes responsible. Only the winning box gets coordinate error for that object. The object’s cell also gets a class loss. For the responsible box, confidence is trained toward the box’s overlap with the labeled object. Confidence targets for boxes without assigned objects are zero.

The loss adds squared errors. Coordinate errors receive weight 5 and confidence errors for boxes without assigned objects receive weight 0.5. This stops empty boxes from dominating the training signal. The size terms compare square roots of normalized width and height. In a toy comparison, a width error of 0.04 from 0.04 to 0.08 yields a squared error of about 0.0069 when comparing the square roots. The same absolute change from 0.64 to 0.68 gives about 0.00061. The loss penalizes the small object’s width mistake more, though the full loss is still an approximation to the detection metric.`
  },
  {
    heading:'Count what went wrong at a fixed cutoff',
    ref:'§4.2 · Figure 4',
    page:6,
    text:`For each class, the authors examined the top N scores, where N is the number of labeled objects of that class. They separated a box that names the right class and lands near the object from a box that mostly lands on background. In their analysis, a localization error has the correct class but an IoU between 0.1 and 0.5. A background error has IoU below 0.1 with any labeled object.`,
    table:[
      ['Outcome among top detections','Fast R-CNN','YOLO'],
      ['Correct','71.6%','65.5%'],
      ['Localization error','8.6%','19.0%'],
      ['Similar class error','4.3%','6.75%'],
      ['Other class error','1.9%','4.0%'],
      ['Background error','13.6%','4.75%']
    ],
    after:'These are proportions within the selected top detections, averaged over 20 classes. Mean average precision considers score rankings and recall across thresholds, so the percentages do not equal the mAP figures. The 19.0% localization share explains how YOLO could make fewer false alarms on background while still trailing a slower detector on accuracy.'
  },
  {
    heading:'Combine complementary detectors and test outside photos',
    ref:'§4.3–4.5 · Tables 2–3 · Figure 5',
    page:6,
    text:`YOLO’s low background error suggested a way to help Fast R-CNN. The authors boosted a Fast R-CNN box when YOLO predicted a similar box, using the YOLO score and the boxes’ overlap. In Table 2, the strongest Fast R-CNN variant scored 71.8 mAP on VOC 2007 and reached 75.0 with YOLO. Pairing it with smaller Fast R-CNN variants gave gains of 0.3 to 0.6 points instead. The combination runs both networks, so it largely gives up YOLO’s speed advantage. On VOC 2012, YOLO alone reached 57.9 mAP and the combination reached 70.7.

The paper also checks person detection in artwork. In Figure 5, YOLO reaches 53.3 AP on Picasso images and 45 on People-Art. R-CNN reaches 10.4 and 26, respectively. This is evidence about transfer for one category on particular artwork datasets. The paper also documents limits on crowded small objects, unfamiliar object proportions, and box placement. The webcam demonstration processes frames individually, with no learned tracking state linking a bicycle across frames.`
  }
];
