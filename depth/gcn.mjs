export default [
  {
    heading:'Why call it a convolution?',
    ref:'§2.1–2.2 · Equations 3–8',
    page:2,
    text:'Picture writing the moisture indicator next to every dot in the library. That gives a **signal on a graph**. One useful question is where the signal is smooth, with similar values on linked papers. Another is where it changes abruptly. For example, an optics paper in the middle of a soil cluster could stand out as a sudden change.\nOn a regular grid, a convolution slides one rule over adjacent pixels. A citation graph has no left or right, and every paper can have a different number of neighbors.\nA graph Fourier transform describes a signal as a mixture of patterns, from ones that change slowly across links to ones that vary sharply. A filter adjusts the strength of each pattern.\nThese patterns come from the **graph Laplacian**, a matrix that encodes how signals differ across linked nodes. Filtering in this collection of patterns, called a basis, gives a graph convolution, but finding the basis and using it explicitly is expensive.\n\nThe authors approximate the filter with a polynomial in the Laplacian. One multiplication by the Laplacian reaches a node and its immediate neighbors, so a polynomial with powers up to K cannot reach farther than K links.\nThe authors keep the first-order terms. They approximate the largest scaling factor of the Laplacian, called its largest eigenvalue, by 2. They then tie two coefficients together so only one needs to be learned. Stacking layers restores a wider field of view while allowing a different learned transformation in each layer.',
    after:'The final simplification adds self-links before recalculating the degrees. Equation 7 would add a self contribution of 1 to an already normalized aggregate. On a regular graph with identical input values of 1, that outputs 2 before the learned transform. Equation 8 outputs 1 in the same example. This is why the authors call it a renormalization step.\nIn the polynomial picture, try to carry a word from E to the target. It has to reach C and then A before it can arrive. Raising the degree to three opens that route. A coefficient of zero could still silence it. The degree tells us how far a clue could travel, while the filter determines which clues survive.'
  },
  {
    heading:'What can the network learn from two labels?',
    ref:'§3.1 · Equations 9–10',
    page:4,
    text:'Write the normalized graph as S and the original feature table as X. The two-layer model computes **H = ReLU(SXW₀)** and **Z = softmax(SHW₁)**. Multiplication by S combines neighbors. The W matrices then mix feature columns. ReLU turns negative hidden values to zero, and the final softmax gives a distribution over topics for each paper. The two layers reuse the same S and learn different W matrices.\n\nSuppose the librarian knows Clay belongs to soil science and the model gives that label probability 0.8. The **cross-entropy loss** measures the penalty for assigning too little probability to a correct label. For Clay it is −ln(0.8), about 0.22.\nIf a known optics paper gets probability 0.2 for optics, its loss is about 1.61. The second prediction pays a larger penalty because it gave so little probability to the correct topic.\nSensors has no training label, so it contributes no term of its own. When Sensors lies within two links of a labeled example, its features can still affect that example’s prediction through S.',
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
    after:'This setup differs from smoothing the predictions of two linked papers toward each other. The GCN combines their intermediate features and can learn how to use those mixtures for the labeling task.\nTo follow the probability control, start a second trial with Light now assigned 0.8 for its true topic. Its loss stays near 0.22. Lower Clay’s probability from 0.9 to 0.1 and its loss jumps from 0.11 to 2.30. Together the known answers now cost about 2.52.\nThe Cora projection in Figure 1 compresses long feature lists into two coordinates on a page, horizontal and vertical. The colored clusters let us inspect which learned descriptions are similar. The loss is computed from topic probabilities before making any such picture.\nThe model uses the slope of that total with respect to each weight to choose small corrections. Trace Clay’s prediction back through the two layers. One route goes through Roots to Sensors. That route lets the features of a paper with no answer key affect what gets learned.'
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
    after:'The NELL graph total includes both entity and relation nodes. The test on an existing graph does not establish accuracy when a new citation graph arrives.\nThe toy statement “Bird found in Forest” illustrates why the relation needs care. Erase the arrow and keep just a link between Bird and Forest. You can no longer tell which thing lives in the other. Giving each end a role in the graph allows the model to learn different patterns for things that inhabit places and places that contain things.\nOn Cora, seven topics times 20 labeled papers gives 140 training answers. The 500 validation labels help select settings, such as how many features to keep. Using the test answers to choose those settings would make the final 1,000-paper score less informative.'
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
    after:'The table reports mean accuracy across 100 weight initializations. Table 2 separately varies the split. NELL went from 66.0% on the fixed split to 58.4% ± 1.7 percentage points across ten random splits, where the paper gives the standard error. The training examples matter as well as the propagation rule.\nRead down the Cora column in two jumps. Introducing neighbor information raises accuracy from 55.1% to 80.0%, a gain of 24.9 percentage points. Switching from the two-transform rule to the renormalized rule adds 1.5 points. Most of the improvement along this path occurs at the first jump.\nA new weight initialization starts another training run with different values in the feature dials. A new split changes which papers the librarian labels in the first place. Averaging over the first kind of variation can leave a result sensitive to the second.'
  },
  {
    heading:'Sparse computation can still run out of memory',
    ref:'§6.3–7.2 · Figure 2 · Appendix B',
    page:8,
    text:'A table with a row and column for every paper in Cora would have 2,708 × 2,708 = 7,333,264 cells. Most pairs have no citation between them.\nThe propagation matrix has nonzero entries only for edges and self-links. The implementation can add messages along stored links without keeping a dense table of every possible pair. Figure 2 tests seconds per epoch on synthetic graphs while varying the number of edges.\nA graphics processor, or GPU, can handle a great many messages in parallel. Some runs still exhaust its memory. Full-batch training still keeps the entire graph and intermediate features in memory. Exact mini-batches would have to fetch all nodes within reach of the layers.\n\nHow far is it useful to go? Appendix B varies depth up to ten layers. Multiple layers help information travel farther, while repeatedly combining neighbors can wash out local differences. In this five-fold cross-validation experiment with all labels, two or three layers scored best across the three datasets.\nWith more than seven layers, the plain model could become hard to train. **Skip connections** provide a direct path around some of the mixing operations. They helped the deeper models carry earlier features forward.\nAppendix A also connects feature aggregation to the Weisfeiler–Lehman graph-refinement idea and shows that even a randomly initialized stack can reflect some graph structure. A recognizable cluster in a projected plot is separate evidence from accuracy on held-out labels.',
    after:'An **epoch** is one pass through the training data. In the timing plot, moving right one mark multiplies the edge count by ten. At a million edges the graphics processor still finishes its pass in a fraction of a second. At ten million, the cross marks a failed run. Treating the cross as a fast time would reverse its meaning.\nThe club drawing gives another way to see the tradeoff in depth. Friends who share neighbors can start to look alike even before any answers are used. If nearly everyone eventually looks alike, the classifier loses the differences it needs to tell one community from another.'
  }
];
