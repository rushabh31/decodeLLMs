export default [
  {
    section:1,refs:[['1',2]],label:'Preference training pipeline',min:1,max:2,step:1,value:2,h:245,
    alt:'Both methods start with ranked pairs. One fits a reward model before reinforcement learning, and DPO directly updates the writing model.',
    note:'Original schematic of Figure 1. Both approaches use preferences and can start from the same supervised model.',
    readout:v=>v===1?'RLHF with PPO · fit reward model, then optimize policy with sampled responses':'DPO · score fixed pairs against a reference and update the current policy',
    draw:(v,g)=>{
      const {text,tag,flow,path,arrow}=g;
      const stages=v===1?['Labeled pairs','Fit reward','PPO update']:['Labeled pairs','Pair loss','Update model'];
      let svg=text(320,30,v===1?'Reward modeling then policy optimization':'Direct preference optimization',25);
      for(const [i,w] of stages.entries()){const x=107+213*i,ink=i===0?'#235cb4':i===2?'#00796e':'#6141c8',fill=i===0?'#dceaff':i===2?'#c8f2e6':'#e6ddff';svg+=tag(x,117,w,fill,ink,174,48,23);if(i<2)svg+=flow(x+92,117,x+115,117);}
      if(v===1)return svg+path('M533 145 V176 H334','#6141c8',2.5)+arrow(334,176,334,145,'#6141c8',2.5)+text(320,221,'Generate new answers for scoring',22,'#61667a');
      return svg+arrow(320,182,320,146,'#235cb4',2.5)+tag(320,217,'Frozen reference','#dceaff','#235cb4',246,35,21);
    }
  },
  {
    section:2,refs:[],label:'Add a constant reward to both replies',min:0,max:3,step:1,value:1,h:227,
    alt:'A shared offset raises two reward scores while leaving their difference exactly one.',
    note:"Invented reward offsets for one prompt. The normalized policy and the difference entering the two-answer preference model both remove the shared shift.",
    readout:v=>`Chosen ${2+v} minus other ${1+v} · margin stays 1`,
    draw:(v,g)=>{
      const {text,line,circle,rect}=g;const x=n=>84+88*n;
      let svg=text(320,33,'Both scores slide by the same amount',25)+line(84,112,560,112,'#61667a',3);
      for(let n=0;n<=5;n++)svg+=line(x(n),103,x(n),121,'#61667a',2)+text(x(n),151,String(n),22);
      return svg+rect(x(v+1),81,88,12,'#e6ddff',5)+circle(x(v+1),112,10,'#235cb4')+circle(x(v+2),112,10,'#6141c8')+text(x(v+1),69,'Other',21,'#235cb4')+text(x(v+2),69,'Chosen',21,'#6141c8')+text(320,210,'The distance remains one reward unit',24,'#61667a');
    }
  },
  {
    section:3,refs:[],label:'Which answer changes most?',min:1,max:3,step:1,value:3,h:237,
    alt:'Three current distributions show how relative preference can rise while absolute probability of the chosen answer drops.',
    note:'Toy probabilities measured against reference probabilities of 20% and 10%. The bars measure current probability, and the readout uses relative odds.',
    readout:v=>['No change · relative advantage 1.0×','Chosen rises · relative advantage 1.5×','Both decline · relative advantage 2.0×'][v-1],
    draw:(v,g)=>{
      const {text,rect,line}=g;const [a,b]=[[20,10],[30,10],[18,4.5]][v-1];let svg=text(320,31,'Current probabilities of the two answers',25);
      for(const [i,[label,value,ref,ink]] of [['Chosen',a,20,'#6141c8'],['Other',b,10,'#235cb4']].entries()){const y=61+65*i;svg+=text(24,y+22,label,23,ink,650,'start')+rect(158,y,354,24,'#f0edf7',6)+rect(158,y,value*11,24,ink,6)+line(158+ref*11,y-4,158+ref*11,y+29,'#202238',2)+text(593,y+22,`${value}%`,23,ink);}
      return svg+text(320,220,'Tick marks show the reference',22,'#61667a');
    }
  },
  {
    section:4,refs:[['2',7]],label:'Which result to inspect?',min:1,max:2,step:1,value:1,h:238,
    alt:'Toggle a schematic reward-versus-KL frontier and the measured TL;DR win-rate comparison at greedy temperature.',
    note:'Figure 2 left shows the sentiment reward frontier and is drawn schematically. Figure 2 right and §6.2 report approximately 61% DPO and 57% PPO win rates at temperature zero.',
    readout:v=>v===1?'IMDb · compare reward at similar deviation':'TL;DR · compare judges’ choices at temperature zero',
    draw:(v,g)=>{
      const {text,path,line,rect}=g;
      if(v===1)return text(320,30,'Reward at a given distance from reference',24)+line(77,177,571,177)+line(77,177,77,53)+path('M81 170 Q162 74 289 62 T562 51','#6141c8',4)+path('M81 173 Q176 104 300 100 T562 96','#235cb4',4)+text(503,80,'DPO',22,'#6141c8')+text(501,128,'PPO',22,'#235cb4')+text(320,211,'More KL divergence →  ·  schematic',22,'#61667a');
      let svg=text(320,31,'TL;DR · GPT-4 comparison',26);
      for(const [i,[name,n,ink]] of [['DPO',61,'#6141c8'],['PPO',57,'#235cb4']].entries()){const y=63+61*i;svg+=text(25,y+22,name,24,ink,650,'start')+rect(142,y,395,26,'#f0edf7',6)+rect(142,y,3.95*n,26,ink,6)+text(589,y+22,`≈${n}%`,23,ink);}
      return svg+text(320,220,'Both systems use greedy decoding',22,'#61667a');
    }
  },
  {
    section:4,refs:[['3',8],['4',23]],label:'Number of responses for best-of-N',min:1,max:5,step:1,value:2,h:235,
    alt:'Best-of-N generates many candidates and chooses one; DPO generates from its trained policy. The number of candidate indicators grows as N rises.',
    note:'Figures 3–4 compare one-step dialogue performance and best-of-N alternatives. Dots use a logarithmic scale to illustrate compute growth. The paper observed a plateau around 64–128 candidates.',
    readout:v=>`Best of ${[1,4,16,64,128][v-1]} · generate and rank this many responses per prompt`,
    draw:(v,g)=>{
      const {text,circle,tag,flow}=g;const n=[1,4,16,64,128][v-1];
      let svg=text(320,32,'How many responses to generate?',25)+text(25,80,'Best of N',23,'#235cb4',650,'start');
      for(let i=0;i<=Math.log2(n);i++)svg+=circle(167+i*43,72,12,'#235cb4');
      svg+=text(613,80,String(n),24,'#235cb4',750,'end')+text(25,153,'DPO',23,'#6141c8',650,'start')+circle(167,145,12,'#6141c8')+flow(188,145,265,145)+tag(398,145,'Use its own response','#e6ddff','#6141c8',242,43,23);
      return svg+text(320,214,'Each added dot represents a doubling',22,'#61667a');
    }
  },
  {
    section:5,refs:[['5',27]],label:'Evaluator',min:1,max:3,step:1,value:1,h:233,
    alt:'Choosing the judge changes the measured DPO preference rate in the comparison against greedy PPO.',
    note:'Figure 5 describes the paired-comparison format. Exact Table 2 DPO win percentages compare DPO at 0.25 with PPO at 0.',
    readout:v=>['Human raters · 58% choose DPO','GPT-4 simple prompt · 47% choose DPO','GPT-4 concise prompt · 54% choose DPO'][v-1],
    draw:(v,g)=>{
      const {text,rect,tag,flow}=g;const [name,n]=[['Human survey',58],['GPT-4 simple',47],['GPT-4 concise',54]][v-1];
      let svg=tag(320,34,name,v===1?'#c8f2e6':'#e6ddff',v===1?'#00796e':'#6141c8',295,44,25);
      svg+=tag(145,102,'Summary A','#dceaff','#235cb4',211,43,23)+tag(495,102,'Summary B','#dceaff','#235cb4',211,43,23)+flow(164,129,279,160)+flow(475,129,359,160);
      return svg+rect(51,170,536,21,'#f0edf7',6)+rect(51,170,n*5.36,21,'#6141c8',6)+text(320,222,`${n}% prefer the DPO summary`,24,'#6141c8');
    }
  },
  {
    section:3,
    refs:[],
    label:"Current probability of Saturday after Noon (%)",
    min:10,
    max:90,
    step:10,
    value:50,
    h:269,
    alt:"The two preferred-response token probabilities multiply. The resulting whole-answer bar grows against the frozen reference score and the modeled preference changes.",
    note:"Toy pair with β = 1. The preferred completion is “Noon Saturday.” The rejected completion’s whole-answer probability stays 0.10 under both models.",
    draw(v,g){
    const {text,rect,tag,flow}=g,p=.006*v,reference=.20;
    let svg=text(320,29,'Chosen answer: “Noon Saturday”',25)+
      tag(163,74,'Noon: 0.60','#dceaff','#2458ac',220,42,22)+
      tag(477,74,'Saturday: '+(v/100).toFixed(2),'#e6ddff','#6141c8',252,42,22)+
      flow(179,98,268,126)+flow(461,98,372,126)+text(320,151,'Product: '+p.toFixed(2),24);
    for(const [i,[label,q,ink]] of [['Current',p,'#6141c8'],['Reference',reference,'#2458ac']].entries()){
      const y=164+i*37;
      svg+=text(22,y+18,label,21,ink,650,'start')+rect(151,y,405,20,'#f1edf6',6)+rect(151,y,675*q,20,ink,6)+text(606,y+18,q.toFixed(2),21,ink,700,'end');
    }
    return svg+text(320,258,'Modeled preference: '+Math.round(100*p/(p+reference))+'%',23,'#00796e');
  },
    readout(v){
    const p=.006*v, ratio=p/.20;
    return 'The chosen answer’s ratio to reference is '+p.toFixed(2)+' / 0.20 = '+ratio.toFixed(2)+'. The rejected ratio is 1. The log-ratio difference gives '+Math.round(100*ratio/(1+ratio))+'% modeled preference.';
  }
  }
];
