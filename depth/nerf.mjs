export default [
  {
    heading:'One position, different looks',
    ref:'§3 · Figures 2–3 · Appendix A, Figure 7',
    page:5,
    text:`The field takes a 3D location x and a two-angle viewing direction, implemented as a Cartesian unit vector d. Its location branch passes position features through eight fully connected layers with 256 channels and ReLU activations. A shortcut concatenates the encoded position back into the middle of the network. The branch outputs a nonnegative density σ and a feature vector. Only then does a color branch combine those features with the encoded direction and produce RGB values between zero and one.

This split lets a fixed mug rim hold a stable place in the scene even when it reflects a bright light into only one camera. Figure 3 shows this behavior at two fixed locations in a ship scene. Density is shared between views, while the same point may give a different color to each ray. The field is fitted to the appearances seen in the input photos under their lighting. It has no explicit editable light or material model.`
  },
  {
    heading:'Derive the color weights along a camera ray',
    ref:'§4 · Equations 1–3',
    page:6,
    text:`A camera ray starts at the camera center and moves along the direction that corresponds to one pixel. The paper splits the allowed distance between near and far bounds into bins and takes one random sample in each bin. Jittering the samples gives the continuous network training queries at varied positions. Each sample represents an interval of length δ before the next sample.

A sample with density σ receives opacity 1 − exp(−σδ). Its actual weight is that opacity multiplied by the transmittance left by earlier samples. In a toy unit-length interval, density ln 2 gives opacity 0.5. If the next sample has opacity 0.75, its weight is 0.5 × 0.75 = 0.375 because the first sample consumed half the ray. The remaining transmittance is 0.125. If the two samples have red values 0.2 and 0.8, they contribute 0.5 × 0.2 + 0.375 × 0.8 = 0.4 before any background color. This sum approximates continuous volume rendering with differentiable operations.`
  },
  {
    heading:'Give the network coordinates at several scales',
    ref:'§5.1 · Equation 4 · Figure 4',
    page:7,
    text:`Two coordinates a millimeter apart can lie on opposite sides of a sharp painted stripe. A network fed bare coordinates tended to learn smoother variation and blur such details. The authors map each normalized coordinate p to pairs of sine and cosine features with angles πp, 2πp, 4πp, and so on. The slow waves change across broad stretches. The faster waves give the same network inputs that change even at nearby positions.

The model uses ten frequency bands for each of the three position coordinates and four for each component of viewing direction. The mapping is fixed and the network learns how to use its features. Figure 4 shows the oversmoothed result when this mapping is removed and the lost highlight when view-dependent color is removed. The two design choices improve different aspects of the output.`
  },
  {
    heading:'Train both passes, then render with the fine pass',
    ref:'§5.2–5.3 · Equations 5–6',
    page:9,
    text:`The coarse network first evaluates 64 samples per ray. Divide each sample’s weight by the sum of the coarse weights to build a probability distribution along the ray. For example, coarse weights 0.10, 0.30, and 0.10 normalize to 0.20, 0.60, and 0.20. The middle region will receive about three times as many additional samples as either side. The fine network evaluates those 64 locations and 128 additional locations and blends their colors together on the denser sample grid.

Training selects 4,096 pixel rays per step across the input views. It minimizes squared RGB differences for the coarse and fine pictures against the same photograph. The coarse copy needs its own loss to learn useful sampling weights even though final images use the fine rendering. Each scene requires camera poses, camera intrinsics such as focal length, and near and far bounds. The synthetic experiments supplied those values directly. The real-image experiments estimated them with COLMAP, which recovers camera geometry from matching features across photographs.`
  },
  {
    heading:'Check what each component contributed',
    ref:'§6.4 · Table 2',
    page:14,
    text:`The authors changed one component at a time for the eight realistic synthetic scenes. All rows shown here use the same 100 input views except the 25-view row. PSNR summarizes pixel error on a logarithmic scale and is higher when error is lower. SSIM measures similarity of local image structures. LPIPS compares learned visual features and is better when lower.`,
    table:[
      ['Variant','PSNR ↑','SSIM ↑','LPIPS ↓'],
      ['Complete model','31.01','0.947','0.081'],
      ['No position encoding','28.77','0.924','0.108'],
      ['No view dependence','27.66','0.925','0.117'],
      ['No hierarchical sampling','30.06','0.938','0.109'],
      ['Only 25 input images','27.78','0.925','0.107']
    ],
    after:'Removing view dependence had the largest PSNR cost among these single component changes. The sampling ablation uses 256 samples in one pass, whereas the complete model uses 64 coarse and 192 fine evaluations, also 256 evaluations per ray. Their different placement helps explain why the two-pass model improves over a flat allocation.'
  },
  {
    heading:'Understand which views the test actually holds out',
    ref:'§6.1–6.3 · Table 1 · Appendix A',
    page:10,
    text:`The synthetic experiments include simple diffuse objects and more realistic scenes with reflections. The realistic set reserves 200 of 300 rendered photographs per scene, while the real handheld set holds out one eighth of 20 to 62 images per scene. The real captures mostly face in one direction. Results on those scenes test plausible new views near the captured viewpoints. They cannot establish that the field recovers unseen surfaces from arbitrary angles.`,
    table:[
      ['Real forward-facing scenes','PSNR ↑','SSIM ↑','LPIPS ↓'],
      ['SRN','22.84','0.668','0.378'],
      ['LLFF','24.13','0.798','0.212'],
      ['NeRF','26.50','0.811','0.250']
    ],
    after:`NeRF led LLFF in PSNR and SSIM, while LLFF led on LPIPS. The authors reported that the original implementation typically needed 100,000 to 300,000 training iterations, roughly one to two days per scene on a V100. Once trained, its network weights took about 5 MB. Appendix A estimates roughly 30 seconds to render a frame on that GPU. Small storage and fast rendering are different properties here.`
  }
];
