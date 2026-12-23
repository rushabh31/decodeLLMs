export default [
{
  label: "Unfolding depth",
  min: 0,
  max: 2,
  step: 1,
  value: 1,
  h: 248,
  alt: "Expand one graph node into one and two rounds of its local rooted unfolding.",
  note: "Schematic adaptation of Figure 1. The same original node can recur in multiple branches of the unfolding, and each aggregation round can reach one edge farther.",
  draw: (v,g)=>{
 const {text,line,circle}=g;
 const pts=[[320,48,'H'],[190,115,'A'],[450,115,'B'],[121,181,'H'],[258,181,'C'],[383,181,'H'],[519,181,'D']];
 const links=[[0,1],[0,2],[1,3],[1,4],[2,5],[2,6]];
 let art='';
 for(const [i,[a,b]] of links.entries()){
  const [x,y]=pts[a],[p,q]=pts[b],enable=(i<2?1:2)<=v;
  art+=line(x,y,p,q,enable?'#6141c8':'#eee8ff',enable?4:2);
 }
 for(const [i,[x,y,n]] of pts.entries()){
  const enable=(i===0?0:i<=2?1:2)<=v;
  art+=circle(x,y,19,enable?'#dceaff':'#f6f5fb',enable?'#235cb4':'#f6f5fb',2);
  if(enable)art+=text(x,y+7,n,20,'#235cb4',700);
 }
 return art+text(320,228,v===0?'Own feature':v===1?'First-hop neighbor features':'Second-hop nodes can repeat',23,'#202238',700);

},
  readout: v=>["The hub starts from its own feature.","One update uses information from A and B.","When expanding the two neighbors, the original hub occurs again in both branches."][v],
  section: 1,
  refs: [
[
"1",
3
]
]
},
{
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
  readout: v=>v===0?"Both start with six copies of the same feature.":"Every node still sees two neighbors of the same color, so both color histograms stay identical.",
  section: 2,
  refs: [

]
},
{
  label: "Feature bag",
  min: 1,
  max: 2,
  step: 1,
  value: 1,
  h: 206,
  alt: "Compare base-four codes for the bags A,A,B and A,B,B.",
  note: "Invented counts for the positional encoding in Appendix D. Read each place as a feature’s count. A large enough base prevents a repeated type from carrying into the next place.",
  draw: (v,g)=>{
 const {text,rect,circle}=g;
 const a=v===1?2:1,b=3-a;
 let art=text(320,28,v===1?'Bag A, A, B':'Bag A, B, B',25,'#202238',700);
 for(let i=0;i<3;i++){
  const x=179+i*140,isA=i<a;
  art+=circle(x,77,25,isA?'#dceaff':'#c8f2e6',isA?'#235cb4':'#00796e',2)+text(x,85,isA?'A':'B',23,isA?'#235cb4':'#00796e',700);
 }
 return art+rect(67,128,506,55,'#e6ddff',7)+text(320,164,a+' × 1/4 + '+b+' × 1/16 = '+(4*a+b)+'/16',25,'#6141c8',700);

},
  readout: v=>v===1?"Two A features and one B feature give 9/16.":"One A feature and two B features give 6/16.",
  section: 3,
  refs: [

]
},
{
  label: "Information kept",
  min: 1,
  max: 3,
  step: 1,
  value: 1,
  h: 235,
  alt: "Use four A and two B features to compare what a sum, a mean and a maximum retain.",
  note: "Adapted from Figure 2. A and B represent distinct categorical features. The dot counts in the middle display depict a reduced ratio, not a recovered absolute count.",
  draw: (v,g)=>{
 const {text,circle}=g;
 let art=text(169,36,'Input multiset',23,'#202238',700)+text(481,36,['Sum · counts','Mean · proportions','Max · membership'][v-1],23,'#202238',700);
 const sets=[[4,2],[[4,2],[2,1],[1,1]][v-1]];
 for(const [i,[a,b]] of sets.entries()){
  for(let j=0;j<a+b;j++){
   const x=95+310*i+(j%4)*46,y=91+50*Math.floor(j/4),ink=j<a?'#235cb4':'#6141c8';
   art+=circle(x,y,18,j<a?'#dceaff':'#e6ddff',ink,2)+text(x,y+7,j<a?'A':'B',21,ink,700);
  }
 }
 return art+text(320,216,['Keep all 4 A and 2 B counts','Keep the 2-to-1 proportion','Keep that both types appear'][v-1],22,'#202238',700);

},
  readout: v=>["The output can preserve counts when features have an appropriate encoding.","The output preserves relative composition rather than total size.","The summary preserves the presence of the two feature types."][v-1],
  section: 4,
  refs: [
[
"2",
6
]
]
},
{
  label: "Graph pair in Figure 3",
  min: 1,
  max: 3,
  step: 1,
  value: 2,
  h: 236,
  alt: "Compare three pairs of rooted graphs to see when mean and max ignore changes in their neighbor bags.",
  note: "Redrawn from Figure 3. Features A and B stand for the two source colors. “Collide” means the two summaries are identical for that rule at the depicted root.",
  draw: (v,g)=>{
 const {text,circle,line}=g;
 const pairs=[[['A','A'],['A','A','A']],[['A','B'],['A','B','B']],[['A','B'],['A','A','B','B']]];
 let art='';
 for(const [i,bag] of pairs[v-1].entries()){
   const cx=159+i*323;
   for(const [j,letter] of bag.entries()){
     const x=cx+(j-(bag.length-1)/2)*63,y=69;
     const ink=letter==='A'?'#235cb4':'#6141c8';
     art+=line(cx,136,x,y,'#b8afcf',2.5)+circle(x,y,20,letter==='A'?'#dceaff':'#e6ddff',ink,2)+text(x,y+7,letter,20,ink,700);
   }
   art+=circle(cx,145,21,'#c8f2e6','#00796e',2)+text(cx,152,'Root',17,'#00796e',700);
 }
 return art+text(320,213,v===2?'Max collides. Mean can separate.':'Both mean and max collide.',23,'#202238',700);

},
  readout: v=>["Two versus three copies of one feature give the same mean and max.","Adding a copy of B changes the proportions but not the membership.","Duplicating the whole bag leaves both proportions and membership unchanged."][v-1],
  section: 4,
  refs: [
[
"3",
6
]
]
},
{
  label: "Training dataset",
  min: 1,
  max: 5,
  step: 1,
  value: 4,
  h: 226,
  alt: "Compare schematic late-training accuracy patterns of sum and mean variants on the five datasets in Figure 4.",
  note: "Approximate late-training values read from Figure 4. The graph shows selected curves near the end of training. It does not show held-out accuracy.",
  draw: (v,g)=>{
 const {text,rect}=g;
 const data=['PROTEINS','NCI1','PTC','IMDB-BINARY','REDDIT-BINARY'];
 const a=[[100,80],[100,87],[100,98],[94,92],[99,50]][v-1];
 let art=text(320,31,data[v-1]+' · training',24,'#202238',700);
 for(const [i,x] of a.entries()){
  const y=56+55*i,ink=i?'#235cb4':'#6141c8';
  art+=text(189,y+26,i?'Mean–MLP':'Sum–MLP',22,'#202238',700,'end')+rect(210,y,328,35,'#f3eefb',6)
     +rect(210,y,3.28*x,35,ink,6)+text(627,y+26,'≈'+x+'%',22,ink,700,'end');
 }
 return art+text(210,205,'0%',20,'#61667a')+text(537,205,'100%',20,'#61667a');

},
  readout: v=>["Sum fits nearly all training labels; the mean curve is lower.","The fit gap remains on NCI1.","On PTC the curves approach similar training accuracy.","This is the harder case for perfect fit even with sum and the WL kernel.","The mean curve stays near 50% while the sum–MLP fits many more training labels."][v-1],
  section: 5,
  refs: [
[
"4",
9
]
]
},
{
  label: "Copies of the whole node-feature bag",
  min: 1,
  max: 3,
  step: 1,
  value: 2,
  h: 245,
  alt: "Repeat a graph-level bag with two A features and one B and compare the information preserved by mean and sum readouts.",
  note: "Fictional one-hot features. The same local node labels reach readout in every copy. Mean erases multiplicity in this exercise, which is why an injective readout is a separate condition.",
  draw: (v,g)=>{

  const {text,rect,circle}=g;
  let art=text(320,30,'Whole-graph readout',25,'#202238',700);
  for(let i=0;i<v;i++){
    const x=39+197*i;
    art+=rect(x,49,172,63,'#f4eefb',8);
    for(let j=0;j<3;j++)art+=circle(x+40+j*46,80,15,j===2?'#6141c8':'#235cb4');
  }
  return art+text(176,161,'Mean',22,'#202238',700)+text(478,161,'Sum',22,'#202238',700)
    +rect(61,176,231,46,'#e6ddff',8)+text(176,207,'[⅔, ⅓]',26,'#6141c8',700)
    +rect(362,176,231,46,'#dceaff',8)+text(478,207,'['+2*v+', '+v+']',26,'#235cb4',700);

},
  readout: v=>"Repeating the bag "+v+" time"+(v===1?"":"s")+" leaves the mean [⅔, ⅓] unchanged. The sum counts "+2*v+" A features and "+v+" B features.",
  section: 2,
  refs: [

]
}
];
