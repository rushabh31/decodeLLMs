export default [
  {
    heading:'Open up the pair-scoring rule',
    ref:'§2.1 · Equations 1–4',
    page:3,
    text:'How does the head learn which station to trust? In a training example with a known outcome, an error in the prediction can be traced back through the weighted sum. Adjusting either the contents of a message or the weight on it could reduce that error.\nEach head learns a shared feature transformation W and a scoring vector a. To score a message from j to i, transform both feature lists, join them, take a weighted sum using a, and then apply **LeakyReLU**. It leaves positive inputs alone and multiplies negative values by 0.2.\nThe head uses the same recipe over every permitted directed pair. In the toy rail map that means North can send to Central and Central can send to North, with separate weights.\n\nThe receiver’s part of the weighted sum is the same for every sender considered by that receiver. LeakyReLU is **monotone**, meaning a larger input always gives a larger output here. Adding the same receiver contribution to two eligible senders therefore cannot reverse their ranking within one head. This follows from Equation 3.\nThe ranked list can still differ as the available neighbors change, and the proportions can change as the scores pass through LeakyReLU and the neighborhood softmax.',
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
    after:'When making a prediction, one head takes a weighted sum of the transformed sender feature lists. Its attention weights are shares of that sum, not a diagnosis of why a station was delayed.\nSet the receiver contribution to −4. Before the bend in the graph, North has 2 − 4 = −2 and West has 1 − 4 = −3. After the bend, their scores are −0.4 and −0.6. The gap is 0.2. Move the contribution to zero and the gap grows to 1.\nA useful shortcut follows from the shared softmax denominator. North’s share divided by West’s is e raised to the gap. The ratio therefore rises from about 1.22 to 2.72 even though North remains first. Central’s own score affects the two individual shares but cancels out of that ratio.'
  },
  {
    heading:'Compare graph attention with equal shares',
    ref:'§2.1–2.2 · Equations 2, 4–6 · Figure 1',
    page:4,
    text:'Suppose North, West and Central get the same score. All three have softmax weight 1/3. If an equally scored fourth station joins them, each weight becomes 1/4. These are equal shares within the receiving node’s neighborhood. The GCN’s symmetric normalization also uses each sender’s degree and does not in general sum to one within a row.\n\nWith multiple attention heads, each one learns its own transformation and scoring vector. A hidden layer concatenates their output feature lists. Eight heads with eight features each yield a 64-element list. When several heads occupy the last prediction layer, the model averages their score vectors before the final softmax or sigmoid. The output width stays equal to the number of classes or labels.',
    after:'The main computation scales with the number of permitted pairs and feature operations. It can handle different numbers of neighbors and transfer to a new graph with the same input feature format. High-degree nodes still require scoring many pairs, and sparsity helps only when the implementation can exploit it.\nSuppose two permitted senders both have delay 8. Their equal-share mixture is 8. Add a third sender with delay 2 and all three shares fall into place at one third, giving a mixture of 6. The diagram’s constant total of 100% can hide a substantial change in the carried value.\nNow imagine the original senders have very different numbers of connections. A graph convolutional network, or GCN, scales a link using the number of connections at both ends. Equal attention at Central treats both original senders alike however busy they are elsewhere.'
  },
  {
    heading:'Why use softmax for papers and sigmoid for proteins?',
    ref:'§3.1, §3.3 · Table 1',
    page:6,
    text:'On Cora, Citeseer and Pubmed, each paper has exactly one topic. The GAT produces one score for each topic and a final softmax makes the topic probabilities sum to one.\nThe model trains on 20 labels per class and can see the full graph of words and citations. The test contains 1,000 nodes and validation contains 500. These are **transductive** tests, meaning the graph is known while some labels are hidden.\n\nFor the protein-interaction task, one protein can carry multiple function labels. The final layer averages six heads, each with 121 scores, and a separate sigmoid turns each score into a value for that label. Twenty entire tissue graphs are available for training, two for validation and two for testing. The test graphs are absent during training, making this an **inductive** evaluation.',
    after:'Cora and Citeseer used eight heads in the hidden layer and one at output. Pubmed used eight output heads and stronger regularization. On citation tasks the authors also randomly dropped some normalized attention weights during training, so each step used a changing subset of messages.\nTry both output rules on the three scores 2, 1 and 0. Softmax gives about 67%, 24% and 9%. The first class wins a contest for a single topic. A sigmoid instead asks three separate yes-or-no questions and returns about 88%, 73% and 50%. The first two both clear a 60% cutoff, which could make sense for two protein functions.\nThere are two different competitions in the paper. Inside a layer, attention distributes weight among senders. At the end of a citation classifier, softmax distributes probability among topics. A protein can have several functions while its incoming attention weights still sum to one per head at prediction time.'
  },
  {
    heading:'Read the citation and protein results together',
    ref:'§3.4 · Tables 2–3',
    page:8,
    text:'The citation results test whether learned weighting helps on the same graph with hidden node labels. The protein result also tests whether the model transfers to entirely new graphs. The numbers use different measures, so compare entries inside each experiment. The citation GAT results are means and standard deviations across 100 runs. The protein GAT and equal-attention results are from ten runs.',
    table:[
      ['Citation model','Cora','Citeseer','Pubmed'],
      ['Published GCN','81.5%','70.3%','79.0%'],
      ['Retuned GCN with 64 hidden features','81.4 ± 0.5%','70.9 ± 0.5%','79.0 ± 0.3%'],
      ['GAT','83.0 ± 0.7%','72.5 ± 0.7%','79.0 ± 0.3%']
    ],
    after:'For proteins the modified GraphSAGE comparison reached 0.768 micro-F1, the same GAT architecture with equal weights reached 0.934 ± 0.006, and learned attention reached 0.973 ± 0.002. The equal-weight model makes the cleaner test of what learned shares add. The architectural differences between GAT and GraphSAGE also matter when reading their gap.\nRead across the retuned GCN row before judging the gain. Increasing its hidden width to 64 brings the Citeseer comparison to 70.9%. The gap to GAT is then 72.5 − 70.9 = 1.6 percentage points. On Pubmed the two means coincide.\nIn the protein chart the scale multiplies micro-F1 by 100 for display. The gap between 97.3 and 93.4 corresponds to 0.039 on the original scale. It cannot be converted into a count of proteins classified correctly, since a single protein can contribute both hits and misses across its labels.'
  },
  {
    heading:'What does the picture of attention show?',
    ref:'§3.4 · Figure 2 · §4',
    page:9,
    text:'The authors project Cora’s first-layer feature lists down to two dimensions with t-SNE. Many papers with the same topic lie near one another in that view. They also overlay a view of attention strength averaged across the eight heads. A projection can illustrate grouping, while the held-out accuracy table measures whether predictions were right. Averaging the heads also hides how individual heads differ.\n\nThe authors leave interpretation of particular weights to work with more domain knowledge. The model chooses a mixture for each layer. To ask whether one input was decisive for a prediction, one would need additional evidence about the features, the other inputs and how the prediction changes if that connection or message changes.',
    after:'Start with the colored points before adding the lines. The projection tries to keep nearby feature lists near one another on the page. Two separated clouds can look impressive, but the blank space between them has no simple interpretation in units of topic difference.\nThen choose one thick link. Its display combines both directions and several heads. Suppose one sender carries almost the same information as another. Removing the thick link could leave the prediction nearly unchanged if the remaining sender takes over its share. A useful follow-up is to remove that link, recompute the mixture and check the final topic scores.'
  }
];
