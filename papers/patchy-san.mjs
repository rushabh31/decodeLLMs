export default {
  id: "patchy-san",
  title: "Learning Convolutional Neural Networks for Graphs",
  authors: "Mathias Niepert et al.",
  source: "https://arxiv.org/abs/1605.05273v4",
  year: 2016,
  intro: "Two wiring diagrams show the same local pattern in different places. How can a convolution recognize it when a graph has no fixed left or right?",
  sections: [
{
  heading: "A cable diagram has no top-left corner",
  text: "A technician wants a model to spot wiring patterns in a network. An image model can inspect a square around a pixel, with a neighbor above and another to its left. Cables connect devices without giving them such an order. PATCHY-SAN turns a small region around each selected device into a consistently ordered field so a convolution can read it.",
  after:"Slide the window across the grid. Each square inside the window has a job. A filter looking for a dark pixel above a bright one can use the same two positions wherever the window lands. Applying one list of weights repeatedly in this way is a **convolution**.\nNow take a cable diagram and move a device from the left of the page to the right without reconnecting any cables. The network still works exactly as before. Any detector that treated “on the left” as important would have changed its mind for the wrong reason.\nThe paper calls the devices **nodes** and their connections **edges**. The patch is a small view of nodes and edges around a chosen center. We need a rule for its slots that survives a redrawing.",
  figure: {
  label: "Grid window center",
  min: 1,
  max: 3,
  step: 1,
  value: 2,
  h: 194,
  alt: "Move a three-by-three window across an image grid. Each grid position keeps its familiar meaning relative to the center.",
  note: "Toy grid. The same convolutional kernel is applied at every window position.",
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
  readout: v=>("The center is now column "+(v+1)+". Relative slots such as left and above still have a fixed meaning.")
}
},
{
  heading: "Choose which devices get a patch",
  text: "Start with a proposed ordering of devices based on their structural roles. Read along that list with a fixed **stride**, which is how many entries the procedure advances before taking the next center. The paper selects a fixed number of centers and pads a graph that has too few. Choosing centers determines which regions get a direct view.",
  after:"Imagine a list of six devices ranked by how many cables each has, with a rule to settle ties. Suppose the network expects three patches. A stride of one takes entries 1, 2 and 3. A stride of two takes 1, 3 and 5. The moves happen on the ranked list, so taking two steps here need not mean traveling two cables.\nA device can still appear in a patch built around a different center. Two neighboring centers may even see many of the same devices. That overlap is familiar from the grid, where adjacent windows reuse most of their pixels.",
  figure: {
  label: "Center selected",
  min: 1,
  max: 3,
  step: 1,
  value: 1,
  h: 218,
  alt: "A ranked sequence supplies the centers for repeated patch extraction.",
  note: "Schematic selection stage in Algorithm 1. The ranking is computed from graph structure.",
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
  heading: "Grow, order and trim the neighborhood",
  text: "Start a field at H. Add devices one connection away, then two connections away if more slots are needed. In the toy graph, A and B are one step away and C attaches to A at distance two.\nIf a distance band produces more candidates than slots, keep the nearer ones first and use a structural ranking within a tie. A graph with too few reachable devices gets empty positions.",
  figure: {
  label: "Receptive field size",
  min: 2,
  max: 5,
  step: 1,
  value: 3,
  h: 208,
  alt: "A rooted cable graph grows a neighborhood, then keeps exactly the requested number of slots with cropping or a dummy.",
  note: "Toy graph. Rank by distance first, then by a predetermined structural ordering for equal distances. PATCHY-SAN adds disconnected zeros when a component is too small.",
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
  after: "The paper preserves the selected links between kept devices. Node readings go into ordered positions and link readings go into an ordered grid.\nSet the field size to two. The first slot belongs to H. Only one slot remains for its two immediate neighbors. In our chosen ordering A wins the tie. Increase the size to three to admit B, then to four to reach C.\nThe fifth slot exposes a different problem. We have run out of connected devices. Adding a zero keeps the input the right length without inventing a cable. This fixed-length view is the **receptive field**, the part of the graph that can affect one local calculation.",
  aside: {
  title: "How do you break a tie?",
  body: "Rank by the distance to the root and a graph labeling such as Weisfeiler–Lehman. The implementation canonicalizes the induced patch while respecting that ranking. A canonical form chooses a consistent order for equivalent arrangements.",
  ref: "§4.3 · Algorithm 4"
}
},
{
  heading: "Run the same filter over every patch",
  text: "Suppose the three ordered readings around H are [1, 1, 0]. For the toy filter [2, 1, −1], multiply matching positions and add to get 3. The model learns its actual weights during training and reuses them at every field. Test a change in the middle reading while the other readings and weights stay fixed.",
  figure: {
  label: "Middle slot signal",
  min: 0,
  max: 2,
  step: 1,
  value: 1,
  h: 211,
  alt: "One three-slot patch feeds a shared weighted sum, and changing the middle input changes the result.",
  note: "Fictional one-channel convolution. The weights [2, 1, −1] are held fixed.",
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
  after: "If different diagrams place comparable roles in comparable slots, the same filter can detect their shared feature. The patch extraction itself does not learn those filter weights.\nSuppose an installer happened to list B ahead of A. Feeding [1, 0, 1] in place of [1, 1, 0] would give 2 + 0 − 1 = 1 for exactly the same network. The negative weight has moved onto the live reading. This two-point swing is why the order of slots matters so much."
},
{
  heading: "See which benchmark needed different fields",
  text: "For evaluation, imagine filing an entire wiring diagram under “safe” or “needs inspection.” The model must combine information from many local patches to choose one label for the diagram. The paper tests this kind of whole-graph prediction on datasets including molecules, where atoms are nodes and bonds are edges.\nOn MUTAG, Table 1 reports 88.95% for PATCHY-SAN with 10 node slots and 92.63% with 10 slots plus edge attributes, compared with 80.72% for the Weisfeiler–Lehman kernel. On NCI1 the WL kernel scored 80.22%, ahead of the 78.59% edge-attribute configuration. The paper also reports how field generation slows as neighborhoods grow.",
  after:"An edge attribute describes a connection, such as the kind of chemical bond. Compare the two PATCHY-SAN bars for MUTAG. Keeping extra information about the links adds 92.63 − 88.95 = 3.68 percentage points on this comparison. Switch to another dataset before deciding how much the extra work might be worth.",
  figure: {
  label: "Graph classification dataset",
  min: 1,
  max: 3,
  step: 1,
  value: 1,
  h: 200,
  alt: "Compare graph classification accuracy on three benchmark datasets.",
  note: "Published means in Table 1. Each result is accuracy for an entire graph, not accuracy for node labels.",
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
  takeaway: "PATCHY-SAN gives an ordinary convolution ordered, fixed-size graph neighborhoods to compare.",
  check: {
  question: "A field needs five slots but the center’s entire connected component has only three nodes. What should the method pass to the convolution?",
  answer: "Keep the three nodes in the normalized order and add two disconnected dummy positions. The convolution still receives five slots, and the padding supplies no real node or edge features.\nThe edge table will have 5 × 5 = 25 cells. Only the first three rows and first three columns can contain real connections. Every entry touching slot four or five stays zero. Borrowing devices from another component would create a misleading picture of what lies near the center."
}
};
