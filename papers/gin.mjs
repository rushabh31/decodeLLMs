export default {
  id: "gin",
  title: "How Powerful are Graph Neural Networks?",
  authors: "Keyulu Xu et al.",
  source: "https://arxiv.org/abs/1810.00826v3",
  year: 2018,
  intro: "Two hubs each have cables to devices of the same type. Their power needs differ because one has twice as many devices. Compare three ways to summarize what is attached.",
  sections: [
{
  heading: "What changes when you plug in more of the same device?",
  text: "Give a hub two devices of type A and another hub four of the same type. Each device needs one power unit. Write one A for each cable. The resulting **multiset** is a bag that allows duplicates. Switching the order of two A entries changes nothing, while adding a device changes the count.\nAn **aggregation** rule turns the whole bag into a smaller summary for the next calculation. To check a three-unit limit, the summary needs information about the total load.",
  figure: {
  label: "Neighbor list under review",
  min: 1,
  max: 2,
  step: 1,
  value: 1,
  h: 226,
  alt: "A target node changes from two identical neighbors to four while features stay fixed.",
  note: "Each blue dot stands for a separate lamp of the same kind, called A in the drawing.",
  draw: (v,g)=>{
 const {text,circle,line}=g;
 const count=v*2;
 let art=text(320,30,count+' repeated A features',24,'#202238',700);
 for(let i=0;i<count;i++){
   const x=320+(i-(count-1)/2)*120;
   art+=line(x,86,320,156,'#6141c8',3)+circle(x,77,24,'#dceaff','#235cb4',2)+text(x,85,'A',22,'#235cb4',700);
 }
 return art+circle(320,159,27,'#c8f2e6','#00796e',2)+text(320,167,'Hub',20,'#00796e',700)+text(320,211,'Same neighbor type, different count',22,'#202238',650);

},
  readout: v=>v===1?"The hub sees two copies of A.":"The hub sees four copies of A. A multiset records repeated copies."
},
  after: "A useful ordering-independent summary ignores how the installer lists the cables while noticing how many are attached."
},
{
  heading: "Which summaries collide?",
  text: "Take each A as 1. The average of [1, 1] and the average of [1, 1, 1, 1] are both 1. The largest single entry is 1 in either bag too. The sums 2 and 4 give different answers about the three-unit limit.\nA rule is **injective** on a set of allowed bags if any two distinct bags get distinct outputs. The authors show how suitably coded inputs can make a sum do that under specified bounds. The plain load sum alone can still confuse a single two-unit device with two one-unit devices.",
  figure: {
  label: "Aggregation rule",
  min: 1,
  max: 3,
  step: 1,
  value: 3,
  h: 227,
  alt: "Compare the mean, maximum and sum of two or four identical feature values.",
  note: "Invented scalar embedding. The example checks what happens under repeated copies of one feature type.",
  draw: (v,g)=>{
 const {text,rect,circle}=g;
 const methods=['Mean','Maximum','Sum'],rows=v===3?[2,4]:[1,1];
 let art=text(320,30,methods[v-1],26,'#202238',700);
 for(let i=0;i<2;i++){
   const y=59+67*i;
   for(let j=0;j<2+2*i;j++)art+=circle(34+j*45,y+16,13,v===2&&j===0?'#c8f2e6':'#dceaff',v===2&&j===0?'#00796e':'#235cb4',2)+text(34+j*45,y+22,'1',19,'#235cb4',700);
   art+=rect(235,y,263,37,'#eee8ff',6)+rect(235,y,263*rows[i]/4,37,'#6141c8',6)+text(541,y+27,rows[i],25,'#6141c8',700);
 }
 return art+text(320,205,v===3?'Repetition changes the result':'Repetition disappears',23,'#202238',700);

},
  readout: v=>v===3?"Two copies sum to 2 and four copies sum to 4.":"Both neighbor bags become 1. A later function receiving only that output cannot recover the count."
},
  after: "A raw sum can be enough for power while failing at inventory. An encoding with a separate count slot per feature type distinguishes this toy B from two As.",
  aside: {
  title: "Why does the encoding matter?",
  formula: "f(A) = [1, 0], f(B) = [0, 1]",
  body: "Use [1, 0] for A and [0, 1] for B to retain both counts. Raw lists [1, 3] and [2, 2] collide when simply summed.",
  ref: "Lemma 5 and Appendix D"
}
},
{
  heading: "How does the hub’s own feature enter?",
  text: "Two neighbors A sum to [2, 0]. The hub is B, with feature [0, 1]. GIN multiplies each of the hub’s numbers by 1 + ε. The adjustable amount ε changes how much the hub’s own information counts. It adds those numbers to the neighbor sum, then sends the result to a **multilayer perceptron**, a nonlinear learned transformation. With ε = 0 the input is [2, 1]. With ε = 1 the hub contributes two in its own slot and the input becomes [2, 2]. The graph still has two A neighbors; we changed the weight on the root.",
  after:"The MLP has learned weights to react differently to patterns that survive the sum. A lost distinction would never reach those weights.",
  figure: {
  label: "Root emphasis ε",
  min: 0,
  max: 2,
  step: 1,
  value: 0,
  h: 196,
  alt: "A fixed pair of A neighbors combines with a B root as the root weight changes.",
  note: "Toy one-hot features and root weights. The shown vector is the input to the learned transformation.",
  draw: (v,g)=>{
 const {text,rect,flow}=g;
 let art=text(138,26,'Two A neighbors',23,'#235cb4',700)+text(352,26,'B root',23,'#00796e',700);
 art+=rect(43,59,188,49,'#dceaff',8)+text(136,91,'[2, 0]',25,'#235cb4',700);
 art+=text(253,90,'+',25,'#202238',700)+rect(277,59,151,49,'#c8f2e6',8)+text(353,91,'[0, '+(1+v)+']',25,'#00796e',700);
 return art+rect(300,120,107,8,'#e6ddff',4)+rect(300,120,(1+v)*35,8,'#00796e',4)  +flow(441,83,482,83)+rect(492,55,132,59,'#e6ddff',8)+text(558,93,'[2, '+(1+v)+']',24,'#6141c8',700)
  +text(320,174,'Input to the learned transformation',22,'#202238',700);

},
  readout: v=>"The root contribution is "+(1+v)+" × [0, 1]. The combined vector is [2, "+(1+v)+"]."
}
},
{
  heading: "Which two graphs foil even a good summary?",
  text: "Compare a six-node cycle with two separate triangles. Every node begins with the same feature and has two neighbors of that feature. A round of one-dimensional **Weisfeiler–Lehman** refinement recolors each node based on its old color and its neighbor multiset. All nodes get the same resulting color in both graphs. Repeat and every round still gets matching multisets.\nGIN’s comparison to 1-WL explains both the power of preserving bags and the limit of the procedure. Pooling node rows from several layers can combine local and wider clues. It cannot recover this missing difference when every row remains identical.",
  figure: {
  label: "Color-refinement rounds",
  min: 0,
  max: 3,
  step: 1,
  value: 1,
  h: 233,
  alt: "A six-cycle and two separate triangles retain the same node color counts under degree-based color refinement.",
  note: "Constructed limit case for 1-WL. Both graphs have six degree-two vertices with identical starting features.",
  draw: (v,g)=>{
 const {text,circle,line}=g;
 let art=text(161,30,'Six-cycle',23,'#202238',700)+text(482,30,'Two triangles',23,'#202238',700);
 const colors=['#235cb4','#6141c8','#00796e','#ba3863'],ink=colors[v];
 const g1=[...[0,1,2,3,4,5].map(i=>[161+66*Math.cos(i*Math.PI/3),111+57*Math.sin(i*Math.PI/3)])];
 const g2=[[365,92],[418,62],[432,126],[510,126],[563,67],[595,131]];
 for(const [pts,edges] of [[g1,[[0,1],[1,2],[2,3],[3,4],[4,5],[5,0]]],[g2,[[0,1],[1,2],[2,0],[3,4],[4,5],[5,3]]]]){
  for(const [i,j] of edges)art+=line(...pts[i],...pts[j],'#a8a4bd',2.5);
  for(const [x,y] of pts)art+=circle(x,y,13,ink);
 }
 return art+text(320,212,'Round '+v+' · six nodes of one color in each graph',22,'#202238',700);

},
  readout: v=>v===0?"Both start with six copies of the same feature.":"Every node still sees two neighbors of the same color, so both color histograms stay identical."
},
  after: "One graph is connected and the other has two components. An explicit connectivity test sees that difference, while this local refinement trace does not."
},
{
  heading: "Did stronger aggregation help on every dataset?",
  text: "Table 1 reports 92.4% mean REDDIT-BINARY accuracy for GIN-0 and 50.0% for the comparison that averages neighbor values before running a learned network under the authors’ ten-fold protocol. GIN-0 fixes ε at zero. On MUTAG, GIN-0 reaches 89.4% and PATCHY-SAN 92.6%. The ability to retain more distinctions can make training labels easier to fit, but generalization also depends on the task and evaluation.",
  after:"The 42.4-point difference on REDDIT-BINARY is one dataset result. It does not turn stronger theoretical discrimination into a universal gain.",
  figure: {
  label: "Evaluation dataset",
  min: 1,
  max: 3,
  step: 1,
  value: 1,
  h: 200,
  alt: "Compare graph classification accuracies from Table 1 across three datasets.",
  note: "Reported Table 1 means. Epoch choice uses average cross-validation accuracy in the authors’ protocol.",
  draw: (v,g)=>{
  const {text,rect,line}=g;
  const names=[
"GIN-0",
"Mean–MLP",
"PATCHY-SAN"
], choices=[
"REDDIT-BINARY",
"MUTAG",
"NCI1"
], values=[
[
92.4,
50,
86.3
],
[
89.4,
83.5,
92.6
],
[
82.7,
80.9,
78.6
]
], units="%";
  let art=text(320,28,choices[v-1],24,'#202238',700);
  for(const [i,n] of values[v-1].entries()){
    const y=51+44*i, ink=i%2?'#6141c8':'#235cb4';
    art+=text(210,y+23,names[i],20,'#202238',650,'end')+rect(226,y,321,28,'#eee8ff',5);
    if(n>0)art+=rect(226,y,321*n/100,28,ink,5);
    art+=text(629,y+23,String(n)+units,20,ink,700,'end');
  }
  return art+line(226,45,226,183,'#8f8ca1',1.5);

},
  readout: v=>[
"REDDIT-BINARY",
"MUTAG",
"NCI1"
][v-1]+": "+[
[
92.4,
50,
86.3
],
[
89.4,
83.5,
92.6
],
[
82.7,
80.9,
78.6
]
][v-1].join(" versus ")+ "%".replace("%"," percent")
}
}
],
  takeaway: "Adding nearby clues can tell two identical lamps apart from four. Keeping a separate count for each kind of clue preserves more information about what is connected.",
  check: {
  question: "Compare [A, A, B] and [A, B, B] with one-hot features. Do mean and max tell them apart? What if you duplicate every item in the first bag?",
  answer: "Mean gives [2/3, 1/3] and [1/3, 2/3], so it can see this change in proportions. Max returns [1, 1] for both. Duplicating the first bag leaves mean and max unchanged, while the sum doubles from [2, 1] to [4, 2]."
}
};
