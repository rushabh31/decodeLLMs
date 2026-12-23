export default [
  {
    heading:'Why call it a convolution?',
    ref:'§2.1–2.2 · Equations 3–8',
    page:2,
    text:"Write a moisture reading beside every paper. It is a graph signal. If two linked nodes have very different readings, one contribution to the graph’s variation is large. The **graph Laplacian** is a matrix describing how signals differ across links. Its eigenvectors describe patterns from smoother to more rapidly varying, playing the role that frequency components have in ordinary Fourier analysis. Filtering a signal in that basis gives a graph convolution. Explicitly finding the basis is expensive on a large graph.\nThe paper approximates a filter by a polynomial of the Laplacian. Applying the Laplacian once combines a node and its neighbors. A power K can reach along K links, like a clue that travels E → C → A → the target in three moves. A small or zero coefficient can still limit the contribution along a legal path.\nThe authors keep first-order terms, approximate the largest eigenvalue by 2 and tie two parameters to reduce the model to one shared transformation per layer. Their final renormalization adds self-loops and recalculates degrees. In a regular graph where every input is 1, separating off a self-message of 1 and adding a normalized neighbor aggregate gives 2 in Equation 7. Normalizing the augmented graph in Equation 8 gives 1. That avoids doubling the scale in this special case as the layers are stacked.",
    after:'For a two-layer first-order model, try moving a clue from E to C. It now has a two-link route through A. That change puts it within reach of the target, so its feature can enter the next calculation.'
  },
  {
    heading:'How can an unlabeled paper affect the loss?',
    ref:'§3.1 · Equations 9–10',
    page:4,
    text:'Follow a feature from Sensors through Roots to Clay. The first layer can bring it to Roots, the second to Clay. If the librarian labels only Clay and Light, can that feature still influence what the network learns?\nWrite the normalized links as S and the feature table as X. The first layer forms **H = ReLU(SXW₀)**. S gathers nearby rows, W₀ mixes columns and ReLU replaces negative entries with zero. The second forms **Z = softmax(SHW₁)**, reusing S with a different learned matrix. Each row of Z assigns probabilities to topics.\nOnly labeled rows contribute to **cross-entropy loss**. At 0.8 for its true soil topic, Clay costs −ln(0.8) ≈ 0.22. At 0.2 for optics, Light costs about 1.61. Sensors contributes no separate penalty. Its features can still change Clay’s probabilities, and thus the gradients that adjust both learned matrices.',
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
    after:'For the control, Light’s correct probability is fixed at 0.8. Lower Clay’s from 0.9 to 0.1. Its cost rises from 0.11 to 2.30 and the pair now costs about 2.53. This training signal acts through intermediate features. There is no separate requirement that two linked papers predict the same topic.\nFigure 1 projects hidden activations onto two axes to reveal clusters. The classifier uses those activations to produce topic probabilities on a separate path. Only that path supplies the loss.'
  },
  {
    heading:'Where do the 140 Cora answers enter?',
    ref:'§5.1–5.2 · Table 1',
    page:5,
    text:'In three citation datasets a paper carries word features and citations become undirected links. All features and links are visible during training. For Cora, seven topics with 20 training labels each give 140 answers. Another 500 labels help choose settings. The 1,000 test labels stay aside. The authors reuse Cora’s settings on Citeseer and Pubmed.\nNELL presents a different problem. “Bird found in Forest” has both a direction and a relation type. Join Bird and Forest with a plain line and you lose which one contains the other. The authors introduce relation nodes so undirected links can still distinguish roles. A one-hot feature gives each added node its own identifier.',
    table:[
      ['Dataset','Nodes','Topics or classes','Training labels per class'],
      ['Citeseer','3,327','6','20'],
      ['Cora','2,708','7','20'],
      ['Pubmed','19,717','3','20'],
      ['NELL','65,755','210','1']
    ],
    after:'NELL’s total counts entities and relation nodes together. The model gets one labeled example per class. In each dataset the evaluation concerns withheld labels in a graph already available to the model. Performance on an entirely new graph remains an open question.'
  },
  {
    heading:'Which change accounts for the large jump on Cora?',
    ref:'§6.1–6.2 · Tables 2–3',
    page:7,
    text:'Read down the Cora column. The first model can only mix a paper’s own features. The next learns separate transformations for the paper and its neighbors, then adds them. The last combines ordinary edges and self-links, rescales both with the updated degrees and applies a shared transform.\nAdding neighbor information changes accuracy from 55.1% to 80.0%, a gain of 24.9 percentage points. Moving to the renormalized rule adds 1.5 more. The two changes have very different effects in this comparison.',
    table:[
      ['Propagation rule','Citeseer','Cora','Pubmed'],
      ['Own features only','46.5%','55.1%','71.4%'],
      ['First-order, two weight matrices','68.3%','80.0%','77.5%'],
      ['Renormalized GCN','70.3%','81.5%','79.0%']
    ],
    after:'Table 3 averages over 100 initializations, each starting the learned weights at new values. Table 2 asks a different question by changing which papers receive labels. On NELL, the fixed split gives 66.0%. Ten random splits give 58.4% with a reported standard error of 1.7 points. Repeating training with different initial weights can leave sensitivity to the split undiscovered.'
  },
  {
    heading:'Why can a sparse graph still fill a GPU?',
    ref:'§6.3–7.2 · Figure 2 · Appendix B',
    page:8,
    text:'Writing all possible Cora links would take 2,708 × 2,708 = 7,333,264 cells. Most would be empty. Store only the edges and self-links and the processor can gather messages along those entries. Full-batch training still holds the graph and intermediate features in memory. An exact smaller batch needs the neighbors reached by every layer.\nFigure 2 times one **epoch**, a pass through training data, on synthetic graphs. Each tick to the right multiplies the edge count by ten. At a million edges the GPU completes a pass in a fraction of a second. The cross at ten million indicates a failed run. Reading it as a short time would invert the result.\nAppendix B also changes the number of layers, up to ten. In five-fold cross-validation using all labels, two or three layers work best across the three datasets. Beyond seven, plain stacks can be hard to train. **Skip connections** carry earlier features around mixing steps and helped the deeper models.',
    after:'In the club drawing, friends with similar neighbors begin to resemble one another. Appendix A connects this to Weisfeiler–Lehman refinement. Even random weights can reveal structure. Too much mixing can erase distinctions between communities, and an attractive projection alone cannot establish held-out classification accuracy.'
  }
];
