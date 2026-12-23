export default [
  {
    heading:'Follow the computation in a real batch',
    ref:'§3.1 · Algorithm 1 · Appendix A, Algorithm 2',
    page:12,
    text:"For a minibatch of target posts, sample the neighborhoods they need for the last layer. Before computing those neighbors’ rows, sample the neighborhoods needed one layer earlier. With two layers, five immediate slots at S₂ and ten earlier slots at S₁ require up to 50 two-hop slots per target. Posts can repeat across different branches, so slot count is an upper bound on distinct rows. The implementation samples with replacement when a node has fewer neighbors than the requested sample size.\nNow compute from the outside inward. At layer k, aggregate the sampled rows from k − 1 and join the aggregate to the target’s own previous row. Transform that row and apply an activation, then normalize the result. A toy activation [3, 4] has length √(9 + 16) = 5, so the next layer reads [0.6, 0.8]. The output has squared length 0.36 + 0.64 = 1. Doubling both coordinates keeps the direction and hence the same result after normalization. Changing only one number can also turn the direction.",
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
    after:'Change just the first coordinate to 6 and keep the second at 4. After normalization you get roughly [0.83, 0.55]. Both bars move because both coordinates divide by the new length, √52.'
  },
  {
    heading:'Can one strong post survive a crowd?',
    ref:'§3.3 · Equations 2–3',
    page:5,
    text:'Give three neighboring posts running cues of 0.9, 0.1 and 0.1 after a shared learned transformation. GraphSAGE-pool keeps the highest response in each coordinate. Here it keeps 0.9. The mean of the same three numbers is about 0.37. Add two more 0.1s. The maximum holds and the mean falls to 1.3 ÷ 5 = 0.26.\nAn **aggregator** summarizes the neighbors. Neither a mean nor a maximum depends on their order. GraphSAGE-mean puts the neighbors’ average alongside the post’s own features. GraphSAGE-GCN includes the post in the average, skips concatenation and uses a different normalization from the original GCN.\nAn LSTM updates its memory one item at a time. Its aggregator reads a random shuffle of the posts. Changing that order can change the result.',
    after:'A rare injury might merit attention even if only one post mentions it. An off-topic comment can win just as easily. Given [0.9, 0.1] and [0.2, 0.8], pooling returns [0.9, 0.8]. Each entry has a real source, but no single neighbor expressed both clues that strongly.'
  },
  {
    heading:'Where do positive pairs come from without labels?',
    ref:'§3.2 · Equation 1',
    page:5,
    text:'A community label can supervise training directly. Without labels, take short random walks along the graph. Two posts that appear near each other on a walk make a positive pair. Draw background nodes to form negative pairs. The walk sets the question, and the neighborhood samples supply information to answer it.\nCompare each pair by a **dot product**, the sum of products of corresponding coordinates. A post at [0.6, 0.8] scores 1 with an identical vector. Against [0.8, −0.6] the two products cancel, giving 0. On unit vectors this measures directional agreement. Training encourages larger scores for positives and smaller scores for negatives.\nA background draw could select another running post. Many draws give the network a chance to learn despite that noise. Each vector comes from a shared recipe for combining features and neighbors. The recipe also works for a later post with no stored vector.',
    after:'Why do the unsupervised columns in Table 1 report classification results? The graph trained the representation without category labels. A separate classifier uses labeled examples to test what information those vectors carry.'
  },
  {
    heading:'How unfamiliar are the test nodes?',
    ref:'§4.1–4.2 · Table 1',
    page:7,
    text:'The citation model learns from papers published in 2000–2004. Papers from 2005 supply validation and test cases. Reddit also uses a time split. Both ask whether the method can classify later arrivals. The protein test goes further. It trains on 20 tissue graphs and holds out two each for validation and testing. A protein can carry several of 121 function labels.\nNo training walk can cross into a held-out tissue graph. Transfer depends on the input measurements and local patterns retaining their meaning across tissues.\nFor Reddit, §4.1 describes 50 large communities. Appendix B instead specifies ranks 11 through 50 and keeps the largest connected component. The time split and Table 1 values support the comparison below without resolving that discrepancy.',
    table:[
      ['Supervised micro-F1','Citation','Reddit','Protein graphs'],
      ['Raw features','0.575','0.585','0.422'],
      ['GraphSAGE-GCN','0.772','0.930','0.500'],
      ['GraphSAGE-mean','0.820','0.950','0.598'],
      ['GraphSAGE-LSTM','0.832','0.954','0.612'],
      ['GraphSAGE-pool','0.839','0.948','0.600']
    ],
    after:'Pooling beats the mean by 0.839 − 0.820 = 0.019 on citations. On Reddit it trails by 0.002. The LSTM leads on Reddit and the protein task. Compare those margins with the cost per incoming post. Six dataset and objective combinations leave considerable uncertainty about the ranking elsewhere.'
  },
  {
    heading:'When do more neighbors stop paying off?',
    ref:'§4.3–5 · Figure 2 · Theorem 1',
    page:8,
    text:'In the citation plot, increase the sample count per layer from about 16 to 64. The score moves from roughly 0.82 to 0.83 as time rises from about 0.010 to 0.055 seconds. Is that last increment worth the delay? The authors found two layers practical for these tasks.\nOn Reddit their online DeepWalk baseline needed fresh walks and optimization of new node vectors at test time. It ran 100–500 times slower in their setup. That ratio depends on the implementation and workload.\nNow consider a node with three neighbors. Of their three possible pairs, one is linked. It closes a triangle through the center, giving a local clustering coefficient of 1/3. With distinct features, sufficient depth and expressive transformations, Theorem 1 shows how GraphSAGE can approximate that quantity. A small sample can still miss the very pair that closes the triangle.',
    after:'In the noise experiment the edges stay fixed as more features become random. Scores fall, yet pooling retains some predictive power. Two distinct connection patterns can produce different summaries even with noisy inputs. A forum whose links mean something else would need its own transfer test.'
  }
];
