export default [
  {
    heading:'Move proposals onto the detector’s feature grid',
    ref:'§3 · Figure 2',page:3,
    text:"Give a bicycle image to Selective Search and it proposes groups of pixels before the convolutional detector classifies any region. That separate image processing was a large expense. Faster R-CNN’s Region Proposal Network reads the detector’s own last convolutional map. It moves a 3 × 3 feature window across that grid, projecting each window to 512 entries with VGG-16 or 256 with ZF. A feature position corresponds to a region of input pixels, with steps set by the backbone’s stride.\n\nFrom one window, two shared 1 × 1 heads score object versus background and predict the four coordinates needed to adjust each anchor. Nine anchors therefore give 18 classification outputs and 36 regression outputs at every feature location. The same heads repeat across the map. A shortlist of their boxes then tells the second stage where to pool the already computed feature grid."
  },
  {
    heading:'Compare three ways to cover size and shape',
    ref:'§3.1.1 · Figure 1 · Table 8',page:4,
    text:"To cover a distant and a close bicycle, an image pyramid can resize the input and recompute the feature maps several times. A filter pyramid changes the size of the operation on a single map. The RPN instead lays nine reference rectangles at the same center, combining areas 128², 256² and 512² pixels with aspect ratios 1:1, 1:2 and 2:1. At every feature location the same learned window predicts adjustments to those different anchors. A 60 × 40 map has 2,400 centers, or 21,600 initial rectangles.\n\nTable 8 holds VGG-16 and the VOC 2007 training split fixed while testing sets of anchors. Several scales help relative to one fixed square, and adding the aspect ratios gives a smaller change in this test. Extra reference shapes add head outputs without repeating the backbone convolution.",
    table:[['Anchor configuration','VOC 2007 test mAP'],['128², one square ratio','65.8'],['256², one square ratio','66.7'],['Three scales, one square ratio','69.8'],['Three scales, three ratios','69.9']]
  },
  {
    heading:'Write the anchor loss and decode one proposal',
    ref:'§3.1.2–3.1.3 · Figure 3 · Equations 1–2',page:5,
    text:"A positive anchor either has the greatest IoU for a labeled box or exceeds the 0.7 cutoff for a box. An anchor below 0.3 for every object is negative if it is not already positive. Other anchors are ignored. From one image the RPN samples 256 usable anchors, with up to half positive if enough are available.\nThe binary classification term learns objectness from both classes. Only positives contribute coordinate targets to the smooth-L1 regression term, which is quadratic near zero and linear far from it. Equation 1 divides the classification sum by the sample count and the regression sum by the count of anchor locations, with λ = 10 by default. A clearly negative anchor has no target rectangle to regress toward, and an ignored anchor contributes neither loss.\nLet the 80-pixel anchor have center xₐ. The offset tₓ = 0.25 decodes to xₐ + 0.25 × 80 = xₐ + 20 pixels. Width decodes as 80 × exp(tw), giving 100 pixels at tw = ln(1.25). The other axis uses the anchor’s height. Training ignores anchors that extend across the image boundary. At inference the system evaluates the full grid and clips proposals to the image bounds."
  },
  {
    heading:'Bring the two stages onto a common backbone',
    ref:'§3.2–3.3 · 4-step alternating training',page:6,
    text:"First train a proposal network from an ImageNet initialization, and train a separate detector on its proposal boxes. The detector’s convolutional weights then become the shared backbone. Reinitialize the RPN with that backbone, fix it, and train the RPN’s own layers. Finally, use its new proposals to fine-tune the detector’s own layers while keeping the same feature weights fixed. The two heads can now use the same map.\n\nApproximate joint training instead adds gradients from both tasks to the backbone as it trains. It treats the proposed box coordinates as fixed when backpropagating the detector loss, so that gradient affects shared features and the detector without differentiating where the RoI was pooled. The paper reports similar results and 25%–50% shorter training in its experiments. A fully joint solution would also differentiate the region extraction with respect to those coordinates."
  },
  {
    heading:'Determine whether the shortlist still reaches the objects',
    ref:'§4.1 · Figure 4 · Tables 2 and 10',page:10,
    text:"A detector can only label a bicycle whose region appears in its shortlist. At an IoU cutoff, proposal recall counts that labeled object if at least one retained box overlaps it enough. Figure 4 compares 300, 1,000 and 2,000 proposals. RPN keeps stronger coverage as the list falls to 300, while Selective Search and EdgeBoxes drop faster. When a proposal exists and the name is wrong, the coverage check has still succeeded.\n\nIn Table 2, the same Selective Search-trained ZF detector uses 300 normal RPN proposals for 56.8 mAP. Dropping ranking and suppression and sampling them randomly gives 51.4. Keeping unregressed reference anchors gives 52.1. Table 10 asks a different question about the value of the two-stage pipeline itself. Its unshared ZF implementation gives 58.7 mAP from 300 proposals versus 53.8 for the single-scale dense imitation using about 20,000 boxes."
  },
  {
    heading:'Separate speed, dataset scale and detection accuracy',
    ref:'§4.1–4.3 · Figures 5–6 · Tables 5 and 11',page:8,
    text:"Add the VGG-16 times in Table 5: 141 ms for shared convolutions, 10 for proposals and 47 for region-wide work gives 198 ms. Selective Search takes roughly 1,510 ms for CPU proposals alone in that comparison. Both the work of generating boxes and the number of boxes reaching the detector contribute to the pipeline change.\n\nOn VOC 2007, VGG-16 with the shared RPN reaches 69.9 mAP on 2007 trainval and 73.2 with 2012 trainval added. COCO-trained Faster R-CNN gives 42.1 test-dev mAP at 0.50 IoU and 21.5 for the average from 0.50 to 0.95, against 39.3 and 19.3 for the paper’s Fast R-CNN baseline. A freely placed box may pass at 0.50 and fail the tighter thresholds. With additional COCO training and the indicated VOC data, transfer results reach 78.8 on VOC 2007 and 75.9 on VOC 2012. The example detections in Figures 5 and 6 show selected outputs, while the measured comparisons include the labeled datasets as specified.",
    table:[['COCO test-dev, train only','AP at IoU 0.50','Mean AP over IoU 0.50–0.95'],['Fast R-CNN, Selective Search','39.3','19.3'],['Faster R-CNN, 300 RPN proposals','42.1','21.5']]
  }
];
