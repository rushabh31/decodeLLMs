export default [
  {
    section:1,refs:[['1',2]],label:'Model branch',min:1,max:3,step:1,value:1,h:202,
    alt:'Trace a policy prediction, a value prediction, or a fast rollout through the components shown in Figure 1.',
    draw(v,g){
      const labels=[['Policy network','Move probabilities'],['Value network','One outcome estimate'],['Fast policy','Cheap rollout moves']];
      const c=v===2?'#00796e':'#6746ce';
      return g.tag(96,91,'Position','#dceaff','#285db5',143,57,24)+g.flow(177,91,233,91,c)
        +g.tag(322,91,labels[v-1][0],'#e6ddff',c,171,60,22)+g.flow(414,91,472,91,c)
        +g.rect(481,60,145,61,'#c8f2e6',8)+g.text(552,82,labels[v-1][1].split(' ').slice(0,-1).join(' '),19,'#00796e')
        +g.text(551,111,labels[v-1][1].split(' ').at(-1),20,'#00796e')+g.text(319,170,'Different outputs serve different roles',23);
    },
    readout(v){return ['Store a prior probability for each move.','Estimate the likely winner from one position.','Sample a fast finish for one evaluation of the leaf.'][v-1];},
    note:'Figure 1 shows separate supervised, reinforcement-learned, value and rollout components. This view focuses on the three roles at search time.'
  },
  {
    section:2,refs:[['2',2]],label:'Evidence to inspect',min:1,max:3,step:1,value:2,h:228,
    alt:'Switch between move prediction, direct policy competition and outcome-prediction errors.',
    draw(v,g){
      const rows=[
        [['Full-feature policy',57],['Raw board and history',55.7],['Fast rollout policy',24.2]],
        [['Self-play policy vs Pachi',85],['Previous network vs Pachi',11],['Previous network vs Fuego',12]],
        [['Human-games training',19],['Human-games test',37],['Self-play training',22.6],['Self-play test',23.4]]
      ][v-1];
      let svg=g.text(320,26,['Expert move agreement','Head-to-head wins','Value prediction mean squared error'][v-1],24);
      rows.forEach(([label,n],i)=>{
        const y=47+i*43,c=i%2?'#00796e':'#6746ce';
        svg+=g.text(250,y+22,label,19,c,600,'end')+g.rect(265,y,n*3,29,c,5)
          +g.text(619,y+22,v===3?(n/100).toFixed(3):n+'%',22,c,650,'end');
      });
      return svg;
    },
    readout(v){return ['Human-move accuracy is an agreement rate.','These wins were measured without tree search for the learned policy.','The self-play train and test prediction errors were close.'][v-1];},
    note:'Figure 2 relates move accuracy to play and compares value errors by game phase. This view displays exact companion statistics from the surrounding text. The earlier network had different matchups, so the curves are not one controlled ablation.'
  },
  {
    section:3,refs:[['3',3]],label:'Stage of a search simulation',min:1,max:4,step:1,value:2,h:243,
    alt:'One tree traversal highlights selection, expansion, leaf evaluation and backup in the original order.',
    draw(v,g){
      const titles=['Select a branch','Expand a leaf','Evaluate the new position','Back up the result'];
      const ink=v===4?'#00796e':'#6746ce';
      let svg=g.text(320,30,titles[v-1],25)+g.circle(319,62,15,'#dceaff','#285db5',2)+g.line(319,79,185,126,'#b6adc8',3)+g.line(319,79,455,126,'#b6adc8',3)
        +g.circle(185,137,14,'#eee8ff','#6746ce',2)+g.circle(455,137,14,'#eee8ff','#6746ce',2);
      if(v===1)svg+=g.flow(320,82,444,125,ink);
      if(v>=2)svg+=g.path('M455 153l-54 47m54-47 54 47',ink,3)+g.circle(400,200,8,ink)+g.circle(510,200,8,ink);
      if(v===3)svg+=g.text(521,103,'Value + rollout',22,'#00796e');
      if(v===4)svg+=g.flow(438,129,327,81,ink);
      return svg+g.text(198,225,'Candidate replies to the root',21);
    },
    readout(v){return ['Choose by action value plus exploration bonus.','Expose the legal continuations and fill their priors.','Mix the value estimate with a simulated terminal outcome.','Update averages and visits along the selected route.'][v-1];},
    note:"Figure 3 traced through one invented traversal. An evaluated leaf changes the counts and averages on the path that reached it. The next traversal uses those updated statistics."
  },
  {
    section:4,refs:[['4',4]],label:'Hardware configuration',min:1,max:5,step:1,value:3,h:211,
    alt:'Elo readings from the AlphaGo scalability study across selected single-machine and distributed settings.',
    draw(v,g){
      const [threads,gpus,elo]=[[1,8,2203],[8,8,2665],[40,8,2890],[40,1,2181],[64,280,3168]][v-1];
      const x=72+(elo-2100)*.46;
      return g.text(320,30,threads+' search threads and '+gpus+' GPUs',25)+g.line(72,99,577,99,'#9f96b3',3)
        +g.circle(x,99,13,'#6746ce','white',3)+g.text(320,154,'Reported Elo '+elo,25,'#4935a0')
        +g.text(321,193,v===5?'Distributed configuration':'Single-machine configuration',22);
    },
    readout(v){return ['One search thread with eight GPUs: reported Elo 2203.','Eight search threads with eight GPUs: reported Elo 2665.','Forty search threads with eight GPUs: reported Elo 2890.','Forty search threads with one GPU: reported Elo 2181.','Distributed search with 64 threads and 280 GPUs: reported Elo 3168.'][v-1];},
    note:'Exact selected Extended Data Table 8 rows underpin Figure 4c. Figure 4a compares programs and 4b compares ablations, discussed separately in the guide.'
  },
  {
    section:5,refs:[['5',4]],label:'Information seen at the root',min:1,max:6,step:1,value:5,h:223,
    alt:'Browse schematic alternatives to see how six diagnostics about the same position answer different questions.',
    draw(v,g){
      const labels=['One-step successor values','Tree value from network','Tree value from rollouts','Prior move probabilities','Shares of root visits','Most visited continuation'];
      const scores=[[.36,.60,.20],[.44,.54,.24],[.51,.38,.27],[.57,.22,.14],[.24,.57,.23],[.15,.68,.24]][v-1];
      let svg=g.text(320,30,labels[v-1],24);
      scores.forEach((n,i)=>{
        const y=53+i*45,c=n===Math.max(...scores)?'#00796e':'#a78ee5';
        svg+=g.text(145,y+23,'Move '+['A','B','C'][i],22,'#4935a0',600,'end')+g.rect(169,y,n*540,29,c,6);
      });
      return svg+g.text(320,211,'Same root position, different diagnostic',22);
    },
    readout(v){return ['Predict the next position directly.','Average value-network predictions across tree visits.','Average outcomes of sampled finishes.','Read the learned move policy before search.','Use the most visited root move to choose an action.','Follow the most visited replies for a possible line.'][v-1];},
    note:'Schematic key for all six panels in Figure 5. Bars illustrate the type of information, not reconstructed values or moves from the informal game.'
  },
  {
    section:6,refs:[['6',5]],label:'Formal game number',min:1,max:5,step:1,value:1,h:258,
    alt:'Read the reported result and color assignment for each formal match game without recreating the position.',
    draw(v,g){
      const black=v%2?'Fan Hui':'AlphaGo',white=v%2?'AlphaGo':'Fan Hui';
      let progress='';
      for(let i=1;i<=5;i++)progress+=g.circle(240+i*27,241,i===v?9:5,i===v?'#00796e':'#a69bb7');
      return g.text(320,29,'Formal game '+v,25)+g.circle(154,103,36,'#202238')+g.circle(484,103,36,'#fff','#a29cb0',2)
        +g.circle(v%2?484:154,103,46,'none','#00796e',3)
        +g.text(155,167,'Black · '+black,23)+g.text(484,167,'White · '+white,23)+g.text(320,211,v===1?'AlphaGo wins by 2.5 points':'AlphaGo wins by resignation',23,'#00796e')+progress;
    },
    readout(v){return v===1?'AlphaGo won by 2.5 points as White.':'The formal game ended with Fan Hui resigning.';},
    note:'Figure 6 shows the five formal move histories. This interactive view presents the result and side assignments from Extended Data Table 1 instead of recreating match positions.'
  },
  {
    section:4,refs:[],label:'Parallel search event',min:1,max:4,step:1,value:2,h:294,
    alt:'A temporary cost marks an edge while a search work item is pending. A second worker has more reason to try the other edge.',
    note:'Toy scores include all search terms in one number. The paper uses virtual loss while a thread evaluates a position. The actual score also depends on the prior and counts, and a temporary loss is replaced once the result arrives.',
    draw:(v,g)=>{
      const {text,rect,circle,path,arrow}=g;
      const busy=v===2||v===3, a=busy?.40:v===4?.57:.70,b=.60, violet='#6141c8',green='#00796e';
      const x=260;
      return text(320,28,'Which branch looks better to another worker?',23)
        +circle(68,133,20,'#dceaff','#235cb4',3)
        +path('M89 128Q119 86 190 86',v<=2?violet:'#a09aaf',v<=2?5:2)
        +path('M89 138Q119 184 190 184',v===3||v===4?green:'#a09aaf',v>=3?5:2)
        +text(215,94,'A',25,violet)+text(215,192,'B',25,green)
        +rect(x,65,270,42,'#f6f5fb',6)+rect(x,163,270,42,'#f6f5fb',6)
        +rect(x,65,270*a,42,violet,6)+rect(x,163,270*b,42,green,6)
        +text(563,95,a.toFixed(2),23,violet)+text(563,193,b.toFixed(2),23,green)
        +(busy?rect(367,66,82,39,'#ffdeeb',5)+text(408,94,'Busy',21,'#ba3863'):'')
        +text(320,269,['First worker selects A.','A carries a temporary cost.','Second worker selects B.','A’s evaluation replaces its temporary cost.'][v-1],22);
    },
    readout:v=>['A starts ahead at 0.70 versus 0.60, so the first worker selects A.','While A is pending, the toy search score falls to 0.40.','With A temporarily at 0.40, the second worker takes B at 0.60.','A’s true result comes back and replaces the temporary cost. Its next score is 0.57.'][v-1]
  }
];
