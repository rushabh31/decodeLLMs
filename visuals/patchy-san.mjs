export default [
{
  label: "Grid window center",
  min: 1,
  max: 3,
  step: 1,
  value: 2,
  h: 194,
  alt: "Move a three-by-three window across an image grid. Each grid position keeps its familiar meaning relative to the center.",
  note: "Toy image patch. Moving the center preserves each local offset. The graph procedure has to choose comparable roles without those coordinates.",
  draw: (v,g)=>{
 const {text,rect}=g;
 for(let i=0;i<7;i++){}
 let art='';
 for(let row=0;row<3;row++)for(let i=0;i<5;i++){
  const x=28+i*67,y=25+row*46,sel=i>=v-1&&i<=v+1;
  art+=rect(x,y,60,40,sel?'#dceaff':'#f6f5fb',4);
  if(i===v&&row===1)art+=text(x+30,y+29,'×',25,'#6141c8',700);
 }
 return art+rect(23+67*(v-1),20,207,143,'none',6,'#6141c8',3)
 +text(495,76,'Same 3 × 3 layout',24,'#202238',700)+text(495,120,'Different center',22,'#6141c8',700);

},
  readout: v=>("The center is now column "+(v+1)+". Relative slots such as left and above still have a fixed meaning."),
  section: 1,
  refs: [
[
"1",
1
]
]
},
{
  label: "Pipeline stage",
  min: 1,
  max: 3,
  step: 1,
  value: 1,
  h: 218,
  alt: "Trace the center selection, rooted fields and convolution stages.",
  note: "Original algorithm schematic. Selection finds patch centers on a ranked list, then the separate breadth-first and normalization procedures determine what each patch contains.",
  draw: (v,g)=>{
  const {text,rect,circle,line}=g;
  const heads=["Select", "Assemble", "Convolve"], captions=["Rank centers and keep a fixed-width sequence", "Grow and order a field around each center", "Share filter weights across the ordered fields"];
  const n=heads.length, left=100, cell=(640-2*left)/(n-1);
  let art=line(left,101,640-left,101,'#e6ddff',6)+line(left,101,left+(v-1)*cell,101,'#6141c8',6);
  for(let i=0;i<n;i++){
    const x=left+i*cell, color=i+1<=v?'#6141c8':'#a8a2b6';
    art+=text(x,43,heads[i],21,'#202238',700)+circle(x,101,19,i+1<=v?'#e6ddff':'#f4f1f8',color,3);
    if(i+1===v)art+=circle(x,101,8,color);
  }
  return art+rect(25,149,590,47,'#dceaff',8)+text(320,180,captions[v-1],21,'#235cb4',700);

},
  readout: v=>["Rank centers and keep a fixed-width sequence", "Grow and order a field around each center", "Share filter weights across the ordered fields"][v-1],
  section: 2,
  refs: [
[
"2",
2
]
]
},
{
  label: "Slots in the normalized field",
  min: 2,
  max: 5,
  step: 1,
  value: 3,
  h: 248,
  alt: "An ordered node row and symmetric edge grid expose the actual tensors sent into the network.",
  note: "Figure 3 uses k node positions and k by k edge positions. Toy links H–A, H–B and A–C. Empty cells indicate no retained link, including every link to the dummy.",
  draw: (v,g)=>{
 const {text,rect}=g;
 const ids=['H','A','B','C','0'];
 const links=[[0,1],[0,2],[1,3]];
 let art=text(154,34,'Node field · k slots',23,'#202238',700)+text(476,34,'Edge field · k × k',23,'#202238',700);
 for(let i=0;i<v;i++){
  const x=10+i*57,z=ids[i];
  art+=rect(x,66,50,44,i===4?'#ffdeeb':'#dceaff',6)+text(x+25,95,z,23,i===4?'#ba3863':'#235cb4',700);
  art+=text(411+i*30,72,z,18,'#202238',700)+text(385,103+i*30,z,18,'#202238',700);
  for(let j=0;j<v;j++){
   const set=links.some(([a,b])=>(i===a&&j===b)||(i===b&&j===a));
   art+=rect(397+j*30,81+i*30,27,27,set?'#6141c8':'#f1edfa',3)
    +text(410+j*30,101+i*30,set?'1':'0',17,set?'#fff':'#61667a',650);
  }
 }
 art+=text(156,152,v===5?'Final slot is padding':'Kept nodes in order',22,'#6141c8',700);
 return art;

},
  readout: v=>v+" node slots and "+(v*v)+" ordered edge slots. "+(v===5?"The dummy row and column are all zero.":"Only links between the retained nodes are represented."),
  section: 3,
  refs: [
[
"3",
5
]
]
},
{
  label: "Field size",
  min: 1,
  max: 6,
  step: 1,
  value: 2,
  h: 240,
  alt: "Approximate throughput on the torus, random graph and Enron email graph for selected field sizes.",
  note: "Approximate Figure 4 rates for three of seven graph families. Check how much preparation throughput changes for larger normalized fields.",
  draw: (v,g)=>{
 const {text,rect,line}=g;
 const sizes=[5,10,20,30,40,50],names=['Torus','Random graph','Enron email'];
 const rates=[[4300,3200,550],[2300,1600,400],[1500,900,300],[1100,550,200],[800,350,150],[650,300,100]][v-1];
 let art=text(320,28,'k = '+sizes[v-1]+' nodes per field',24,'#202238',700);
 for(let i=0;i<3;i++){
  const y=53+49*i,ink=['#6141c8','#235cb4','#00796e'][i];
  art+=text(174,y+24,names[i],22,'#202238',650,'end')+rect(188,y,320,30,'#eee8ff',6)+rect(188,y,320*rates[i]/4500,30,ink,6)
    +text(624,y+23,'≈'+rates[i],22,ink,700,'end');
 }
 return art+text(348,220,'Fields per second',21,'#202238',700);

},
  readout: v=>["Smallest fields in the plot.","Rates vary by graph family.","Larger fields need more local work.","The traces continue to fall.","Throughput is below the values at k = 10.","The largest tested fields cost the most to prepare in this experiment."][v-1],
  section: 4,
  refs: [
[
"4",
6
]
]
},
{
  label: "Prototype structure",
  min: 1,
  max: 4,
  step: 1,
  value: 1,
  h: 238,
  alt: "Schematic adjacency patterns for a grid, a star, dense books-network motif and sparse random neighborhood.",
  note: "Figure 5 pairs learned weights with examples. The invented adjacency tables highlight a star’s common center and the relationships repeated in a grid.",
  draw: (v,g)=>{
 const {text,line,circle,rect}=g;
 const names=['Torus grid','Attachment star','Books co-purchases','Random graph'];
 const xy=[[100,80],[165,55],[230,80],[230,151],[165,185],[100,151]], pairs=[
 [[0,1],[1,2],[2,3],[3,4],[4,5],[5,0],[1,4]],
 [[0,1],[0,2],[0,3],[0,4],[0,5]],
 [[0,1],[0,2],[0,3],[0,4],[1,2],[1,3],[2,3],[3,4],[4,5]],
 [[0,1],[1,4],[4,5],[2,3]]
 ][v-1];
 let art=text(320,29,names[v-1],24,'#202238',700);
 for(const [a,b] of pairs)art+=line(...xy[a],...xy[b],'#6141c8',3);
 for(const [x,y] of xy)art+=circle(x,y,10,'#dceaff','#235cb4',2);
 for(let i=0;i<6;i++)for(let j=0;j<6;j++){
  const exists=pairs.some(([a,b])=>(i===a&&j===b)||(i===b&&j===a));
  art+=rect(385+23*j,50+23*i,20,20,exists?'#6141c8':'#eee8ff',2);
 }
 return art+text(165,218,'Illustrative graph',22,'#202238',700)+text(455,218,'Ordered adjacency',22,'#202238',700);

},
  readout: v=>["A periodic grid has lattice-like local fields.","One highly connected root yields a star-like field.","Dense local links give a more filled adjacency pattern.","Some patterns are sparse and disconnected."][v-1],
  section: 5,
  refs: [
[
"5",
7
]
]
},
{
  label: "Number devices in either order",
  min: 1,
  max: 2,
  step: 1,
  value: 1,
  h: 246,
  alt: "Rename the same rooted circuit and compare raw identifiers with roles in the normalized patch.",
  note: "Toy labeled patch with distinct structural roles. The illustrative labels, distances and edge arrangement are held fixed. Algorithm 4 also handles tied labels through canonicalization.",
  draw: (v,g)=>{

  const {text,rect,circle,line}=g;
  const ids=v===1?['1','2','3','4']:['4','1','3','2'], roles=['Hub','Near A','Near B','Far'];
  const pts=[[142,103],[76,61],[207,61],[49,152]];
  let art=text(164,27,'Input device IDs',23,'#202238',700)+text(492,27,'Normalized roles',23,'#202238',700);
  for(const [a,b] of [[0,1],[0,2],[1,3]])art+=line(...pts[a],...pts[b],'#a4a0ba',3);
  for(const [i,[x,y]] of pts.entries())art+=circle(x,y,20,'#dceaff','#235cb4',2)+text(x,y+8,ids[i],23,'#235cb4',700);
  const orders=[...ids].sort();
  for(const [i,name] of roles.entries()){
    const y=45+41*i;
    art+=text(340,y+24,'ID '+ids[i],20,'#235cb4',650,'end')+rect(358,y,260,35,'#e6ddff',6)
      +text(489,y+25,name,21,'#6141c8',700);
    art+=line(310,45+41*orders.indexOf(ids[i])+16,354,y+17,i%2?'#235cb4':'#6141c8',2);
  }
  return art+text(320,224,'Positions follow structural roles',22,'#202238',700);

},
  readout: v=>v===1?"The root appears first in the paper’s normalized order.":"The root is now numbered four but remains in the first slot. Renaming preserved the graph.",
  section: 3,
  refs: [

]
}
];
