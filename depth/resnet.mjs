export default [
  {
    heading:'Why did the deeper plain network train worse?',
    ref:'§1 · Figure 1 · §4.1 · Figure 4',
    page:5,
    text:"A 34-layer network can in principle reuse the useful weights of an 18-layer network and copy inputs through the added layers. So the deeper network’s higher training error needs an explanation. Figure 4 uses matched ImageNet runs with 1.28 million training and 50,000 validation images. The plain 34-layer run remains worse on the images it trains on, while the residual 34-layer run trains to lower error than the residual 18-layer run. The authors call the persistent difficulty of fitting the deeper plain model **degradation**.\n\nOverfitting would show up as a better fit on the training images and worse results on unseen images, a different pattern from the plain training curves. The plain nets already use batch normalization and the observed backward gradients had healthy norms. A three-times-longer training run still showed degradation. These checks support an optimization difficulty for the studied design even though they do not identify a single cause for deep networks generally.",
    after:"In the published Figure 4, thin curves show training and bold curves show validation with center crops at different points during optimization. The redraw here uses solid and dashed traces, respectively. Table 2 reports a final ten-crop validation comparison."
  },
  {
    heading:'What does a shortcut contribute during backpropagation?',
    ref:'§3.1–3.2 · Equations 1–2 · Figure 2',
    page:3,
    text:"Take the same wheel coordinate of 4 as before. The learned branch adds +0.2 at that coordinate, so the preactivation is 4.2. Now ask what happens to loss if the input 4 changes slightly. The shortcut contributes a derivative of 1. If the learned branch has slope +0.2 at this input, the sum’s slope is 1.2. Pass in an output derivative of 0.5 through an active ReLU and the derivative reaching x is 0.6. The forward correction, +0.2, and the learned derivative are different quantities; we gave them the same value for this toy example.\nIf the branch slope is −1, its local effect cancels the shortcut derivative. If the preactivation is negative, ReLU can also block the combined gradient. A shortcut with a projection contributes the projection’s derivative instead of 1. The shortcut creates a direct path in the backward calculation while the combined signal depends on the operations around it."
  },
  {
    heading:'Follow the feature map through the image network',
    ref:'§3.3–3.4 · Figure 3 · Table 1',
    page:4,
    text:"A photo goes through a 7 × 7 convolution and pooling before ResNet-34’s four residual stages. Follow the maps from 56 × 56 with 64 channels down to 28 × 28 with 128, then 14 × 14 with 256 and 7 × 7 with 512. At a stage change the first convolution strides by two and the shortcut uses a matching stride. In the invented 4 × 4 map, retaining every other row and column takes 16 positions down to 4. Both paths also need the same channel count at each retained position before addition. At the end, average each of the 512 channels across its spatial grid and use those values to score 1,000 classes.\n\nOption A pads added shortcut channels with zeros. B learns a projection when the dimensions increase. C projects at every shortcut. Their measured 34-layer top-1 errors were 25.03%, 24.52% and 24.19%. The authors used B in the deeper models, paying for the projection where shape changes. The run settings include 256 images per SGD batch, momentum, batch normalization after convolutions, and training-time resizing, randomized crops and flips."
  },
  {
    heading:'Make room for more layers with a bottleneck',
    ref:'§4.1 · Figure 5 · Tables 1 and 3',
    page:6,
    text:"Suppose one position holds a 256-channel description with responses for wheel texture, nearby edges and more. The first 1 × 1 convolution combines channels at that position into 64 numbers. The 3 × 3 convolution uses these smaller vectors to compare neighbors. A final 1 × 1 returns to 256 channels, so the block can add its result to the shortcut input. When shape is unchanged, the shortcut still carries all 256 channels.\n\nAt one output location, the 3 × 3 layer with 64 input and 64 output channels needs 9 × 64 × 64 = 36,864 multiplications. Doing the same kind of spatial operation at width 256 would need 589,824, sixteen times as many. Both 1 × 1 layers cost additional channel mixing. This calculation isolates why the **bottleneck** keeps the neighborhood comparison narrow while providing a full-width output.",
    table:[
      ['ImageNet model','Billions of multiply-adds','Top-1 error','Top-5 error'],
      ['ResNet-34 B','3.6','24.52%','7.46%'],
      ['ResNet-50','3.8','22.85%','6.71%'],
      ['ResNet-101','7.6','21.75%','6.05%'],
      ['ResNet-152','11.3','21.43%','5.71%']
    ],
    after:"Table 3 uses ten-crop validation. Its top-5 error counts images whose label is missing from the five highest scores. With the additional evaluation processing of Table 4, the single 152-layer model gave 4.49% top-5 validation error. The six-model competition ensemble reached 3.57% on the ImageNet test set in Table 5."
  },
  {
    heading:'When did an extra thousand layers stop helping?',
    ref:'§4.2 · Table 6 · Figures 6–7',
    page:7,
    text:"On CIFAR-10, compare the 110- and 1,202-layer runs against 50,000 training and 10,000 test images. Both use small 3 × 3 blocks and identity shortcuts. The 110-layer model starts with a brief lower-learning-rate warm-up and reports 6.43% best test error and 6.61% ± 0.16 mean over five runs. The 1,202-layer model fits the training images, but its test error is 7.93%. Its 19.4 million parameters can fit this small training set without improving the unseen predictions. The authors attribute the gap to overfitting and report running these models without dropout or maxout.\n\nFigure 7 measures the spread of layer outputs before activation. Residual models tend to show smaller responses than the plain models. A small spread can coexist with a large correction for a few examples, so the trend supports the authors’ picture of modest adjustments without specifying what each function should learn."
  },
  {
    heading:'Reuse the learned visual features for detection',
    ref:'§4.3 · Tables 7–8 · Appendix A',
    page:8,
    text:"A bicycle classifier can learn features for wheel arcs and frame contours. A detector uses those same maps, then a proposal and box-prediction system has to name and locate each object. The authors compared Faster R-CNN with VGG-16 and ResNet-101 feature backbones. VOC 2007 mAP went from 73.2% to 76.4%. On COCO validation, the AP averaged across IoU thresholds from 0.50 to 0.95 went from 21.2% to 27.2%. At the loose end of that range a rough box can get credit. At the tight end the same prediction may fail. This gives a transfer test that needs both category information and precise spatial features. The competition entry also made further changes, so use the comparison where the backbone is the main changed component to judge the effect of those features."
  }
];
