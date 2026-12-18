export default [
  {
    heading:'Why did the deeper plain network train worse?',
    ref:'§1 · Figure 1 · §4.1 · Figure 4',
    page:5,
    text:`A model could add layers that simply copy their input and reproduce an existing solution. That makes the worse training error of a deeper plain network surprising. Figure 4 shows it directly on ImageNet, with 1.28 million training images and 50,000 validation images. The 34-layer plain network keeps making more mistakes on the training images than the 18-layer plain model. With residual shortcuts, the 34-layer network gets below the 18-layer one. These are the optimization results that motivated the architecture.

The authors checked a possible explanation. Their plain networks used batch normalization, which rescales activations using batch statistics, and they measured healthy backward gradient norms. Training a plain network for three times longer still left the degradation. These experiments narrow the explanation, but do not establish a single cause for every deep network.`,
    after:'Read Figure 4 and Table 2 using their respective evaluation protocols. Figure 4 plots validation error on center crops during training. Table 2 reports the final validation comparison using ten crops per image.'
  },
  {
    heading:'What does a shortcut contribute during backpropagation?',
    ref:'§3.1–3.2 · Equations 1–2 · Figure 2',
    page:3,
    text:`Let F(x) be the change computed by the learned path. Before the last ReLU, the output is x + F(x). If a spoke feature of 4 needs to become 4.2, the branch can learn +0.2. Each stacked block starts with the same way to preserve a useful value.

There is a corresponding effect in the backward calculation. For a scalar before the final ReLU, the slope of x + F(x) with respect to x is 1 + F′(x). The 1 comes from the shortcut. If F′(x) is 0.2 and the loss sends back a slope of 0.5 through an active ReLU, the slope reaching x is 1.2 × 0.5 = 0.6. A negative pre-activation can still make ReLU block the gradient. And a projection contributes its own linear weights in place of the identity. This local calculation explains the extra route for feedback without guaranteeing gradients of any particular size in the full network.`
  },
  {
    heading:'Follow the feature map through the image network',
    ref:'§3.3–3.4 · Figure 3 · Table 1',
    page:4,
    text:`At the beginning, a 7 × 7 convolution and a pooling step reduce image resolution. The residual stages in the 34-layer ImageNet network have feature grids of 56, 28, 14 and 7 cells per side. As the grid shrinks, channel counts grow from 64 through 128 and 256 to 512. Just before predicting a label, the network averages each final channel across its grid and uses the resulting numbers to score 1,000 ImageNet classes.

To halve the map, the first convolution at a new stage takes steps of two positions. The shortcut takes matching steps. In the toy grid, a stride of two keeps every other row and column, so 16 locations become four. This spatial change is separate from mixing or padding channels at each retained position. Option A pads the added channels with zeros. Option B learns a projection only when the shape expands, and option C uses a projection on every shortcut. At 34 layers these options give 25.03%, 24.52%, and 24.19% top-1 validation error, respectively. The authors kept B for their deeper bottlenecks, preserving cheap identity shortcuts wherever possible.

The experiments use stochastic gradient descent over batches of 256, momentum, and batch normalization after each convolution. Training images are resized and randomly cropped or flipped. These details matter for reproducing the comparison between matched plain and residual architectures.`
  },
  {
    heading:'Make room for more layers with a bottleneck',
    ref:'§4.1 · Figure 5 · Tables 1 and 3',
    page:6,
    text:`A 1 × 1 convolution mixes channels at each location, while a 3 × 3 convolution also looks at neighbors. The deep ImageNet models use a **bottleneck** that first mixes 256 channels down to 64, processes those 64 channels with a 3 × 3 convolution, then restores 256 channels with another 1 × 1 convolution. The shortcut preserves all 256 input channels when the block keeps the same shape.

The expensive spatial operation runs at the narrow width. A 3 × 3 layer from 64 to 64 channels needs 9 × 64 × 64 = 36,864 multiplications at one output location. At 256 to 256 it would need 589,824, sixteen times as many. That calculation isolates the middle layer. The whole bottleneck also pays for both channel mixes.`,
    table:[
      ['ImageNet model','Billions of multiply-adds','Top-1 error','Top-5 error'],
      ['ResNet-34 B','3.6','24.52%','7.46%'],
      ['ResNet-50','3.8','22.85%','6.71%'],
      ['ResNet-101','7.6','21.75%','6.05%'],
      ['ResNet-152','11.3','21.43%','5.71%']
    ],
    after:'The errors here use Table 3’s 10-crop validation protocol. Top-5 error asks whether the correct label is absent from the five highest-scoring guesses. Table 4 uses a separate single-model evaluation with additional test-time processing and reports 4.49% top-5 validation error for the 152-layer network. The six-model competition ensemble reached 3.57% on the ImageNet test set in Table 5.'
  },
  {
    heading:'When did an extra thousand layers stop helping?',
    ref:'§4.2 · Table 6 · Figures 6–7',
    page:7,
    text:`CIFAR-10 gave the researchers a smaller second experiment with 50,000 training images and 10,000 test images. The models used thin blocks of 3 × 3 convolutions and identity shortcuts. With 110 layers, training needed a brief warm-up at a lower learning rate. From five runs the authors reported a best error of 6.43% and an average of 6.61% ± 0.16 on the test set. The 1,202-layer model fit the training images, yet test error rose to 7.93%.

That model had 19.4 million parameters on a small dataset. The authors attributed the test gap to overfitting and noted that they used neither dropout nor maxout. In the separate Figure 7 analysis, residual models produced smaller layer responses than plain ones. This supports the idea that the network often learns modest changes, though the measurement is the standard deviation of layer outputs before activation, not a direct measurement of what each block ideally should learn.`
  },
  {
    heading:'Reuse the learned visual features for detection',
    ref:'§4.3 · Tables 7–8 · Appendix A',
    page:8,
    text:`An image classifier guesses a label for a whole image. A detector has to name the objects and draw boxes around them. The paper compared two versions of Faster R-CNN, changing the feature network from VGG-16 to ResNet-101. On VOC 2007, mAP rose from 73.2% to 76.4%. On COCO validation, the stricter metric averaging over box-overlap thresholds from 0.50 to 0.95 rose from 21.2% to 27.2%.

That improvement shows the feature maps transferred beyond the training classification labels. The detection system still included its own proposal and box-prediction machinery. The appendix describes additional changes for the competition entry, so the baseline comparison gives the cleaner view of what happened when the feature network changed.`
  }
];
