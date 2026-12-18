export default [
  {
    heading:'Follow the computation in a real batch',
    ref:'§3.1 · Algorithm 1 · Appendix A, Algorithm 2',
    page:12,
    text:'A **minibatch** is a group of targets whose outputs the model computes together. Start with the targets, look up the neighbors required for their last layer, then look up the neighbors those earlier computations need. At each layer use a separate uniform sample. The implementation samples with replacement when a node has fewer neighbors than the requested sample size.\n\nNow work from the sampled outer posts inwards. At layer k, combine the neighbors’ lists from the preceding layer, k−1. Place that summary beside the target’s previous list. Apply learned weights and an activation function, such as one that clips negative results to zero. Finally divide the resulting vector by its length.\nFor example, if the activated vector is [3, 4], its length is 5 and the next layer sees [0.6, 0.8]. The output of the last layer is the node’s **embedding**, a numeric representation for a later prediction.',
    figure:{
      alt:'Two sampled threads share a farther neighbor, so separate branches lead to the same post in a minibatch.',
      h:224,
      draw:(v,g)=>{
        const {text,rect,line,circle,path}=g;
        let svg=line(320,62,165,119,'#6746ce',3)+line(320,62,475,119,'#6746ce',3);
        svg+=line(165,119,74,185,'#00796e',3)+line(165,119,320,185,'#00796e',3);
        svg+=line(475,119,320,185,'#00796e',3)+line(475,119,566,185,'#00796e',3);
        svg+=rect(224,18,192,45,'#e6ddff',7)+text(320,48,'New post',24,'#4935a0',700);
        svg+=rect(79,100,172,39,'#dceaff',6)+text(165,126,'Trail shoes',23,'#285db5',700);
        svg+=rect(389,100,172,39,'#dceaff',6)+text(475,126,'Hill repeats',23,'#285db5',700);
        svg+=circle(74,185,14,'#c8f2e6','#00796e',2)+circle(566,185,14,'#c8f2e6','#00796e',2);
        return svg+rect(215,166,210,39,'#c8f2e6',6)+text(320,193,'Shared neighbor',23,'#00796e',700);
      },
      note:'Toy minibatch. Since two sampled threads lead to the same post, four second-hop slots refer to three distinct posts.'
    },
    after:'With two layers, the paper’s S₂ counts immediate neighbors of a target and S₁ counts the neighbors sampled for its earlier computations. A target with S₂ = 5 and S₁ = 10 requests up to 50 second-hop sample slots. Repeated posts may occupy more than one slot. The budget is driven by the chosen sample sizes rather than the full size of each neighborhood.\nUse the coordinate control to check the last step in isolation. At [3, 4], squaring the entries and adding gives 9 + 16 = 25. Its square root is 5. Dividing by 5 gives a vector whose squared length is 0.36 + 0.64 = 1.\nThis operation, **normalization**, keeps direction while removing overall size. The vectors [6, 8] and [3, 4] would produce the same result. Moving just the first coordinate to 6 while keeping the second at 4 changes the direction, which the two bars still reveal.'
  },
  {
    heading:'What can max pooling pick up that a mean dilutes?',
    ref:'§3.3 · Equations 2–3',
    page:5,
    text:'Each **aggregator** is a rule for summarizing a set of neighboring representations. The order of incoming posts carries no meaning. An elementwise mean is insensitive to their ordering. GraphSAGE-mean keeps that summary beside the target’s own features. The separate GraphSAGE-GCN variant includes the target in the mean and omits concatenation. Its normalization differs from the original GCN.\n\nGraphSAGE-pool applies a shared learned transformation to each neighbor, then saves the maximum in each coordinate. If three transformed running cues are 0.9, 0.1 and 0.1, pooling returns 0.9 and the mean returns about 0.37. Pooling can preserve a strong isolated cue.\nAn LSTM is a network with a memory that updates as it reads a sequence. The LSTM aggregator reads neighbors in a randomly shuffled sequence, so two permutations can give different outputs even with the same neighbors.',
    after:'Suppose we find two more posts whose transformed running cues are both 0.1. The largest cue stays at 0.9. The mean falls to (0.9 + 4 × 0.1) ÷ 5 = 0.26. If a single mention of a rare injury matters, keeping the largest response can help. If one commenter regularly changes the subject, that same sensitivity could mislead the model.\nDifferent posts can also win different slots. Given [0.9, 0.1] and [0.2, 0.8], max pooling returns [0.9, 0.8]. Neither post had both strong clues. Reading that pair as a description of any single neighbor would give the wrong impression.'
  },
  {
    heading:'Learn the recipe even without community labels',
    ref:'§3.2 · Equation 1',
    page:5,
    text:'The supervised objective can update the shared weights from known communities. The paper also trains embeddings with a graph-based objective when labels are unavailable. A short random walk follows a series of graph links. Posts that occur near each other on a walk form a positive pair. The model is also given negatives, nodes sampled from a background distribution.\n\nThe objective uses a **dot product** of two embeddings, a sum of products from matching coordinates. It rewards a high dot product for a positive pair and a low one for a negative pair.\nThe embedding of each node is still generated from its sampled neighborhood and features. This distinction lets the learned procedure produce an embedding for a later node without looking up a training-time vector for that specific node.',
    after:'The unsupervised columns in Table 1 still evaluate category predictions. The corpus and graph train the representation without task labels, then a classifier uses labeled examples to evaluate whether the representation contains clues about the task.\nGive the new post the embedding [0.6, 0.8]. A nearby post with the same embedding has a dot product of 0.6 × 0.6 + 0.8 × 0.8 = 1. A different post with embedding [0.8, −0.6] gives 0.48 − 0.48 = 0. On unit-length vectors this comparison measures how closely their directions agree.\nThe random walk supplies the training puzzle. The sample of neighbors supplies the information used to solve it. A background draw can accidentally select another running post. One such pair is noisy evidence, so the model learns from many draws.'
  },
  {
    heading:'Test both later nodes and wholly new graphs',
    ref:'§4.1–4.2 · Table 1',
    page:7,
    text:'The citation experiment trains on papers from 2000–2004 and uses 2005 papers for validation and testing. The Reddit experiment likewise separates posts by time. Those tests ask whether the recipe transfers to nodes added later. The protein-interaction test holds out whole tissue graphs. It trains on 20 graphs, validates on two and tests on two. A protein can have several of the 121 function labels.\n\nThe published Reddit community count is inconsistent across the paper. Section 4.1 says the researchers sampled 50 large communities, while Appendix B describes a rank cutoff of 11 to 50 and keeps the largest connected component. The time split and the measured Table 1 results are the reliable basis for the comparison here.',
    table:[
      ['Supervised micro-F1','Citation','Reddit','Protein graphs'],
      ['Raw features','0.575','0.585','0.422'],
      ['GraphSAGE-GCN','0.772','0.930','0.500'],
      ['GraphSAGE-mean','0.820','0.950','0.598'],
      ['GraphSAGE-LSTM','0.832','0.954','0.612'],
      ['GraphSAGE-pool','0.839','0.948','0.600']
    ],
    after:'The LSTM has the best supervised score on Reddit and on these protein graphs. Pooling leads on citations. The paper’s cross-setting comparisons use only six dataset and objective combinations, so its ranking of more complex aggregators is tentative.\nOn the citation task the pooled model improves over the mean by 0.839 − 0.820 = 0.019. Moving to Reddit reverses their order by 0.002. It is worth asking how much that small difference matters compared with the cost of processing each incoming post.\nThe protein experiment removes an easy source of familiarity. No walk on a training graph can reach a protein through an edge in a held-out graph. The useful common ground is the meaning of the input measurements and the kind of local pattern they form. Reusing the recipe assumes those meanings carry over.'
  },
  {
    heading:'How far should the model look?',
    ref:'§4.3–5 · Figure 2 · Theorem 1',
    page:8,
    text:'The timing experiment on Reddit found that test-time inference with the authors’ online DeepWalk baseline was 100–500 times slower because it ran new random walks and optimized new node vectors. That magnitude depends on the implementation and workload. Larger GraphSAGE samples in the citation experiment added compute while the performance gains tapered. The authors found two layers a practical balance in these tasks.\n\nThe theory asks whether a feature-based network can describe local structure. If a node has three neighbors, there are three possible pairs among them. One linked pair forms one triangle with the center, so its local clustering coefficient is 1/3.\nTheorem 1 shows that a sufficiently expressive version of GraphSAGE with distinct input features and sufficient depth can approximate this quantity. This tells us what a network could represent in principle. A small random sample could still omit exactly the two neighbors that close a triangle.',
    after:'In the sample-size view, move from about 16 samples per layer to 64. The plotted score rises from roughly 0.82 to 0.83 while time grows from about 0.010 to 0.055 seconds. A service classifying many posts might prefer the smaller sample if that last small gain costs too much time.\nThe noise experiment asks a different question. Keep the links and replace increasing portions of the original features with random values. Performance falls, yet pooling retains some predictive power even at the far end.\nTwo nodes with different connection patterns can still produce different summaries of their noisy neighborhoods. This experiment leaves open how well that effect would transfer to a forum whose links mean something different.'
  }
];
