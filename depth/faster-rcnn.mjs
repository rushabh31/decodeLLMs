export default [
  {
    heading:'Move proposals onto the detector’s feature grid',
    ref:'§3 · Figure 2',page:3,
    text:`Selective Search groups regions of the input image before the convolutional detector looks inside them. Its proposals become the expensive step once Fast R-CNN can share the convolutions within an image. The Region Proposal Network instead reads the same feature grid as the detector. This removes the need to compute proposals with a separate image-processing system.

The RPN slides a 3 × 3 window over the last shared feature map. It projects the window to a short feature vector, with 512 dimensions for VGG-16 and 256 for ZF. Two sibling 1 × 1 layers then predict object/background scores and rectangle corrections. With nine anchors, each location produces 18 classification outputs and 36 regression outputs. Every sliding window uses the same weights. The resulting proposal head can shift its output with the input, up to the stride of the backbone and image boundaries.`
  },
  {
    heading:'Compare three ways to cover size and shape',
    ref:'§3.1.1 · Figure 1 · Table 8',page:4,
    text:`Older systems made an image pyramid and recomputed features after resizing the image, or ran a bank of differently sized filters. The RPN keeps one image scale and one filter size. It generates proposals from a pyramid of reference boxes placed at each feature location. The default anchors use areas of 128², 256² and 512² pixels and aspect ratios 1:1, 1:2 and 2:1. A typical 60 × 40 map therefore starts with 21,600 references.

Table 8 compares anchor layouts while keeping VGG-16 and the VOC 2007 training split fixed. A single square reference at one scale scores worse than varied scales. Adding aspect ratios to the three-scale variant makes only a small difference on that test set. The authors retain both degrees of freedom to give the system more flexibility.`,
    table:[['Anchor configuration','VOC 2007 test mAP'],['128², one square ratio','65.8'],['256², one square ratio','66.7'],['Three scales, one square ratio','69.8'],['Three scales, three ratios','69.9']]
  },
  {
    heading:'Write the anchor loss and decode one proposal',
    ref:'§3.1.2–3.1.3 · Figure 3 · Equations 1–2',page:5,
    text:`Positive labels go to the best-overlap anchor or anchors for each ground-truth box and to any anchor with IoU above 0.7. The best-match rule gives an object a match even if no anchor reaches 0.7. A non-positive anchor with overlap below 0.3 for all objects is negative. The rest are ignored. Each RPN batch samples 256 anchors from one image with at most half positives when enough are available.

The classification term is a binary log loss. A positive-only smooth-L1 regression term compares the four offsets to those of the ground-truth box. Smooth L1 behaves quadratically around zero and linearly for large errors. Equation 1 normalizes classification by the sampled batch and regression by the number of anchor locations, and sets the regression multiplier λ to 10 by default. For the center, tx = (x − xa) / wa. For the width, tw = ln(w / wa). An 80-pixel anchor and offsets tx = 0.25 and tw = ln(1.25) therefore move the center 20 pixels and produce a 100-pixel box. The other axis follows the same idea.

Crossing the boundary is handled differently in training and use. The original RPN leaves cross-boundary anchors out of the training loss. At test time it still evaluates the complete image and clips proposals to the boundary.`
  },
  {
    heading:'Bring the two stages onto a common backbone',
    ref:'§3.2–3.3 · 4-step alternating training',page:6,
    text:`The authors first train an RPN from an ImageNet model. Then they train a separate detector on that RPN’s proposals. The detector’s learned convolutional layers now initialize a new shared RPN. With those layers fixed, the third step updates only the RPN-specific layers. The fourth step keeps the shared layers fixed and fine-tunes detector-specific layers. Both heads now use the same convolutional weights.

They also describe approximate joint training, which adds gradients from both heads into the shared backbone while treating proposal coordinates as fixed in the detector’s backward pass. It produced similar results in their experiments and reduced training time by about 25–50%. A fully joint solver would differentiate the region feature operation with respect to those coordinates. That extension is described as beyond this paper’s scope.`
  },
  {
    heading:'Determine whether the shortlist still reaches the objects',
    ref:'§4.1 · Figure 4 · Tables 2 and 10',page:10,
    text:`The proposal recall curve counts a labeled object as found if at least one of the top candidates overlaps it more than a chosen IoU threshold. Raising the threshold makes the test stricter. Figure 4 compares 300, 1,000 and 2,000 proposals per image. The RPN retains useful recall as the list shrinks to 300, while Selective Search and EdgeBoxes deteriorate faster. Recall diagnoses coverage, and does not measure whether the final class predictions are accurate.

Table 2 switches off individual RPN heads at test time with the same Selective Search-trained ZF detector. With 300 proposals the normal RPN reaches 56.8 mAP. Without ranking and its suppression step, randomly sampled proposals reach 51.4. Without box regression, the untouched anchors reach 52.1. In the separate Table 10 experiment their two-stage unshared ZF system reaches 58.7 mAP with 300 proposals, versus 53.8 for the authors’ single-scale dense imitation with roughly 20,000 boxes.`
  },
  {
    heading:'Separate speed, dataset scale and detection accuracy',
    ref:'§4.1–4.3 · Figures 5–6 · Tables 5 and 11',page:8,
    text:`In Table 5 the VGG-16 shared RPN pipeline spends 141 ms on convolutions, 10 ms on proposals and 47 ms on region-wide operations. Selective Search alone takes about 1,510 ms on a CPU. The RPN comparison also uses fewer regions, so both proposal generation and per-region computation change.

On VOC 2007, the shared VGG-16 variant reaches 69.9 mAP using 2007 trainval and 73.2 with additional VOC 2012 trainval. Figure 5 shows selected detections rather than a representative random sample. On COCO test-dev with COCO train only, Table 11 reports 42.1 mAP at IoU 0.5 and 21.5 averaged over thresholds 0.50–0.95 for Faster R-CNN. The authors’ Fast R-CNN baseline reaches 39.3 and 19.3. COCO’s stricter averaged metric rewards precise rectangles. Figure 6 shows labeled outputs from that harder dataset.

The authors also transfer from COCO to PASCAL, reaching 78.8 on VOC 2007 and 75.9 on VOC 2012 with the indicated additional VOC training data. This demonstrates the benefit of the larger training source within their recipe. It does not isolate system architecture from the amount and quality of supervision.`,
    table:[['COCO test-dev, train only','AP at IoU 0.50','Mean AP over IoU 0.50–0.95'],['Fast R-CNN, Selective Search','39.3','19.3'],['Faster R-CNN, 300 RPN proposals','42.1','21.5']]
  }
];
