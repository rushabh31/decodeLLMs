export default [
  {
    heading:'Follow one turn through a ViT encoder block',
    ref:'§3.1 · Equations 1–4 · Appendix A',
    page:3,
    text:`A patch starts as its projected pixels plus a learned position vector. In a block, ViT first normalizes the token vectors. It then makes a **query**, a **key**, and a **value** for each token with learned linear transformations. A query scores how relevant a key is by taking their dot product. Each score is divided by the square root of the key width, and a softmax turns the scores into positive weights that sum to one. The weighted sum adds the values, which carry the information from each patch.

For a two-number query, suppose the dot products for the wing and branch are 2 and 1. Dividing by √2 and applying softmax gives approximately 0.67 and 0.33 if those are the only two keys. Actual ViT includes all tokens and runs multiple attention heads with their own projections. It combines their outputs and adds a shortcut. After another normalization, a two-layer per-token network with a GELU activation transforms the result, again followed by a shortcut. That pairing of global communication and per-token processing repeats in every block.`
  },
  {
    heading:'Change the resolution while preserving the patch rule',
    ref:'§3.2 · Appendix B.1',
    page:4,
    text:`The authors usually fine-tune on higher-resolution images than they used for pre-training. A 224-pixel square with 16-pixel patches has a 14 × 14 grid. A 384-pixel square gives a 24 × 24 grid with the same patch size. The pixel-to-token conversion stays the same, but the longer sequence needs a new set of position vectors.

ViT lays the learned patch positions back out on their original two-dimensional grid and interpolates them across the larger grid. An interpolated position mixes nearby learned vectors. The class token keeps its separate position. Pre-training uses a classification head with a hidden layer. At fine-tuning the authors attach a new linear head sized to the target label set. The rule for adapting positions is one of the few places that the model gives explicit special treatment to two-dimensional image layout.`
  },
  {
    heading:'Measure how scale changes the useful model size',
    ref:'§4.1 and §4.3 · Figures 3–4 · Appendix D.1, Table 5',
    page:15,
    text:`The smallest pre-training dataset in the comparison was standard ImageNet with about 1.3 million images. ImageNet-21k has about 14 million and JFT has about 303 million. The authors removed overlaps with test sets for the downstream tasks. They pre-train with Adam, batches of 4,096 images, and learning-rate warm-up followed by decay. Table 5 compares the models after fine-tuning at 384-pixel resolution. The last two columns below use the same patch size so the comparison tracks model size within each source dataset.`,
    table:[
      ['Pre-training data','ViT-Base/16 ImageNet top-1','ViT-Large/16 ImageNet top-1'],
      ['ImageNet','77.91%','76.53%'],
      ['ImageNet-21k','83.97%','85.15%'],
      ['JFT-300M','84.15%','87.12%']
    ],
    after:'With the smallest data source, the large model loses 1.38 points to the base model. With JFT, it leads by 2.97 points. Figure 4 also freezes model features and fits a new linear classifier with only a few examples per class, which provides a separate view of how representations improve with more pre-training data. These controlled comparison scores use a different resolution and evaluation setup from the headline results in Table 2.'
  },
  {
    heading:'Compare pure, hybrid, and convolutional models',
    ref:'§4.2 and §4.4 · Tables 1–2 · Figure 5',
    page:7,
    text:`A convolution builds in two useful assumptions. It looks at nearby locations and repeats the same operation across the image. ViT still applies the same projection at every patch, but attention can mix any pair of tokens. The hybrid uses a ResNet to compute a smaller grid of image features and treats patches of that grid as Transformer input tokens. The pure models range from ViT-Base with 12 layers and 86 million parameters to ViT-Huge with 32 layers and 632 million parameters. Smaller patch size increases the count of tokens independently of depth.

In the authors’ scaling comparison, pure ViT generally used about two to four times less pre-training compute than the compared ResNets to reach the same average performance across five transfer tasks. Hybrids had a slight edge at small budgets, and the edge disappeared at larger scales. Those findings apply to the trained model families and data regimes in Figure 5. They leave room for both convolution and attention, especially when the data budget is constrained.`
  },
  {
    heading:'Inspect what the model learned about flat images',
    ref:'§4.5 · Figures 6–7 · Appendix D.3–D.4',
    page:8,
    text:`Learned position vectors often became more similar for nearby patches, and the authors saw row and column structure emerge. In a five-shot experiment, which gives a linear classifier five labeled examples per class, a standard learned 1-D position embedding scored 0.64206, versus 0.61382 with no positional embedding. A 2-D scheme scored 0.64001. A simple learned position scheme was useful in this setting, with little gain from supplying more explicit 2-D structure.

The authors also measured the average spatial distance reached by attention heads. Some low-layer heads stayed local, and others looked across much of the image. They found that average distance tended to grow with depth. These measurements show that the model uses both local and distant context. Appendix D.3 finds that averaging all patch vectors can work about as well as a class token after changing the learning rate, so the class token is a useful implementation choice rather than a requirement for patch-based recognition.`
  }
];
