export default {
  id: "patchy-san",
  title: "Learning Convolutional Neural Networks for Graphs",
  authors: "Mathias Niepert et al.",
  source: "https://arxiv.org/abs/1605.05273v4",
  year: 2016,
  intro: "A filter on an image can look one square above the center. A cable network has no agreed “above” when different people draw it. PATCHY-SAN builds lists that keep useful positions by looking at the cables themselves.",
  sections: [
{
  heading: "What makes a window reproducible?",
  text: "Put a small window over a picture. “Upper left” means the same offset after we move that window. In a cable drawing, redrawing a device on the right changes its place on paper without changing any connections. PATCHY-SAN picks some starting devices, with one point called a node for each, and builds a nearby group around each. It fits the group to a fixed number of positions and puts the devices in order using the links. That ordered patch gives a learned filter a consistent list to read. A filter is a check the program applies in the same way to several patches.",
  after:"A node is a device in the toy, and an edge is its cable. Graph extraction needs to give their local pattern a consistent ordering.",
  figure: {
  label: "Grid window center",
  min: 1,
  max: 3,
  step: 1,
  value: 2,
  h: 194,
  alt: "Move a three-by-three window across an image grid. Each grid position keeps its familiar meaning relative to the center.",
  note: "Invented pixel grid. A convolution uses the same ordered weights at each position.",
  draw: (v,g)=>{
 const {text,rect}=g;

 let art='';
 for(let row=0;row<3;row++)for(let i=0;i<5;i++){
  const x=28+i*67,y=25+row*46,sel=i>=v-1&&i<=v+1;
  art+=rect(x,y,60,40,sel?'#dceaff':'#f6f5fb',4);
  if(i===v&&row===1)art+=text(x+30,y+29,'×',25,'#6141c8',700);
 }
 return art+rect(23+67*(v-1),20,207,143,'none',6,'#6141c8',3)
 +text(495,76,'Same 3 × 3 layout',24,'#202238',700)+text(495,120,'Different center',22,'#6141c8',700);

},
  readout: v=>("The center is now column "+(v+1)+". The left slot is still one square left of the center. The top slot is still one square above it.")
}
},
{
  heading: "Which nodes become centers?",
  text: "First rank six devices using a rule about their links. Moving one entry down the list at a time means that three patch centers are numbers 1, 2 and 3. Take steps of two and you get 1, 3 and 5. The number of entries you move along each time is the **stride**. Those steps go down the chosen list. When the graph cannot supply enough patches, blank slots can keep the count fixed.",
  after:"A device can be part of a neighborhood even if it never becomes the center of one. Two neighborhoods can include the same device.",
  figure: {
  label: "Center selected",
  min: 1,
  max: 3,
  step: 1,
  value: 1,
  h: 218,
  alt: "A ranked sequence supplies the centers for repeated patch extraction.",
  note: "Invented center sequence for Algorithm 1. Structural ranking and stride determine the centers.",
  draw: (v,g)=>{
  const {text,rect,circle,line}=g;
  const heads=["First center", "Next center", "Last center"], captions=["Build a neighborhood around H", "Advance by the chosen stride", "Keep a fixed number of fields"];
  const n=heads.length, left=100, cell=(640-2*left)/(n-1);
  let art=line(left,101,640-left,101,'#e6ddff',6)+line(left,101,left+(v-1)*cell,101,'#6141c8',6);
  for(let i=0;i<n;i++){
    const x=left+i*cell, color=i+1<=v?'#6141c8':'#a8a2b6';
    art+=text(x,43,heads[i],21,'#202238',700)+circle(x,101,19,i+1<=v?'#e6ddff':'#f4f1f8',color,3);
    if(i+1===v)art+=circle(x,101,8,color);
  }
  return art+rect(25,149,590,47,'#dceaff',8)+text(320,180,captions[v-1],21,'#235cb4',700);

},
  readout: v=>["Build a neighborhood around H", "Advance by the chosen stride", "Keep a fixed number of fields"][v-1]
}
},
{
  heading: "What fills the slots around H?",
  text: "Keep H at the first slot. A and B lie one edge away, while C lies two away through A. With two slots, A wins the tie by the chosen ordering. With three, B joins. Four can include C. A fifth asks for another reachable node, so it gets a disconnected zero.\nThe output retains real edges among the selected nodes. It provides one ordered list of node attributes and a matching square array of edge attributes.",
  figure: {
  label: "Receptive field size",
  min: 2,
  max: 5,
  step: 1,
  value: 3,
  h: 208,
  alt: "A rooted cable graph grows a neighborhood, then keeps exactly the requested number of slots with cropping or a dummy.",
  note: "Toy receptive field. Distance sets the main ranking and a structural label breaks ties within a band.",
  draw: (v,g)=>{
 const {text,rect,circle,line}=g;
 const nodes=[[141,93,'H'],[65,49,'A'],[221,53,'B'],[45,134,'C']];
 let art='';
 for(const [a,b] of [[0,1],[0,2],[1,3]])art+=line(nodes[a][0],nodes[a][1],nodes[b][0],nodes[b][1],'#a5a4b9',3);
 for(const [i,[x,y,n]] of nodes.entries()){
  const active=i<v;
  art+=circle(x,y,22,active?'#dceaff':'#f4edf5',active?'#235cb4':'#ba3863',2)+text(x,y+8,n,24,active?'#235cb4':'#ba3863',700);
 }
 art+=text(136,185,'Rooted cable graph',22,'#202238',700)+text(454,36,'Ordered field',22,'#202238',700);
 for(let i=0;i<v;i++){
  const x=300+i*65, lab=i<4?nodes[i][2]:'0';
  art+=rect(x,63,55,55,i<4?'#e6ddff':'#f4edf5',7)+text(x+28,100,lab,24,i<4?'#6141c8':'#ba3863',700);
 }
 return art+text(454,161,v===5?'Pad one slot':v<4?'Crop excess nodes':'All real nodes fit',22,'#202238',700);

},
  readout: v=>v===5?"Four real nodes and one disconnected padding slot.":v+" real nodes, including the root."
},
  after: "The padding keeps the array shape fixed without introducing any real neighbors.",
  aside: {
  title: "How do you break a tie?",
  body: "Use distance to the root followed by graph labeling, such as Weisfeiler–Lehman. Canonicalization gives a consistent order for equivalent induced patches while respecting this ranking.",
  ref: "§4.3 · Algorithm 4"
}
},
{
  heading: "Why does the filter care about slot order?",
  text: "Apply the toy weights [2, 1, −1] to ordered readings [1, 1, 0]. The response is 2 × 1 + 1 × 1 − 1 × 0 = 3. If the same devices arrived in arbitrary order as [1, 0, 1], the value would fall to 1. A filter needs comparable node roles to stay in comparable slots across equivalent graphs.\nThe field extraction sets the order and the training loss learns the convolutional weights.",
  figure: {
  label: "Middle slot signal",
  min: 0,
  max: 2,
  step: 1,
  value: 1,
  h: 211,
  alt: "One three-slot patch feeds a shared weighted sum, and changing the middle input changes the result.",
  note: "Invented one-channel field and fixed filter. Move only the middle feature.",
  draw: (v,g)=>{
 const {text,rect,flow}=g;
 let art='';
 const vals=[1,v,0], weights=['× 2','× 1','× (−1)'];
 for(let i=0;i<3;i++){
  const x=119+i*109, ink=i===1?'#6141c8':'#235cb4';
  art+=text(x+45,28,['H','A','B'][i],23,'#202238',700)  +rect(x,46,91,44,'#dceaff',8)+text(x+45,77,vals[i],25,ink,700)
    +text(x+45,120,weights[i],21,'#202238',700);
 }
 return art+flow(443,69,488,69)+rect(500,42,119,69,'#c8f2e6',9)+text(559,83,2+v,34,'#00796e',700)  +rect(519,94,80,7,'#fff',3)+rect(519,94,80*(2+v)/4,7,'#00796e',3)
  +text(320,185,'The same slot weights apply to the next patch',23,'#202238',700);

},
  readout: v=>"1 × 2 + "+v+" × 1 + 0 × (−1) = "+(2+v)+". The order gives each weight a consistent slot."
},
  after: "A stable order gives training a chance to reuse those position-specific weights across patches."
},
{
  heading: "When did real edge attributes help?",
  text: "On MUTAG, Table 1 reports 88.95% graph accuracy with 10 node slots and 92.63% after adding edge attributes, a gap of 3.68 points. The Weisfeiler–Lehman kernel scores 80.72%. This set represents molecules as atoms and bonds. On NCI1 the WL kernel reaches 80.22% compared with 78.59% for the edge-attribute PATCHY-SAN configuration.\nGraph classification grades the whole object. The extra link features provide different information from the node rows, but their value depends on the task and costs time to construct.",
  after:"The paper measures field-construction time separately because larger fields can make preprocessing more expensive.",
  figure: {
  label: "Graph classification dataset",
  min: 1,
  max: 3,
  step: 1,
  value: 1,
  h: 200,
  alt: "Compare graph classification accuracy on three benchmark datasets.",
  note: "Reported Table 1 whole-graph accuracy.",
  draw: (v,g)=>{
  const {text,rect,line}=g;
  const names=[
"WL kernel",
"Nodes, k = 10",
"Nodes + edges"
], choices=[
"MUTAG",
"NCI1",
"PROTEIN"
], values=[
[
80.72,
88.95,
92.63
],
[
80.22,
76.34,
78.59
],
[
72.92,
75,
75.89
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
"MUTAG",
"NCI1",
"PROTEIN"
][v-1]+": "+[
[
80.72,
88.95,
92.63
],
[
80.22,
76.34,
78.59
],
[
72.92,
75,
75.89
]
][v-1].join(" versus ")+ "%".replace("%"," percent")
}
}
],
  takeaway: "PATCHY-SAN builds a consistently ordered list around each chosen graph point. A learned filter can look for the same cable pattern in several such lists.",
  check: {
  question: "H has only two reachable neighbors in its entire component, but the filter expects five slots. What does the node list and edge array contain?",
  answer: "Place H and the two neighbors in the normalized order and add two disconnected zero slots. Only the first three rows and columns of the 5 × 5 edge array can contain real edges. Every entry touching padding stays zero."
}
};
