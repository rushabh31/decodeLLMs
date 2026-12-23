export default [
  {
    section:1,refs:[['1',2]],
    label:'GraphSAGE step',min:1,max:3,step:1,value:1,h:235,
    alt:'Sample posts from two hops, combine from the outside in, and predict a label only after creating the target embedding.',
    note:'Schematic adaptation of Figure 1. The feature list can support a graph-context objective or a task prediction.',
    draw:(v,g)=>{
      const {text,rect,line,circle,flow}=g;
      const pts=[[85,121],[201,72],[201,171],[324,37],[324,103],[324,143],[324,201],[456,52],[474,169]];
      const edges=[[0,1],[0,2],[1,3],[1,4],[2,5],[2,6],[3,7],[6,8]];
      let art='';
      for(const [i,[a,b]] of edges.entries()){
        const [x,y]=pts[a],[p,q]=pts[b],sel=i<6&&v<3;
        art+=sel?v===1?flow(x,y,p,q,'#6746ce',2.3):flow(p,q,x,y,'#00796e',2.3):line(x,y,p,q,'#dfd9ec',2);
      }
      for(const [i,[x,y]] of pts.entries())art+=circle(x,y,i===0?24:13,i===0?'#6746ce':i<7&&v<3?'#c8f2e6':'#f1eef7',i===0?'#6746ce':i<7&&v<3?'#00796e':'#d2c9e2',2);
      art+=text(85,129,'New',17,'#fff',700);
      if(v===3){
        art+=flow(111,121,464,121,'#6746ce',2.5)+rect(476,91,140,58,'#e6ddff',7);
        for(let i=0;i<5;i++)art+=rect(492+i*20,107,13,25,i%2?'#00796e':'#6746ce',3);
        art+=line(545,151,494,181,'#00796e',2)+line(545,151,597,181,'#285db5',2);
        art+=text(488,205,'Context',21,'#00796e',700)+text(597,205,'Topic',21,'#285db5',700);
      }
      return art+text(544,38,['Sample','Aggregate','Predict'][v-1],25,'#4935a0',700);
    },
    readout:v=>['Sample outward from the new node.','Summarize sampled neighbors, starting with the outermost ones.','Use the target embedding to compute a prediction.'][v-1]
  },
  {
    section:2,refs:[],
    label:'Neighborhood summary',min:1,max:2,step:1,value:1,h:217,
    alt:'Mean and max pooling summarize the same three transformed running cues differently.',
    note:'Fictional post features, following §3.3. The scale runs from zero to one for both summaries.',
    draw:(v,g)=>{
      const {text,rect,line}=g;
      let art=text(147,28,'Neighbors',23,'#202238',700)+text(464,28,v===1?'Mean':'Max pooling',23,'#4935a0',700);
      for(const [i,x] of [.9,.1,.1].entries()){
        const y=50+i*48;
        art+=rect(24,y,233,30,'#dceaff',5)+rect(24,y,233*x,30,'#285db5',5)+text(281,y+23,x.toFixed(1),21,'#285db5',700,'start');
      }
      const r=v===1?(1.1/3):.9;
      return art+line(331,49,331,182,'#e6ddff',2)+rect(374,94,171,39,'#e6ddff',7)+rect(374,94,171*r,39,'#6746ce',7)
        +text(598,121,r.toFixed(2),23,'#4935a0',700)+text(320,203,'Identical inputs',22,'#202238',700);
    },
    readout:v=>v===1?'The mean counts all three cues equally.':'Max pooling keeps the strongest cue in this coordinate.'
  },
  {
    section:3,refs:[],
    label:'Training pair',min:1,max:2,step:1,value:1,h:217,
    alt:'A random walk finds a positive pair and a background sample supplies a negative pair for unsupervised graph embedding training.',
    note:'Toy network explaining §3.2. The walk defines positive examples, and the loss drives dot products in opposite directions for the two pairs.',
    draw:(v,g)=>{
      const {text,circle,line,flow,path}=g;
      const a=[[81,113],[198,80],[323,119],[448,79],[555,133]];
      let art='';
      for(const [i,[p,q]] of [[0,1],[1,2],[2,3],[3,4]].entries())art+=i<2&&v===1?flow(...a[p],...a[q],'#00796e',3):line(...a[p],...a[q],'#ded8ec',3);
      if(v===2)art+=path('M93 123 Q330 199 541 145','#b52e62',3);
      for(const [i,[x,y]] of a.entries()){
        const used=i===0||i===(v===1?2:4),ink=v===1?'#00796e':'#b52e62';
        art+=circle(x,y,20,used?(v===1?'#c8f2e6':'#ffdeeb'):'#eeeaf6',used?ink:'#d3cee3',2)
          +text(x,y+7,'ABCDE'[i],21,used?ink:'#686982',700);
      }
      return art+text(320,28,v===1?'Near on a random walk':'Background sample',25,'#4935a0',700)
        +text(320,204,v===1?'Push A and C toward a higher dot product':'Push A and E toward a lower dot product',23,'#202238',700);
    },
    readout:v=>v===1?'Co-occurrence gives a positive pair without a community label.':'A background sample supplies contrast. The goal is to separate its representation from the target.'
  },
  {
    section:4,refs:[],
    label:'What the model has to generalize to',min:1,max:2,step:1,value:1,h:216,
    alt:'Contrast inductive evaluation on later posts in an evolving graph with evaluation on entirely held-out protein graphs.',
    note:'Experimental split diagrams from §4.1 and §4.2. Bar lengths are schematic.',
    draw:(v,g)=>{
      const {text,rect,circle,line}=g;
      let art=text(320,31,v===1?'Reddit · later posts':'Protein interaction · new graphs',24,'#202238',700);
      if(v===1)return art+rect(27,65,390,48,'#e6ddff',8)+rect(417,65,194,48,'#c8f2e6',8)
        +text(222,96,'First 20 days',24,'#4935a0',700)+text(514,96,'Later posts',22,'#00796e',700)
        +text(222,157,'Training',22,'#4935a0',700)+text(513,157,'Validation and test',21,'#00796e',700);
      for(const [i,[x,lab,ink,fill]] of [[133,'20 train','#4935a0','#e6ddff'],[320,'2 validate','#285db5','#dceaff'],[507,'2 test','#00796e','#c8f2e6']].entries()){
        for(const [p,q] of [[-43,-6],[-6,38],[38,-43]])art+=line(x+p,95+(p===-6?27:0),x+q,95+(q===-6?27:0),ink,2.5);
        for(const d of [-43,-6,38])art+=circle(x+d,95+(d===-6?27:0),12,fill,ink,2);
        art+=text(x,170,lab,23,ink,700);
      }
      return art;
    },
    readout:v=>v===1?'An earlier snapshot is used for training. Later nodes are evaluated.':'The protein test graphs are held out as entire graphs.'
  },
  {
    section:5,refs:[['2',7]],
    label:'Timing and sample-size view',min:1,max:4,step:1,value:1,h:266,
    alt:'Compare Reddit runtime for GraphSAGE and DeepWalk, then explore the citation task’s neighborhood size against F1 and runtime.',
    note:'Both panels of Figure 2. Values in the sample-size view are approximate readings of the original plot.',
    draw:(v,g)=>{
      const {text,rect,line,circle,path}=g;
      if(v===1){
        let art=text(320,31,'Reddit · inference on the test set',24,'#202238',700)
          +text(204,84,'GraphSAGE mean',22,'#202238',650,'end')+rect(221,61,112,31,'#00796e',6)+text(346,84,'About 1–2 s',21,'#00796e',700,'start')
          +text(204,142,'DeepWalk',22,'#202238',650,'end')+rect(221,118,365,31,'#6746ce',6)+text(581,142,'About 1,000 s',21,'#fff',700,'end')
          +line(221,168,586,168,'#686982',1.5);
        for(const [i,n] of ['0.1','1','10','100','1,000'].entries()){
          const x=221+i*91.25;
          art+=line(x,168,x,176,'#686982',2)+text(x,199,n,19,'#686982');
        }
        return art+text(402,231,'Seconds · log scale',21,'#202238',700);
      }
      const sizes=[4,8,16,32,64],f1=[.78,.80,.82,.828,.832],runtime=[.006,.007,.010,.020,.055],which=[0,2,4][v-2];
      const x=n=>100+7.05*n,fy=n=>207-(n-.77)*2450,ry=n=>207-n*2450;
      let art=text(320,27,'Citation graph · sample size per layer',23,'#202238',700)
        +line(89,60,89,207,'#b5c7e6',2)+line(574,60,574,207,'#e8bed0',2)
        +text(76,66,'0.83',19,'#285db5',650,'end')+text(76,207,'0.77',19,'#285db5',650,'end')
        +text(585,66,'0.06',19,'#b52e62',650,'start')+text(585,207,'0.00',19,'#b52e62',650,'start');
      for(const [i,s] of sizes.entries()){
        art+=text(x(s),231,s,19,'#686982',i===which?700:500);
      }
      art+=path(sizes.map((s,i)=>(i?'L':'M')+x(s)+' '+fy(f1[i])).join(' '),'#285db5',3)
        +path(sizes.map((s,i)=>(i?'L':'M')+x(s)+' '+ry(runtime[i])).join(' '),'#b52e62',3);
      art+=circle(x(sizes[which]),fy(f1[which]),7,'#285db5','#fff',1.5)+circle(x(sizes[which]),ry(runtime[which]),7,'#b52e62','#fff',1.5);
      return art+text(162,256,'Micro-F1',20,'#285db5',700)+text(463,256,'Runtime',20,'#b52e62',700);
    },
    readout:v=>['The online DeepWalk evaluation required new random walks and optimization for unseen posts.','At about 4 samples per layer: micro-F1 about 0.78 and runtime near 0.006 s.','At about 16 samples: micro-F1 about 0.82 and runtime near 0.01 s.','At about 64 samples: micro-F1 about 0.83 and runtime near 0.055 s.'][v-1]
  },
  {
    section:5,refs:[['3',19]],
    label:'Fraction replaced by feature noise (%)',min:0,max:100,step:20,value:40,h:274,
    alt:'Approximate citation micro-F1 curves for raw features, GraphSAGE-GCN and GraphSAGE-pool as node features are replaced by random noise.',
    note:'Redrawn from appendix Figure 3. Points are approximate readings from the source. A fixed vertical scale shows a sharp drop as useful features disappear.',
    draw:(v,g)=>{
      const {text,line,path,circle}=g;
      const rows=[[.59,.55,.51,.45,.37,.25],[.79,.77,.75,.70,.55,.30],[.84,.83,.82,.78,.67,.61]];
      const colors=['#b52e62','#00796e','#285db5'];
      const x=i=>87+i*102,y=n=>204-(n-.20)*240;
      let art=text(320,29,'Citation micro-F1',24,'#202238',700);
      for(const q of [.2,.4,.6,.8])art+=text(70,y(q)+6,q.toFixed(1),19,'#686982',650,'end')+line(83,y(q),601,y(q),'#e8e4f1',2);
      for(const [i,lineValues] of rows.entries()){
        art+=path(lineValues.map((n,j)=>(j?'L':'M')+x(j)+' '+y(n)).join(' '),colors[i],3);
        art+=circle(x(v/20),y(lineValues[v/20]),7,colors[i],'#fff',1.5);
      }
      for(let i=0;i<6;i++)art+=text(x(i),232,i*20+'%',19,'#686982',i===v/20?700:500);
      return art+text(122,256,'Raw features',19,colors[0],700)+text(325,256,'GraphSAGE-GCN',19,colors[1],700)+text(529,256,'GraphSAGE-pool',19,colors[2],700);
    },
    readout:v=>v<60?'Useful input features and the graph both contribute to these predictions.':'GraphSAGE-pool retains more signal under heavy feature corruption in this experiment.'
  },
{
  label: "First coordinate before normalization",
  min: 0,
  max: 6,
  step: 1,
  value: 3,
  h: 252,
  alt: "A two-coordinate hidden vector is divided by its length. A unit-circle plot displays the normalized direction.",
  note: "Toy final step of a shared layer. Moving the first coordinate can change direction. Scaling both coordinates together would preserve the normalized row.",
  draw: (v,g)=>{

  const {text,line,circle,arrow}=g;
  const len=Math.hypot(v,4), x=v/len, y=4/len, sx=136, sy=160;
  let art=circle(sx,sy,85,'none','#d8ccef',2)+line(45,sy,238,sy,'#a4a0b6',1.5)+line(sx,237,sx,62,'#a4a0b6',1.5)
    +arrow(sx,sy,sx+85*x,sy-85*y,'#6141c8',3)+circle(sx+85*x,sy-85*y,7,'#6141c8');
  return art+text(129,34,'Unit circle',22,'#202238',700)+text(400,80,'Input  ['+v+', 4]',24,'#235cb4',700)
    +text(400,121,'Length  '+len.toFixed(2),23,'#202238',700)
    +text(411,177,'Output  ['+x.toFixed(2)+', '+y.toFixed(2)+']',23,'#6141c8',700);

},
  readout: v=>{const n=Math.hypot(v,4);return "Divide ["+v+", 4] by "+n.toFixed(2)+" to get ["+(v/n).toFixed(2)+", "+(4/n).toFixed(2)+"]. Its length is one.";},
  section: 1,
  refs: [

]
}
];
