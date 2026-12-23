export default [
  {
    heading:'One position, different looks',
    ref:'§3 · Figures 2–3 · Appendix A, Figure 7',
    page:5,
    text:"Ask the field about one fixed point on a polished mug rim. A camera to the left catches a glint, while one to the right sees darker metal. NeRF gives both queries the same location branch. Eight fully connected ReLU layers of width 256 process the encoded coordinates, with a shortcut concatenating the position features back into the middle. This branch supplies a nonnegative density σ and a feature vector. Density governs how much of the ray’s remaining light can be taken up at that location.\n\nOnly the color branch reads the encoded viewing direction, implemented as a Cartesian unit vector. It combines the direction with the position features and supplies RGB between zero and one. Figure 3 illustrates the effect for fixed locations on a ship and water. The mug rim can therefore occupy the same place while sending different colors to different cameras. The field’s continuous coordinates allow queries between the training rays, and the colors describe the lighting captured in the photos rather than a separately modeled light source or material."
  },
  {
    heading:'Derive the color weights along a camera ray',
    ref:'§4 · Equations 1–3',
    page:6,
    text:"From the camera center, trace the ray through one image pixel between its near and far bounds. Divide the distance into intervals and draw a sample within each one. Sampling at different positions exposes a continuous field to varied training queries. For an interval of length δ and density σ, opacity is 1 − exp(−σδ). With δ = 1 and σ = ln 2, that becomes 1 − ½ = 0.5. Lengthening the interval at the same density makes the opacity higher.\nIn a second invented ray, assign this first sample red value 0.2. It contributes 0.5 × 0.2 = 0.1. A rear sample of opacity 0.75 and red 0.8 uses 0.75 × 0.5 = 0.375 of the total weight, contributing 0.30. The sum is 0.40 in red. With transmittance 0.125 left, add that fraction of the background’s red if a background is specified. Repeat the same weighting separately for green and blue. This differentiable sum approximates the continuous volume rendering integral."
  },
  {
    heading:'Give the network coordinates at several scales',
    ref:'§5.1 · Equation 4 · Figure 4',
    page:7,
    text:"Move a query just across a sharp stripe in the rim. Bare coordinate values change by only a little, and the network tended to learn smooth colors. The positional encoding gives one coordinate p the sin and cos of πp, 2πp, 4πp and so on. A small step can leave the first pair almost unchanged while moving far through the phase of a faster pair. Where sine is near its flat peak, cosine carries more of the local change. Both are available at every frequency.\n\nThe model uses ten bands for three position coordinates and four bands for each viewing-direction component. The encoding stays fixed while the learned layers use it to reconstruct the stripe. Figure 4 shows blur after removing the coordinate encoding and a lost view-dependent reflection after removing direction from the color branch. The comparisons diagnose different losses of detail."
  },
  {
    heading:'Train both passes, then render with the fine pass',
    ref:'§5.2–5.3 · Equations 5–6',
    page:9,
    text:"Run the coarse network at 64 locations on a ray. If three toy intervals get weights 0.10, 0.30 and 0.10, divide them by their sum 0.50 to get 0.20, 0.60 and 0.20. Over repeated draws the middle receives three times as many additional samples as either side. The fine network evaluates the original 64 points and 128 new ones on this guided grid. It makes the final color blend from all 192.\n\nFor each training step, choose 4,096 rays from image pixels across the training views. Both the coarse and fine renderings have squared-error losses against those same pixel colors. The coarse loss helps the first pass learn where more points are useful, even though the fine network produces the final image. Each scene needs camera poses, focal properties and near/far bounds. Synthetic data supply the camera information, and for the real scenes COLMAP estimates geometry by matching features across the source photographs."
  },
  {
    heading:'Check what each component contributed',
    ref:'§6.4 · Table 2',
    page:14,
    text:"Compare how well a held-out view matches after taking direction out of the color branch, then compare the effect of dropping positional encoding. A misplaced glint and a blurry silhouette raise different kinds of error. PSNR measures pixel error on a logarithmic scale, SSIM compares local image structure, and LPIPS compares learned perceptual features. Higher PSNR and SSIM and lower LPIPS are better. The eight realistic synthetic scenes in Table 2 give paired comparisons across these figures. The row with 25 rather than 100 views changes training evidence, while preserving the ability to represent features that visible rays constrain.",
    table:[
      ['Variant','PSNR ↑','SSIM ↑','LPIPS ↓'],
      ['Complete model','31.01','0.947','0.081'],
      ['No position encoding','28.77','0.924','0.108'],
      ['No view dependence','27.66','0.925','0.117'],
      ['No hierarchical sampling','30.06','0.938','0.109'],
      ['Only 25 input images','27.78','0.925','0.107']
    ],
    after:"Removing view dependence has the largest PSNR cost among these single-component changes. The one-pass sampling ablation uses 256 evaluations. The full model uses 64 coarse and 192 fine evaluations. Both spend 256 evaluations along each ray, with a different allocation of points."
  },
  {
    heading:'Understand which views the test actually holds out',
    ref:'§6.1–6.3 · Table 1 · Appendix A',
    page:10,
    text:"A synthetic scene gives an exact camera pose and an image to compare at that pose. The realistic synthetic set reserves 200 of 300 views per scene for evaluation. The handheld scenes instead hold out one eighth of 20 to 62 images, mostly looking in a common forward direction. COLMAP pose error can make two rays that should meet at one surface miss one another. And placing a camera behind an object may expose a region none of the source photographs show. A held-out image near the observed angles tests interpolation of visible structure more directly than a plausibly generated image from an arbitrary vantage.",
    table:[
      ['Real forward-facing scenes','PSNR ↑','SSIM ↑','LPIPS ↓'],
      ['SRN','22.84','0.668','0.378'],
      ['LLFF','24.13','0.798','0.212'],
      ['NeRF','26.50','0.811','0.250']
    ],
    after:"On the real scenes NeRF led LLFF on PSNR and SSIM, and LLFF led on LPIPS. Training the original implementation took roughly one to two days per scene on a V100 at 100,000 to 300,000 iterations. The weights then occupied about 5 MB. Appendix A estimates about 30 seconds to render one model frame on that GPU."
  }
];
