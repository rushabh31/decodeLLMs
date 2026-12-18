export default [
  {
    heading:'Why call it a convolution?',
    ref:'§2.1–2.2 · Equations 3–8',
    page:2,
    text:'On a regular grid, a convolution slides one rule over adjacent pixels. A citation graph has no left or right, and every paper can have a different number of neighbors. The paper starts with a graph Fourier transform. Its basis comes from the **graph Laplacian**, a matrix that encodes how signals differ across linked nodes. Filtering in that basis gives a graph convolution, but finding the basis and using it explicitly is expensive.\n\nThe authors approximate the filter with a polynomial in the Laplacian. One multiplication by the Laplacian reaches a node and its immediate neighbors, so a degree-K polynomial cannot reach farther than K links. They keep the first-order terms, approximate the largest Laplacian eigenvalue by 2 and tie the two coefficients into one. Stacking layers restores a wider field of view while allowing a different learned transformation in each layer.',
    after:'The final simplification adds self-links before recalculating the degrees. Equation 7 would add a self contribution of 1 to an already normalized aggregate. On a regular graph with identical input values of 1, that outputs 2 before the learned transform. Equation 8 outputs 1 in the same example. This is why the authors call it a renormalization step.'
  },
  {
    heading:'What can the network learn from two labels?',
    ref:'§3.1 · Equations 9–10',
    page:4,
    text:'Write the normalized graph as S and the original feature table as X. The two-layer model computes **H = ReLU(SXW₀)** and **Z = softmax(SHW₁)**. Multiplication by S combines neighbors. The W matrices then mix feature columns. ReLU turns negative hidden values to zero, and the final softmax gives a distribution over topics for each paper. The two layers reuse the same S and learn different W matrices.\n\nSuppose the librarian knows Clay belongs to soil science and the model gives that label probability 0.8. Its contribution to the cross-entropy loss is −ln(0.8), about 0.22. If a known optics paper gets probability 0.2 for optics, its loss is about 1.61. The second mistake gives a larger training signal. Sensors has no training label, so it contributes no term of its own. If Sensors is linked to a labeled example, its features can still affect that example’s prediction through S.',
    figure:{
      alt:'Messages can come from both labeled and unlabeled papers while loss is computed only for papers with training labels.',
      h:212,
      draw:(v,g)=>{
        const {text,rect,circle,line,flow}=g;
        let svg=line(28,119,237,119,'#6746ce',3)+flow(259,119,291,119);
        for(const [x,lab,fill,ink] of [[28,'C','#c8f2e6','#00796e'],[80,'R','#e6ddff','#4935a0'],[132,'S','#e6ddff','#4935a0'],[185,'Le','#e6ddff','#4935a0'],[237,'L','#c8f2e6','#00796e']]){
          svg+=circle(x,119,19,fill,ink,2)+text(x,127,lab,21,ink,700);
        }
        svg+=text(132,28,'Graph inputs',23,'#202238',700)+text(365,28,'Predictions',23,'#202238',700)+text(548,28,'Loss terms',23,'#202238',700);
        for(const [i,[word,val,color,fill]] of [['Clay · 0.80','0.22','#00796e','#c8f2e6'],['Sensors','No term','#4935a0','#e6ddff'],['Light · 0.20','1.61','#00796e','#c8f2e6']].entries()){
          const y=50+i*52;
          svg+=rect(298,y,132,39,fill,7)+text(364,y+27,word,23,color,700);
          if(i!==1)svg+=flow(438,y+20,486,y+20,color,2.5)+rect(499,y,95,39,fill,7)+text(547,y+27,val,23,color,700);
          else svg+=text(548,y+26,val,22,'#686982',600);
        }
        return svg;
      },
      note:'Toy training step. C, R, S, Le and L stand for Clay, Roots, Sensors, Lenses and Light. The probabilities are for the known training labels.'
    },
    after:'This setup differs from smoothing the predictions of two linked papers toward each other. The GCN combines their intermediate features and can learn how to use those mixtures for the labeling task.'
  },
  {
    heading:'How did the authors test different kinds of links?',
    ref:'§5.1–5.2 · Table 1',
    page:5,
    text:'Cora, Citeseer and Pubmed use word features and undirected citation edges. The authors train with 20 labels per topic, tune with 500 separate labels and test on 1,000 labeled examples. They tune the citation hyperparameters on Cora and reuse them on the other two. All of the inputs and links are visible when fitting the weights.\n\nNELL is a knowledge graph with directed, typed relations. The authors replace each relation with nodes so the network can operate on undirected edges between entities and relation nodes. A unique one-hot feature identifies each added relation node. On NELL the model receives one labeled example per class. The construction shows how to put relations into the node-feature representation of this GCN.',
    table:[
      ['Dataset','Nodes','Topics or classes','Training labels per class'],
      ['Citeseer','3,327','6','20'],
      ['Cora','2,708','7','20'],
      ['Pubmed','19,717','3','20'],
      ['NELL','65,755','210','1']
    ],
    after:'The NELL graph total includes both entity and relation nodes. The test on an existing graph does not establish accuracy when a new citation graph arrives.'
  },
  {
    heading:'What did the graph and renormalization each add?',
    ref:'§6.1–6.2 · Tables 2–3',
    page:7,
    text:'Table 3 changes how information moves in both layers. The multilayer perceptron uses each paper’s own features. The first-order variant adds a learned transform of neighbors’ features to a separate transform of the paper’s own features. The renormalized GCN combines the self-connection and edges first and scales both with the new degrees. These comparisons ask what changes when the feature-mixing network gets different graph information.',
    table:[
      ['Propagation rule','Citeseer','Cora','Pubmed'],
      ['Own features only','46.5%','55.1%','71.4%'],
      ['First-order, two weight matrices','68.3%','80.0%','77.5%'],
      ['Renormalized GCN','70.3%','81.5%','79.0%']
    ],
    after:'The table reports mean accuracy across 100 weight initializations. Table 2 separately varies the split. NELL went from 66.0% on the fixed split to 58.4% ± 1.7 percentage points across ten random splits, where the paper gives the standard error. The training examples matter as well as the propagation rule.'
  },
  {
    heading:'Sparse computation can still run out of memory',
    ref:'§6.3–7.2 · Figure 2 · Appendix B',
    page:8,
    text:'The propagation matrix has nonzero entries only for edges and self-links. The implementation can add messages along stored links without keeping a dense table of every possible pair. Figure 2 tests seconds per epoch on synthetic graphs while varying the number of edges. Some GPU runs run out of memory. Full-batch training still keeps the entire graph and intermediate features in memory. Exact mini-batches would have to fetch all nodes within reach of the layers.\n\nAppendix B varies depth up to ten layers. Multiple layers help information travel farther, while repeatedly combining neighbors can wash out local differences. In this five-fold cross-validation experiment with all labels, two or three layers scored best across the three datasets. With more than seven layers, the plain model could become hard to train. Skip connections helped those deep networks pass feature information across layers. Appendix A also connects feature aggregation to the Weisfeiler–Lehman graph-refinement idea and shows that even a randomly initialized stack can reflect some graph structure. A recognizable cluster in a projected plot is separate evidence from accuracy on held-out labels.'
  }
];
