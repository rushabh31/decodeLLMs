export default [
  {
    heading:'Follow one turn through a ViT encoder block',
    ref:'§3.1 · Equations 1–4 · Appendix A',
    page:3,
    text:"Picture the bird as projected patch vectors with learned position vectors already added. At a block’s entrance, normalize each token and project it to a query, key and value. Suppose a tiny query gives a dot product of 2 with a wing key and 1 with a branch key. Scale by √2 and normalize the exponentials. With no other keys in this toy head, the wing supplies about 0.67 of the output mix and the branch supplies 0.33. The key affects the share, and the corresponding value contributes its features at that share. The full model includes all tokens and lets multiple heads form independent mixtures.\n\nAfter joining the heads and projecting the result, the block adds the original token by shortcut. Normalize again, run a two-layer GELU network separately on each token, then add another shortcut. The wing and branch can communicate during attention. After that, the per-token network can transform one patch’s features without any further communication across patches."
  },
  {
    heading:'Change the resolution while preserving the patch rule',
    ref:'§3.2 · Appendix B.1',
    page:4,
    text:"Keep the patch projection trained at 16 × 16 pixels and raise the fine-tuning resolution from 224 to 384 pixels. The old grid has 14 × 14 = 196 patch entries. The larger grid has 24 × 24 = 576. The class token adds one extra in both cases, so a full head’s score matrix grows from 197² = 38,809 entries to 577² = 332,929. The width of a patch embedding stays fixed.\nTo supply the new positions, restore the old patch-position rows to a 14 × 14 grid and interpolate over it. A new grid square between two old positions can inherit a mixture of their vectors. The class token keeps its own position row. Unlike the shared patch projection, this adaptation explicitly treats the positions as a two-dimensional image.\nDuring pretraining the classification head has a hidden layer. For fine-tuning, the paper replaces it with a linear head sized to the target categories."
  },
  {
    heading:'Measure how scale changes the useful model size',
    ref:'§4.1 and §4.3 · Figures 3–4 · Appendix D.1, Table 5',
    page:15,
    text:"Compare the Base and Large models at the same patch size, first after learning from roughly 1.3 million ImageNet images, then from 14 million ImageNet-21k or 303 million JFT images. Larger width and depth create more options for representing a patch, but those options need enough training evidence. The authors remove downstream test overlaps and pretrain using Adam, batches of 4,096 and learning-rate warm-up followed by decay. Table 5 fine-tunes at resolution 384 pixels. Restrict the comparison to the matched patch columns to keep token count and input resolution from explaining differences attributed to size.",
    table:[
      ['Pre-training data','ViT-Base/16 ImageNet top-1','ViT-Large/16 ImageNet top-1'],
      ['ImageNet','77.91%','76.53%'],
      ['ImageNet-21k','83.97%','85.15%'],
      ['JFT-300M','84.15%','87.12%']
    ],
    after:"With the smallest data source, Large loses 1.38 percentage points to Base. With JFT, it leads by 2.97. Figure 4 measures representations in another way. It freezes them and trains a linear classifier from a few labels per class. The controlled settings here differ from the headline Table 2 evaluation."
  },
  {
    heading:'Compare pure, hybrid, and convolutional models',
    ref:'§4.2 and §4.4 · Tables 1–2 · Figure 5',
    page:7,
    text:"On the raw patch grid, attention can link a wing patch to the beak in one block. A convolution has a small neighborhood and shares its operation over locations, so information moves farther as more layers run. The hybrid model puts a ResNet first and gives the Transformer a shorter grid of feature patches. The pure models range from ViT-Base at 12 layers and 86 million parameters to ViT-Huge at 32 layers and 632 million. Finer patches add tokens at fixed depth.\n\nFigure 5 compares compute to reach the same average score over five transfer tasks. The pure ViTs often need roughly one half to one quarter of the pretraining compute of the compared ResNets in that setup. The hybrid has a slight edge at small budgets, and its edge disappears at larger settings. Learning relationships directly with attention and first building in a local convolution can trade places as the available training budget changes."
  },
  {
    heading:'Inspect what the model learned about flat images',
    ref:'§4.5 · Figures 6–7 · Appendix D.3–D.4',
    page:8,
    text:"Flatten a patch grid and give it learned one-dimensional positional embeddings. Nearby patches often end up with similar vectors, and the study also finds row and column structure emerging. With five labeled examples per class for a linear classifier, standard learned 1-D positions score 0.64206, compared with 0.61382 for no positional features and 0.64001 for a 2-D scheme. Nearby position vectors do not force the attention calculation to favor only near patches. The authors measure attention distances separately. Some early heads use local areas, others reach far, and mean distance tends to increase with depth.\n\nThe class token has a learned route to collect clues from the patch outputs. An average pools the final patch states equally by design. With tuned learning rates, the average performs about as well in Appendix D.3. The two readouts can use different clues even when the overall accuracy is comparable."
  }
];
