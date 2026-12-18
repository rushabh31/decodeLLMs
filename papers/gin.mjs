export default {
  id: "gin",
  title: "How Powerful are Graph Neural Networks?",
  authors: "Keyulu Xu et al.",
  source: "https://arxiv.org/abs/1810.00826v3",
  year: 2018,
  intro: "One hub has two identical neighbors and another has four. Will the graph network still know which hub it saw after it combines the neighbors into one number?",
  sections: [
{
  heading: "Which neighborhood has more neighbors?",
  text: "A technician is choosing a power supply for a hub. Each connected device draws one unit of power. A supply rated for three units can safely run two such devices. Four would overload it. Could a program tell which wiring diagram needs the larger supply?\nDraw every device and hub as a dot, called a **node**. A cable between dots is an **edge**. Focus on the hub for a moment. We will call this particular node the **root** and the devices one cable away its **neighbors**.\nTwo networks have a hub with several devices of type A. One hub has two copies of that neighbor feature. Another has four. A graph network often compresses the neighbor list before it makes a decision. This step is called **aggregation**. Can its summary remember how many devices it saw?",
  figure: {
  label: "Neighbor list under review",
  min: 1,
  max: 2,
  step: 1,
  value: 1,
  h: 226,
  alt: "A target node changes from two identical neighbors to four while features stay fixed.",
  note: "Toy rooted graphs. Blue circles represent distinct graph nodes with the same feature A.",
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
  after: "A bag of features that keeps repeated copies is called a **multiset**. Reordering it leaves the same bag, but adding another copy changes it.\nImagine an installer swapping the order in which the cables are listed. The power requirement should stay the same. Adding another live cable really does change the requirement. A useful summary for this job must ignore the first change and detect the second."
},
{
  heading: "See which summaries forget the count",
  text: "Give each A device value 1. The mean of [1, 1] is 1 and the mean of [1, 1, 1, 1] is also 1. The largest value in each list is 1 too. Sum gives 2 and 4. A later transformation cannot undo a collision if it sees the identical summary in both cases.",
  figure: {
  label: "Aggregation rule",
  min: 1,
  max: 3,
  step: 1,
  value: 3,
  h: 227,
  alt: "Compare the mean, maximum and sum of two or four identical feature values.",
  note: "Fictional scalar embedding A = 1. This example isolates the effect of repetition. A raw sum can collide on other inputs.",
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
  after: "An **injective** summary sends any two different bags in its domain to different outputs. The paper proves that a sum with a suitable encoding can be injective when the bag size has a fixed upper limit and the possible feature types can be listed one by one.\nHere a **collision** means that two different inputs give the same summary. If the summary feeds an alarm with a threshold of three, the sums trigger the alarm for the larger installation alone. The means send a 1 to the alarm both times. No single threshold applied to that 1 can give two different decisions.\nThe assumptions about the input matter. Give a type B device the value 2, and one B now has the same raw sum as two A devices. That is fine for total power. It would be a problem if we needed an inventory of devices by type.",
  aside: {
  title: "Why does the encoding matter?",
  formula: "f(A) = [1, 0], f(B) = [0, 1]",
  body: "The sum of these toy feature vectors counts copies of each category. Raw scalar sums can collide, for example [1, 3] and [2, 2] both sum to 4.",
  ref: "Lemma 5 and Appendix D"
}
},
{
  heading: "Keep the root in the calculation",
  text: "To keep an inventory, give each device two slots, one per type. Write A as [1, 0] and B as [0, 1]. These are **one-hot features** because exactly one slot is switched on. Adding two A devices gives [2, 0]. Now we have to decide what to do with the hub’s own type.\nThe Graph Isomorphism Network, or **GIN**, sums neighbors and adds the root’s features with a separate multiplier, 1 + ε. Then a learned neural network transforms the result. For the toy root B with two A neighbors, these operations supply [2, 1] to the learned transformation when ε is zero. Try increasing the root term.",
  after:"The Greek letter ε, pronounced epsilon, adjusts how heavily the center counts. At ε = 1, multiply [0, 1] by two and add [2, 0] to get [2, 2]. No extra B device has appeared. The update is giving the root extra emphasis.\nThe next operation is a small network called a **multilayer perceptron**, or MLP. It mixes these slots with learned weights and applies nonlinear functions. During training it can learn to respond strongly to particular combinations of hub and device types.",
  figure: {
  label: "Root emphasis ε",
  min: 0,
  max: 2,
  step: 1,
  value: 0,
  h: 196,
  alt: "A fixed pair of A neighbors combines with a B root as the root weight changes.",
  note: "Toy features A = [1, 0] and B = [0, 1]. The MLP is omitted here to show the vector it receives.",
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
  heading: "Repeat the update, then read the whole graph",
  text: "One round gives the hub information from one link away. Another can bring in what the neighbors already learned. For graph classification, the paper pools node representations from several rounds so it can use local and wider clues together. Its theoretical comparison is to the one-dimensional Weisfeiler–Lehman refinement test, which gives each node a new color using its old color and its neighbors’ color bag.",
  figure: {
  label: "Color-refinement rounds",
  min: 0,
  max: 3,
  step: 1,
  value: 1,
  h: 233,
  alt: "A six-cycle and two separate triangles retain the same node color counts under degree-based color refinement.",
  note: "Constructed 1-WL limitation. All nodes begin with the same feature. Both graphs have six vertices of degree two.",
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
  after: "The cycle and the two triangles differ in connectivity. Their colors still match round after round. This is a limit of the refinement test and the neighborhood-aggregation models in the paper’s setting.\nTry describing the first update using just the information available to one dot. In either drawing its report reads “I have two neighbors, both blue.” The next round only changes the name of the color in that sentence. Whether those neighbors also have a cable directly between them is the missing fact."
},
{
  heading: "Separate fitting from generalization",
  text: "A model that gives exactly the same internal description to two graphs with opposite labels has to make at least one mistake. Avoiding such collisions can help it **fit** the examples it has already seen. Predicting labels on unfamiliar graphs is a second challenge, called **generalization**.\nTable 1 reports GIN-0 at 92.4% on REDDIT-BINARY, compared with 50.0% for the mean–MLP variant in the authors’ setup. On MUTAG, GIN-0 scores 89.4%, against 92.6% for the PATCHY-SAN comparison. Better ability to distinguish neighborhoods can help fit the inputs. Which model predicts new labels better still depends on the dataset and training setup.",
  after:"GIN-0 fixes the root adjustment at zero. For REDDIT-BINARY, compare its result with the one for the model using a mean before the MLP. The 42.4 percentage point gap is striking. Switch datasets and check whether that gap survives. The choice of summary has consequences that depend on what the labels ask the model to recognize.",
  figure: {
  label: "Evaluation dataset",
  min: 1,
  max: 3,
  step: 1,
  value: 1,
  h: 200,
  alt: "Compare graph classification accuracies from Table 1 across three datasets.",
  note: "Published mean accuracies. Ten-fold evaluation protocol, with the choice of epoch informed by average cross-validation accuracy.",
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
  takeaway: "A graph network can distinguish only what its neighbor summaries, updates and readout preserve.",
  check: {
  question: "If two hubs have neighbor bags [A, A, B] and [A, B, B], can mean distinguish them with one-hot features? What would max report?",
  answer: "Yes. Their mean vectors are [2/3, 1/3] and [1/3, 2/3]. Both coordinatewise maxima are [1, 1], so max keeps the same set of feature types and forgets which type appeared twice.\nAdd the one-hot vectors first. The two sums are [2, 1] and [1, 2]. Because both bags contain three items, dividing by three preserves the difference. Doubling every entry of the first bag instead would double both its sum and its size, leaving its mean unchanged."
}
};
