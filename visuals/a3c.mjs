export default [
  {
    section:1,refs:[],label:'Worker experience step',min:1,max:5,step:1,value:3,h:235,
    alt:'One worker’s sequence is concentrated in a single warehouse zone while several workers supply different views at the same training step.',
    draw(v,g){
      const colors=['#285db5','#6746ce','#00796e'];
      let svg=g.text(320,28,'Same clock moment, different experience',25);
      for(let i=0;i<3;i++){
        const y=56+i*49;
        svg+=g.text(159,y+24,'Worker '+(i+1),22,colors[i],600,'end');
        for(let j=0;j<5;j++){
          const x=186+78*j;
          svg+=g.rect(x,y,62,35,j===v-1?colors[i]:'#eee8ff',6)+g.text(x+31,y+24,['Shelf','Ramp','Dock'][i],19,j===v-1?'white':'#4935a0');
        }
      }
      return svg+g.text(320,220,'Highlight one simultaneous training step',22);
    },
    readout(v){return 'At time '+v+', the central model receives evidence from different routes.'},
    note:'Schematic of parallel data collection in Section 4. Workers explore independently and send gradients to one shared model.'
  },
  {
    section:2,refs:[],label:'Learning update',min:1,max:4,step:1,value:4,h:221,
    alt:'One-step Q-learning, Sarsa, n-step Q-learning and A3C use different combinations of rewards and next estimates.',
    draw(v,g){
      const rows=[['One-step Q','One reward','Highest next Q'],['One-step Sarsa','One reward','Q of sampled move'],['n-step Q','Several rewards','Highest final Q'],['A3C','Several rewards','Critic at rollout end']];
      const [name,a,b]=rows[v-1],w=v>2?183:78;
      return g.text(320,31,name,26)+g.text(137,82,a,23,'#285db5')+g.text(474,82,b,23,'#00796e')
        +g.rect(43,104,w,34,'#285db5',6)+g.flow(245,121,354,121)+g.rect(374,104,195,34,'#c8f2e6',6)
        +g.text(320,197,v===4?'Subtract the critic to get the advantage':'Use the result to update the action value',22);
    },
    readout(v){return ['From the next view choose the largest Q estimate.','Look up the value for the move the worker sampled.','Add a segment of rewards and a best-action estimate.','Use the advantage for the actor and the return for the critic.'][v-1];},
    note:'Schematic comparison of the four variants in Section 4 and the supplementary algorithms.'
  },
  {
    section:3,refs:[['2',7],['S11',18]],label:'Runs to inspect',min:1,max:3,step:1,value:2,h:224,
    alt:'Schematic scatter marks distinguish actor-critic with fewer workers, actor-critic with more workers, and the value-based comparison.',
    draw(v,g){
      const variants=['A3C · fewer workers','A3C · more workers','Value-based methods'];
      let svg=g.text(320,27,variants[v-1],24)+g.line(106,166,570,166,'#9492a5',2)+g.line(106,166,106,50,'#9492a5',2);
      for(let i=0;i<21;i++){
        const x=133+20*i, spread=(i*37)%83, trend=v===2?109-.07*(i-10)**2:91-.15*(i-10)**2;
        svg+=g.circle(x,165-(trend*.42+spread*.53),6,['#6746ce','#00796e','#285db5'][v-1]);
      }
      return svg+g.text(339,202,'Sampled learning rate →',22)+g.text(58,67,'Score',21);
    },
    readout(v){return 'Each point represents a run. Compare how broadly useful scores appear across settings.'},
    note:'Schematic reading of the hyperparameter scatter plots in Figures 2 and S11. Dots are illustrative and carry no reported scores.'
  },
  {
    section:3,refs:[['S5',15]],label:'RMSProp statistics',min:1,max:2,step:1,value:2,h:214,
    alt:'Three workers either keep separate moving averages of gradient scale or send their scale observations to a shared moving average.',
    draw(v,g){
      let svg=g.text(317,27,v===1?'One scale estimate per worker':'One scale estimate across workers',24);
      for(let i=0;i<3;i++){
        const y=58+i*48;
        svg+=g.tag(142,y,'Worker '+(i+1),'#e6ddff','#4935a0',146,37,21)
          +g.flow(224,y,369,v===1?y:106,'#00796e');
        if(v===1)svg+=g.tag(484,y,'Own average','#c8f2e6','#00796e',161,36,21);
      }
      if(v===2)svg+=g.tag(489,106,'Shared average','#c8f2e6','#00796e',195,49,22);
      return svg;
    },
    readout(v){return v===1?'Each worker estimates gradient scale separately.':'The combined scale statistics help workers interpret gradients on a common scale.';},
    note:'Original explanation of the RMSProp comparison behind Figure S5. The source also compares momentum SGD and evaluates the final scores across 50 ranked runs.'
  },
  {
    section:4,refs:[['3',8],['4',8],['S9',17],['S10',18]],label:'Worker count setting',min:1,max:5,step:1,value:4,h:227,
    alt:'As thread count changes, four bars show the reported speedup in reaching a fixed score.',
    draw(v,g){
      const data=[[1,3,6.3,13.3,24.1],[1,2.8,5.9,13.1,22.1],[1,2.7,5.9,10.7,17.2],[1,2.1,3.7,6.9,12.5]];
      let svg=g.text(323,27,[1,2,4,8,16][v-1]+' workers · relative time to score',24);
      ['Q','Sarsa','n-step Q','A3C'].forEach((name,i)=>{
        const y=54+i*39,n=data[i][v-1];
        svg+=g.text(137,y+20,name,21,'#4935a0',600,'end')+g.rect(154,y,n*15.4,25,i===3?'#00796e':'#6746ce',5)
          +g.text(605,y+20,n.toFixed(1)+'×',21,'#202238',600,'end');
      });
      return svg;
    },
    readout(v){return 'For A3C the reported speedup was '+[1,2.1,3.7,6.9,12.5][v-1]+'×.';},
    note:'Exact Table 2 time-to-score ratios complement the curve families in Figures 3–4 and S9–S10. Figure 3 and S9 measure data in steps. Figure 4 and S10 measure clock time.'
  },
  {
    section:5,refs:[['1',5]],label:'Reported comparison',min:1,max:4,step:1,value:3,h:213,
    alt:'Switch among baseline and A3C comparisons to see their mean and median human-normalized scores.',
    draw(v,g){
      const d=[['DQN',121.9,47.5],['Prioritized DQN',463.6,127.6],['Feedforward A3C',496.8,116.6],['Recurrent A3C',623,112.6]][v-1];
      return g.text(320,28,d[0],26)+g.text(136,80,'Mean',22,'#6746ce',600,'end')+g.rect(151,57,d[1]*.63,29,'#6746ce',6)
        +g.text(619,80,d[1].toFixed(1)+'%',22,'#6746ce',650,'end')+g.text(136,131,'Median',22,'#00796e',600,'end')
        +g.rect(151,108,d[2]*.63,29,'#00796e',6)+g.text(619,131,d[2].toFixed(1)+'%',22,'#00796e',650,'end')
        +g.text(320,192,'Human-normalized score',23);
    },
    readout(v){return v<3?'This variation uses a different learner and compute setup.':'The high mean and the lower median describe different parts of the score distribution.';},
    note:'Companion comparison to Figure 1. Exact Table 1 results use human starts on 57 games. Figure 1 itself plots learning curves on five games and uses a different selection protocol.'
  },
  {
    section:5,refs:[['S6',15],['S7',16],['S8',17]],label:'Task condition',min:1,max:7,step:1,value:3,h:218,
    alt:'Review four combinations of TORCS car speed and opponents, then three MuJoCo tasks tested with visual observations.',
    draw(v,g){
      const data=[['TORCS','Slow car','Open track'],['TORCS','Slow car','Other cars'],['TORCS','Fast car','Open track'],['TORCS','Fast car','Other cars'],['MuJoCo','Pendulum','Swing and balance'],['MuJoCo','Point mass','Move to target'],['MuJoCo','Gripper','Manipulate object']];
      const [name,setting,goal]=data[v-1],x=102+29*v;
      let svg=g.text(320,28,name+' · '+setting,24)+g.rect(83,51,473,97,'#dceaff',10);
      if(v<=4){
        svg+=g.line(116,94,519,94,'#285db5',3)+g.rect(x,75,55,27,'#6746ce',6)+g.circle(x+12,107,6,'#6746ce')+g.circle(x+44,107,6,'#6746ce');
        if(v%2===0)svg+=g.rect(405,77,49,25,'#00796e',6);
      }else if(v===5){svg+=g.line(319,69,352,131,'#6746ce',6)+g.circle(319,69,8,'#00796e')+g.circle(352,131,10,'#6746ce');}
      else if(v===6){svg+=g.circle(237,102,15,'#6746ce')+g.flow(260,103,380,102)+g.circle(415,102,22,'none','#00796e',4);}
      else svg+=g.path('M289 61v35l-26 13m26-13 26 13 M351 61v35l26 12m-26-12-26 12','#6746ce',5)+g.rect(300,104,42,33,'#00796e',4);
      return svg+g.text(320,190,goal,24);
    },
    readout(v){return v<=4?'The driving study changes speed and other traffic.':'The continuous-control study included versions with pixel observations.';},
    note:'Original condition sketches for Figures S6–S8. TORCS compares all four learning methods. MuJoCo tests A3C and includes additional physical-state tasks as well as the three pictured pixel tasks.'
  },
  {
    section:3,refs:[],label:'Which worker event has happened',min:1,max:4,step:1,value:2,h:284,
    alt:'Worker A computes a delta at weight 1.0. Worker B then updates the shared weight to 1.4 before A applies its delta.',
    note:'Toy scalar weight and fixed precomputed deltas of +0.4 from B and −0.1 from A. The workers in the paper compute gradients on local copies and apply them asynchronously to shared parameters.',
    draw:(v,g)=>{
      const {text,rect,circle,line,arrow}=g;
      const colors=['#235cb4','#6141c8','#00796e'];
      const before=[1,1.4,1.3,1.3][v-1],local=v===4?1.3:1;
      let svg=text(320,31,'Global weight and A’s local copy',24);
      [1,1.1,1.2,1.3,1.4,1.5].forEach((n,i)=>{
        const pos=149+84*i;
        svg+=line(pos,96,pos,217,'#dad7e4',2)+text(pos,245,n.toFixed(1),21);
      });
      const p=n=>149+840*(n-1);
      svg+=text(128,121,'Shared',23,colors[1],600,'end')+text(128,198,'A’s copy',23,colors[0],600,'end')
        +rect(149,105,420,24,'#e6ddff',6)+rect(149,182,420,24,'#dceaff',6)
        +circle(p(before),117,13,colors[1],'white',3)+circle(p(local),194,13,colors[0],'white',3);
      if(v===2||v===3) svg+=arrow(p(local),163,p(before),143,colors[2],3);
      return svg+text(320,276,['A computes a delta at 1.0.','B applies an update.','A applies its earlier delta.','A refreshes its local copy.'][v-1],23);
    },
    readout:v=>['A computes −0.1 using its local weight 1.0.','B adds 0.4. Shared becomes 1.4 while A’s copy is still 1.0.','A applies −0.1 to shared 1.4, giving 1.3. Its delta was based on 1.0.','A refreshes to shared 1.3 before a later rollout.'][v-1]
  }
];
