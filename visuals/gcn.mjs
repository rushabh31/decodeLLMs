export default [
  {
    section:1,refs:[],
    label:'Polynomial degree',min:0,max:3,step:1,value:1,h:211,
    alt:'A polynomial of degree zero to three allows a graph signal to travel progressively farther from the target.',
    note:"Invented graph paths for the Laplacian polynomial. Track E through C and A. Degree three opens a three-link route, while the learned filter still determines how much of that clue appears.",
    draw:(v,g)=>{
      const {text,circle,line}=g;
      const nodes=[[320,101,'Target',0],[218,78,'Paper A',1],[422,78,'Paper B',1],[108,106,'Paper C',2],[532,106,'Paper D',2],[30,161,'E',3],[610,161,'F',3]];
      let art=text(320,28,v===0?'Own input only':'Signal can reach '+v+' edge'+(v===1?'':'s'),24,'#4935a0',700);
      for(const [a,b] of [[0,1],[0,2],[1,3],[2,4],[3,5],[4,6]]){
        const [x,y]=nodes[a],[u,w,,d]=nodes[b];
        art+=line(x,y,u,w,d<=v?'#6746ce':'#e6e1ef',d<=v?4:2);
      }
      for(const [x,y,n,d] of nodes){
        const ink=d<=v?'#4935a0':'#8d899d', fill=d===0?'#c8f2e6':d<=v?'#e6ddff':'#f5f3f8';
        art+=circle(x,y,d===0?27:19,fill,ink,2)+text(x,y+43,n,20,ink,700);
      }
      return art;
    },
    readout:v=>v===0?'A constant filter uses only the original feature.':'A degree-'+v+' polynomial cannot carry information from more than '+v+' edges away.'
  },
  {
    section:2,refs:[['1',4]],
    label:'From features to representations',min:1,max:3,step:1,value:1,h:244,
    alt:'Progressive schematic of graph input features, hidden representations and subject groupings in a two-layer GCN.',
    note:'Original interpretation of Figure 1. The graphic’s points and edges are schematic. The paper’s projection uses learned Cora activations and known topics for color.',
    draw:(v,g)=>{
      const {text,circle,line,rect,flow}=g;
      if(v<3){
        const p=[[109,102],[220,161],[324,90],[462,151],[545,86]], link=[[0,1],[1,2],[2,3],[2,4],[3,4]];
        let art=text(320,31,v===1?'Input features':'First GCN layer',25,'#4935a0',700);
        for(const [a,b] of link)art+=line(...p[a],...p[b],v===1?'#c5bfdc':'#6746ce',v===1?2:4);
        for(const [i,[x,y]] of p.entries()){
          art+=circle(x,y,29,'#e6ddff','#6746ce',2);
          for(let k=0;k<3;k++){
            const lit=v===1?(i+k)%3===0:(2*i+k)%4!==0;
            art+=rect(x-18+13*k,y-7,10,14,lit?'#6746ce':'#fff',2);
          }
        }
        return art+text(320,222,v===1?'Words and citations':'Neighbor mixtures on the same graph',23,'#202238',700);
      }
      let art=text(320,31,'Project learned features to two dimensions',24,'#4935a0',700);
      const colors=['#6746ce','#00796e','#b52e62','#285db5','#c34e0e','#9d3cbb','#677500'];
      for(let c=0;c<7;c++)for(let i=0;i<10;i++){
        const a=i*2.39+c, x=320+197*Math.cos(c*.899), y=120+51*Math.sin(c*.899);
        art+=circle(x+34*Math.cos(a)*(i+2)/11,y+24*Math.sin(a)*(i+2)/11,4,colors[c]);
      }
      return art+text(320,221,'Color marks topic · positions are schematic',21,'#202238',650);
    },
    readout:v=>['The input contains features and edges.','Each layer mixes features without changing the graph.','The original paper visualizes topic clusters in the learned Cora features.'][v-1]
  },
  {
    section:3,refs:[],
    label:'How the relation is stored',min:1,max:2,step:1,value:1,h:212,
    alt:'Transform a typed directed knowledge-graph edge into two undirected entity–relation-node pairs.',
    note:'Fictional relation using the NELL preprocessing pattern of §5.1. Colors distinguish entities from relation nodes.',
    draw:(v,g)=>{
      const {text,rect,line,arrow}=g;
      let art=rect(13,68,152,61,'#dceaff',8)+text(89,106,'Bird',24,'#285db5',700)
        +rect(476,68,151,61,'#dceaff',8)+text(551,106,'Forest',24,'#285db5',700);
      if(v===1)return art+arrow(166,98,472,98)+text(319,77,'found in',24,'#4935a0',700)
        +text(320,175,'Typed directed link',24,'#202238',700);
      art+=line(166,98,205,98,'#6746ce',3)+line(435,98,476,98,'#6746ce',3);
      return art+rect(204,76,91,45,'#e6ddff',6)+text(249,105,'Relation 1',18,'#4935a0',700)
        +rect(345,76,91,45,'#e6ddff',6)+text(390,105,'Relation 2',18,'#4935a0',700)
        +text(320,175,'Undirected links to relation nodes',24,'#202238',700);
    },
    readout:v=>v===1?'The arrow carries both direction and a relation type.':'NELL preprocesses directed typed relations into an undirected bipartite graph, with relation nodes for the endpoint roles.'
  },
  {
    section:4,refs:[],
    label:'Propagation experiment',min:1,max:3,step:1,value:3,h:227,
    alt:'Compare how three ways of combining information change test accuracy on Citeseer, Cora and Pubmed.',
    note:'Values transcribed from Table 3. Every bar starts at zero. The propagation rule changes in both model layers.',
    draw:(v,g)=>{
      const {text,rect}=g;
      const [title,values]=[['Own features only',[46.5,55.1,71.4]],['First-order combination',[68.3,80,77.5]],['Renormalized GCN',[70.3,81.5,79]]][v-1];
      let art=text(320,30,title,25,'#4935a0',700);
      const names=['Citeseer','Cora','Pubmed'];
      for(let i=0;i<3;i++){
        const y=53+i*51;
        art+=text(125,y+25,names[i],22,'#202238',650,'end')+rect(143,y,401,33,'#e6ddff',5)
          +rect(143,y,4.01*values[i],33,'#6746ce',5)+text(625,y+25,values[i].toFixed(1)+'%',22,'#4935a0',700,'end');
      }
      return art+text(143,216,'0%',20,'#686982')+text(544,216,'100%',20,'#686982');
    },
    readout:v=>['Use a separate feature list for each paper.','Mix normalized neighbor features with the paper’s separately transformed features.','Normalize after adding self-links, using the new degree at both endpoints.'][v-1]
  },
  {
    section:5,refs:[['2',8]],
    label:'Edges in the simulated graph',min:1,max:5,step:1,value:3,h:257,
    alt:'CPU and graphics processor training time per epoch on a logarithmic scale, with out-of-memory at ten million edges on the graphics processor.',
    note:'Approximate readings from Figure 2 on its logarithmic scale. Hardware and software were those used in the paper.',
    draw:(v,g)=>{
      const {text,rect,line}=g;
      const cpu=[.003,.013,.11,1,8],gpu=[.0025,.004,.03,.29,null],edges=['1k','10k','100k','1M','10M'];
      const y=n=>190-(Math.log10(n)+3)*38;
      let art=text(320,25,'Seconds per epoch',22,'#202238',700);
      for(const [i,n] of [.001,.01,.1,1,10].entries()){
        const a=190-38*i;
        art+=text(62,a+6,String(n),19,'#686982',650,'end')+line(75,a,626,a,'#e8e4f1',2);
      }
      for(let i=0;i<5;i++){
        const x=98+108*i,sel=v===i+1;
        if(sel)art+=rect(x-9,38,91,156,'#f6f2ff',6);
        art+=rect(x+39,y(cpu[i]),29,190-y(cpu[i]),sel?'#285db5':'#a9c4ea',2);
        if(gpu[i])art+=rect(x+7,y(gpu[i]),29,190-y(gpu[i]),sel?'#00796e':'#a6d9d0',2);
        else art+=text(x+20,179,'×',25,'#b52e62',700);
        art+=text(x+36,217,edges[i],20,'#202238',sel?700:500);
      }
      return art+text(211,246,'GPU',20,'#00796e',700)+text(320,246,'CPU',20,'#285db5',700)+text(493,246,'× out of memory',20,'#b52e62',700);
    },
    readout:v=>v===5?'The CPU completes the epoch. The GPU run exhausts memory.':'For this graph size the GPU uses less wall-clock time per epoch in the paper’s configuration.'
  },
  {
    section:5,refs:[['3',12],['4',13]],
    label:'Representation stage',min:0,max:4,step:1,value:0,h:270,
    alt:'Schematic movement from club-network links to a random embedding and to progressively separated representations during supervised training.',
    note:'Schematic adaptation of Appendix A, Figures 3 and 4. Sixteen illustrative nodes stand in for the karate-club graph. The original supervised run uses one labeled node per group.',
    draw:(v,g)=>{
      const {text,circle,line}=g;
      const labels=['Club links','Random-weight embedding','Training begins','Groups separate','Later training'];
      const hues=['#6746ce','#00796e','#b52e62','#285db5'];
      const from=[[177,123],[284,142],[357,118],[453,141]];
      const to=[[140,83],[209,174],[437,85],[505,175]];
      const q=[0,.30,.45,.75,1][v];
      const pts=Array.from({length:16},(_,i)=>{
        const a=i%4,k=Math.floor(i/4),p=from[k],z=to[k];
        return [p[0]+q*(z[0]-p[0])+[0,46,-42,18][a],p[1]+q*(z[1]-p[1])+[0,-29,24,38][a]];
      });
      let art=text(320,28,labels[v],25,'#4935a0',700);
      if(v===0||v>=2)for(const [a,b] of [[0,1],[0,2],[1,3],[3,4],[4,5],[5,6],[6,7],[7,8],[8,9],[8,10],[9,11],[8,12],[12,13],[12,14],[14,15],[4,12]])art+=line(...pts[a],...pts[b],v===0?'#a9a1c7':'#e4dff1',2);
      for(const [i,[x,y]] of pts.entries())art+=circle(x,y,8,hues[Math.floor(i/4)],i%4===0&&v>=2?'#202238':'#fff',i%4===0&&v>=2?3:1.5);
      return art+text(320,248,v>=2?'Outlined points contribute training labels':'Colors mark communities',21,'#202238',700);
    },
    readout:v=>['Links encode relationships among people in the club.','Graph aggregation reveals some structure even with random weights.','One labeled example per group contributes supervised loss.','Related representations move into more distinct groups.','Separation is visible in the embedding, with no guarantee for other graphs.'][v]
  },
  {
    section:5,refs:[['5',14]],
    label:'Depth experiment dataset',min:1,max:3,step:1,value:2,h:248,
    alt:'Compare approximately read held-out accuracy when plain and residual GCNs are trained with two to ten layers on Citeseer, Cora or Pubmed.',
    note:'Test curves in the three panels of Appendix Figure 5. Values are approximate readings. This is five-fold cross-validation with all labels, a different experiment from the main sparse-label results.',
    draw:(v,g)=>{
      const {text,line,circle,path}=g;
      const [data,plain,residual]=[
        ['Citeseer',[.77,.75,.73,.74,.73,.73,.73,.63,.65],[.77,.75,.74,.74,.74,.74,.74,.73,.73]],
        ['Cora',[.88,.88,.88,.87,.87,.87,.85,.76,.65],[.88,.88,.88,.87,.87,.87,.87,.87,.87]],
        ['Pubmed',[.87,.87,.85,.85,.85,.85,.84,.84,.75],[.87,.87,.86,.86,.86,.85,.85,.85,.86]]
      ][v-1];
      const x=i=>85+i*64,y=n=>185-(n-.55)*385;
      let art=text(320,25,data+' · test accuracy',24,'#202238',700);
      for(const n of [.55,.65,.75,.85,.95])art+=line(82,y(n),600,y(n),'#eae6f1',2)+text(70,y(n)+6,Math.round(100*n)+'%',19,'#686982',600,'end');
      for(const [j,row] of [plain,residual].entries()){
        const ink=j?'#6746ce':'#285db5';
        art+=path(row.map((n,i)=>(i?'L':'M')+x(i)+' '+y(n)).join(' '),ink,3);
        art+=circle(x(8),y(row[8]),6,ink,'#fff',1);
      }
      for(let i=0;i<9;i++)art+=text(x(i),212,i+2,19,'#686982',500);
      return art+text(209,241,'Plain',20,'#285db5',700)+text(446,241,'Residual',20,'#6746ce',700);
    },
    readout:v=>['The Citeseer plain curve loses accuracy late in the stack.','On Cora, the residual curve changes little while the plain curve drops more sharply after seven layers.','The Pubmed plain model drops sharply at its deepest setting.'][v-1]
  },
{
  label: "Probability of the correct topic (%)",
  min: 10,
  max: 90,
  step: 1,
  value: 70,
  h: 241,
  alt: "The same known training label gives a bigger cross-entropy term when the assigned probability is smaller. An unlabeled node contributes no separate term.",
  note: "Toy contribution to Equation 10. Only Clay’s predicted probability varies. Light’s known-topic term stays at −ln(0.8), about 0.22.",
  draw: (v,g)=>{

  const {text,rect,line}=g;
  const loss=-Math.log(v/100), rows=[[loss,'Clay'],[-Math.log(.8),'Light'],[0,'Sensors']];
  let art=text(314,29,'Loss for each training label',24,'#202238',700);
  for(const [i,[n,name]] of rows.entries()){
    const y=48+i*52;
    art+=text(156,y+24,name,22,'#202238',700,'end')+rect(174,y,349,33,i===2?'#f6f5fb':'#ffdeeb',6);
    if(n)art+=rect(174,y,349*n/2.5,33,'#ba3863',6);
    art+=text(627,y+25,i===2?'No term':n.toFixed(2),21,i===2?'#61667a':'#ba3863',700,'end');
  }
  return art+text(320,223,'Clay’s probability for its true topic is '+v+'%',22,'#202238',700);

},
  readout: v=>"Clay gives −ln("+ (v/100).toFixed(2)+") = "+(-Math.log(v/100)).toFixed(2)+". Sensors can influence its neighbors through features but has no training loss term of its own.",
  section: 2,
  refs: [

]
}
];
