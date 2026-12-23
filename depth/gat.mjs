export default [
  {
    heading:'Open up the pair-scoring rule',
    ref:'§2.1 · Equations 1–4',
    page:3,
    text:"Open one scoring head. It transforms sender and receiver features with W, concatenates the two results and takes a weighted sum using a. **LeakyReLU** keeps positive numbers and multiplies negative numbers by 0.2 in the paper. The receiver’s contribution to this sum is the same for every sender that reaches it. LeakyReLU is monotone, so adding that common term cannot reverse the ranking of two eligible senders in a single head.\nStart with North’s sender score 2 and West’s 1. Give Central a receiver term of −4. The raw sums are −2 and −3, which become −0.4 and −0.6. North stays first but the gap is 0.2. Move the receiver contribution to zero and the gap becomes 1. Because both attention shares have the same denominator, their ratio is e raised to the gap. That makes about 1.22 in the first case and 2.72 in the second. Central’s self-message can affect the absolute shares, while its term cancels out of this particular ratio.",
    figure:{
      alt:'Two receivers add different offsets to the same sender scores. Both receivers rank North above West.',
      h:219,
      draw:(v,g)=>{
        const {text,rect,line}=g;
        let svg=text(130,30,'Receiver offset',23,'#4935a0',700)+text(333,30,'North score',23,'#00796e',700)+text(538,30,'West score',23,'#285db5',700);
        for(const [i,[offset,north,west]] of [['−1.5','0.5','−0.1'],['+1.0','3.0','2.0']].entries()){
          const y=54+i*54;
          svg+=rect(36,y,188,42,'#e6ddff',8)+text(130,y+29,offset,24,'#4935a0',700);
          svg+=rect(244,y,179,42,'#c8f2e6',8)+text(334,y+29,north,24,'#00796e',700);
          svg+=text(435,y+29,'>',24,'#202238',700);
          svg+=rect(449,y,174,42,'#dceaff',8)+text(536,y+29,west,24,'#285db5',700);
        }
        return svg+line(244,168,622,168,'#d8d3eb',2)+text(320,203,'Scores after LeakyReLU',23,'#202238',700);
      },
      note:'Toy equation with sender scores 2 and 1 before the receiver offset. An input of −0.5 becomes −0.1 in LeakyReLU.'
    },
    after:'Even a large share can carry a small message. If North’s transformed delay feature were zero, its contribution to that coordinate would be zero at either setting. The weights alone cannot diagnose the cause of a delay.'
  },
  {
    heading:'What changes when another sender joins?',
    ref:'§2.1–2.2 · Equations 2, 4–6 · Figure 1',
    page:4,
    text:'Two stations each report an eight-minute delay. Give them equal scores and their average is eight. Add a third reporting two minutes at the same score. Each now holds a third and the mixture falls to six. A fourth equal scorer would reduce each share to a quarter. The sum of the shares stays at 100% throughout.\nEqual attention depends on the choices available at Central. A GCN’s symmetric normalization counts connections at both ends of a link. A busy sender elsewhere can therefore have a different coefficient, and the coefficients in a row needn’t sum to one.\nEach head learns a separate transformation and scoring vector. In a hidden layer, joining eight outputs of eight features gives 64 slots. At the prediction layer the model averages class scores across heads before softmax or sigmoid. That preserves one score per label.',
    after:'Cost follows the permitted pairs and the work on their features. The rule can accept a different neighborhood size or a new graph with compatible features. Large neighborhoods still demand many scores, and skipping absent edges requires an implementation that uses sparsity.'
  },
  {
    heading:'Why can a protein receive two high scores?',
    ref:'§3.1, §3.3 · Table 1',
    page:6,
    text:'Apply softmax to 2, 1 and 0. The resulting probabilities are about 67%, 24% and 9%. That competition suits a paper with one topic. Three separate sigmoids instead give about 88%, 73% and 50%. At a 60% cutoff the first two labels both qualify. A protein can perform both functions.\nFor Cora, Citeseer and Pubmed, training sees the citation graph and word features with 20 labels per class. The authors reserve 500 nodes for validation and 1,000 for testing. This is **transductive** evaluation because the graph is already known. Cora and Citeseer use eight hidden heads and one output head. Pubmed uses eight output heads and stronger regularization.\nThe protein study withholds entire graphs. Twenty tissue graphs train the model, two support validation and two supply the **inductive** test. The final layer averages six vectors of 121 scores before applying the sigmoids.',
    after:'Keep track of what competes. Inside the layer a head distributes attention among senders, even for proteins. The citation classifier’s final softmax distributes probability among topics. During citation training the authors also drop some normalized attention weights at random, changing which messages get through.'
  },
  {
    heading:'Which comparison isolates the effect of learning shares?',
    ref:'§3.4 · Tables 2–3',
    page:8,
    text:'Citation accuracy concerns hidden labels on a known graph. Protein micro-F1 concerns multiple functions on unseen graphs. Compare methods within each experiment. The citation GAT values are means and standard deviations over 100 runs. The protein GAT and equal-attention results use ten runs.\nStart with the retuned GCN at 64 hidden features. On Citeseer that gives a baseline of 70.9%, leaving a 72.5 − 70.9 = 1.6 percentage point advantage for GAT. The Pubmed means coincide.',
    table:[
      ['Citation model','Cora','Citeseer','Pubmed'],
      ['Published GCN','81.5%','70.3%','79.0%'],
      ['Retuned GCN with 64 hidden features','81.4 ± 0.5%','70.9 ± 0.5%','79.0 ± 0.3%'],
      ['GAT','83.0 ± 0.7%','72.5 ± 0.7%','79.0 ± 0.3%']
    ],
    after:'On proteins, modified GraphSAGE reaches 0.768. Keeping the GAT architecture and assigning equal weights gives 0.934 ± 0.006. Learning the shares gives 0.973 ± 0.002. Comparing the latter two holds more of the architecture fixed.\nThe plotted 97.3 and 93.4 are micro-F1 multiplied by 100. Their original gap is 0.039. A protein can contribute both hits and misses across labels, so the gap cannot be read as a count of correctly classified proteins.'
  },
  {
    heading:'Can a thick link tell you what decided a topic?',
    ref:'§3.4 · Figure 2 · §4',
    page:9,
    text:'Hide the lines in Figure 2. The authors use t-SNE to place Cora’s first-layer feature vectors on a page, aiming to keep similar vectors near each other. Many points of the same topic cluster together. A gap between clouds has no simple unit of topic difference. For prediction quality, use the held-out accuracy table.\nRestore the links and choose a thick one. Its display combines both directions across eight heads. The picture hides disagreements between heads. The authors leave the interpretation of specific weights to work informed by domain knowledge.',
    after:'Imagine another sender carrying nearly the same information. Removing the thick link could give that sender a larger share and barely affect the final decision. Recompute the mixture after deleting the link and inspect the topic scores to test how much that particular prediction relied on it.'
  }
];
