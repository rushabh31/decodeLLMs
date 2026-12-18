export default [
  {
    section:1,refs:[['3',3]],label:'Dreamer loop phase',min:1,max:3,step:1,value:2,h:231,
    alt:'A three-part loop distinguishes fitting a model from real experience, training in imagination, and acting in the real environment.',
    note:'Original adaptation of Figure 3 and Algorithm 1. Camera input is used to infer the starting latent state. Imagined transitions do not require fresh images.',
    draw:(v,g)=>{
      const {text,rect,circle,flow,path}=g;
      const cards=[['Experience','Image + action','Train state model'],['Imagination','State + policy','Train behavior'],['Environment','State + actor','Make a real move']];
      let svg=text(320,28,'Three places Dreamer learns',25);
      cards.forEach(([a,b,c],i)=>{
        const x=17+205*i, active=i===v-1, ink=active?'#00796e':'#4935a0';
        svg+=rect(x,47,193,120,active?'#c8f2e6':'#eee8ff',10)
          +text(x+96,76,a,23,ink)+text(x+96,111,b,21,ink)+text(x+96,141,c,21,ink);
        if(i<2)svg+=flow(x+193,103,x+204,103,'#6746ce');
      });
      return svg+path('M522 175v20H114v-20','#6746ce',2)+text(320,222,'Save the real outcomes',22);
    },
    readout:v=>['Train the prediction model with camera observations and rewards.','Use imagined states and rewards to train the actor and critic.','The trained actor chooses moves and returns new experience.'][v-1]
  },
  {
    section:1,refs:[['5',5]],label:'Observation or predicted step',min:1,max:10,step:1,value:6,h:226,
    alt:'Five context camera frames are followed by five checkpoints during 45 predicted steps.',
    note:'Figure 5 compares decoded predictions with held-out sequences after five context images and predicts 45 steps from only recorded actions. This invented cup path shows the protocol. Offsets illustrate possible accumulating error, with no measured positions.',
    draw:(v,g)=>{
      const {text,rect,path,circle}=g;
      const step=v<=5?v:(v-5)*9+5;
      const x=100+Math.min(400,step*7.7), error=v<=5?0:(v-5)**2*1.6;
      let svg=text(320,29,v<=5?'Context image '+step:'Predicted time step '+step,25);
      [['Held-out camera',78,x,'#285db5'],['Decoded state',159,x-error,'#6746ce']].forEach(([label,y,pos,c])=>{
        svg+=text(196,y-8,label,22,c,600,'end')+rect(220,y-27,373,45,'#f1ecfa',8)
          +path('M'+(230+(pos-100)*.8)+' '+(y-18)+'h31l-4 27h-23Z',c,2,'#ffe1bd');
      });
      return svg+text(320,218,v<=5?'Camera helps infer the state':'Only the action enters the next prediction',22);
    },
    readout:v=>v<=5?'The model can see the context image.':'The world model predicts without seeing the next camera image.'
  },
  {
    section:2,refs:[['4',4]],label:'Control task',min:1,max:4,step:1,value:3,h:249,
    alt:'Switch between the four imagination-horizon experiments and compare Dreamer, an actor without a value model and PlaNet.',
    note:'Figure 4 curves sampled from the PDF and replotted on a shared within-task vertical scale. Longer horizons help differently across the tasks.',
    draw:(v,g)=>{
      const {text,path,line}=g;
      const curves=[[[2,86,97,95,94,88,93,100,100,97,97],[0,15,27,25,31,32,36,36,36,48,48],[7,25,32,44,48,41,42,55,55,57,57]],[[16,93,100,93,96,95,95,98,98,97,97],[0,19,25,47,59,77,65,98,98,95,95],[15,33,41,65,67,60,49,45,45,17,17]],[[14,45,99,100,100,95,99,93,93,98,98],[3,7,20,92,80,74,100,97,97,84,84],[5,0,4,8,12,4,10,6,6,7,7]],[[0,100,99,99,100,100,97,97,53,53,27],[2,25,91,100,100,100,94,94,76,76,48],[4,20,96,95,91,72,80,80,59,59,41]]][v-1];
      let svg=text(320,29,['Cartpole swing-up','Cheetah run','Quadruped walk','Walker walk'][v-1],25)+line(58,169,586,169,'#998eaa',2)+line(58,169,58,51,'#998eaa',2);
      ['Dreamer','No value','PlaNet'].forEach((s,i)=>{
        const c=['#6746ce','#00796e','#285db5'][i];
        svg+=path(curves[i].map((n,k)=>(k?'L':'M')+(60+52.5*k)+' '+(165-n*1.08)).join(' '),c,3.5)
          +text(129+190*i,234,s,22,c);
      });
      return svg+text(320,203,'Short → long imagination horizon',22);
    },
    readout:v=>['Dreamer outperforms both alternatives over much of the reported comparison.','The relative scores vary with the imagination horizon.','PlaNet struggles across the shown horizons.','At long horizons the three curves become more similar.'][v-1]
  },
  {
    section:3,refs:[['1',1]],label:'Steps for credit to travel back',min:1,max:4,step:1,value:3,h:224,
    alt:'A reward forecast at the end of imagined states sends a gradient back to an early action.',
    note:'Original adaptation of Figure 1. The backward arrows represent derivatives through predicted states, while forward arrows represent imagined transitions.',
    draw:(v,g)=>{
      const {text,circle,arrow,flow,path}=g;
      let svg=text(320,32,'Imagination runs forward',24);
      for(let i=0;i<5;i++){
        const x=77+121*i;
        svg+=circle(x,91,29,i===4?'#c8f2e6':'#e6ddff')+text(x,99,i===4?'Value':'s'+i,21,i===4?'#00796e':'#4935a0');
        if(i<4)svg+=flow(x+34,91,x+84,91);
      }
      for(let j=0;j<v;j++){
        const x=562-121*j;
        svg+=arrow(x,146,x-105,146,'#00796e',3);
      }
      return svg+text(320,196,'Training traces credit backward',24,'#00796e');
    },
    readout:v=>'The value signal reaches back '+v+(v===1?' transition.':' transitions.')
  },
  {
    section:4,refs:[['7',7],['10',17]],label:'Which control problem?',min:1,max:2,step:1,value:1,h:226,
    alt:'Toggle between a delayed-reward hop and a steady walk to compare the information available to a short planning horizon.',
    note:'Figures 7 and 10 compare learning curves with and without a value model. This original reward strip illustrates the long-horizon credit problem in the hopping examples and the more reactive walking example.',
    draw:(v,g)=>{
      const {text,rect,circle,line,path}=g;
      let svg=text(320,32,v===1?'Delayed reward · hopping':'Frequent feedback · walking',25)+rect(40,58,291,104,'#e6ddff',10)
        +line(74,114,558,114,'#aaa1b9',3)+line(331,53,331,166,'#6746ce',2);
      for(let i=0;i<6;i++){
        const x=77+95*i,pays=v===1?i===5:i>0;
        svg+=circle(x,114,pays?14:8,pays?'#00796e':'#a59bc0');
        if(pays)svg+=text(x,93,'+1',21,'#00796e');
      }
      return svg+text(176,193,'Inside short horizon',22,'#6746ce')+text(481,193,'Later in the trajectory',22,'#00796e');
    },
    readout:v=>v===1?'The reward lies beyond the short horizon. A value estimate can give the early action credit.':'The actor can already see reward inside this short horizon.'
  },
  {
    section:5,refs:[['2',2]],label:'Control scene',min:1,max:5,step:1,value:2,h:223,
    alt:'Five original icons represent the Cup, Acrobot, Hopper, Walker and Quadruped visual benchmarks.',
    note:'Original schematic icons for the five examples in Figure 2. The agent received camera images, not these sketches.',
    draw:(v,g)=>{
      const {text,path,line,circle,rect}=g;
      const c='#6746ce',name=['Cup','Acrobot','Hopper','Walker','Quadruped'][v-1];
      let svg=rect(115,43,412,125,'#e7effc',13)+line(143,152,501,152,'#285db5',2)+text(319,27,name,26);
      const shapes=[
        'M235 86h61l-6 47h-49Z M336 128v21h87v-21',
        'M315 76l-38 24 61 40 M315 76h20',
        'M303 61h47v39h-47Z M329 101l-17 29 35 19',
        'M310 62h36v39h-36Z M317 100l-29 48 M338 100l33 48',
        'M255 75h123v40H255Z M267 115l-13 33 M294 115l6 33 M344 115l-2 33 M367 115l18 33'
      ];
      svg+=path(shapes[v-1],c,4,v===1?'#ffe1bd':'none');
      return svg+text(320,209,['Catch a moving object','Swing linked joints upward','Coordinate pushes and contact','Balance while stepping','Coordinate four legs'][v-1],23);
    },
    readout:v=>['Cup: timed contact.','Acrobot: delayed reward for swing-up.','Hopper: coordinated contact.','Walker: balance and repeated steps.','Quadruped: many degrees of freedom.'][v-1]
  },
  {
    section:5,refs:[['6',6]],label:'Compare suite mean or select a task',min:1,max:5,step:1,value:1,h:231,
    alt:'Compare exact reported values of Dreamer, PlaNet and D4PG for the aggregate and four individual control tasks.',
    note:'Figure 6 compares task scores at different data budgets. This view uses Appendix G values. Dreamer and PlaNet used 5M steps. D4PG used 100M.',
    draw:(v,g)=>{
      const {text,rect}=g;
      const [name,...scores]=[['Suite average',823.39,332.97,786.32],['Cup Catch',962.48,455.98,980.50],['Cheetah Run',894.56,496.12,523.80],['Hopper Hop',368.97,.37,242],['Walker Walk',961.67,944.70,968.30]][v-1];
      let svg=text(320,26,name,25);
      ['Dreamer','PlaNet','D4PG'].forEach((n,i)=>{
        const y=49+i*54,c=['#6746ce','#285db5','#00796e'][i];
        svg+=text(137,y+23,n,22,c,650,'end')+rect(156,y,350,29,'#f2edf9',6)+rect(156,y,scores[i]*.35,29,c,6)
          +text(617,y+23,scores[i].toFixed(2),22,c,650,'end');
      });
      return svg+text(320,216,'Mean episode return',22);
    },
    readout:v=>v===1?'Dreamer has the highest reported mean across the suite.':'Compare agents within this task while noting their different step budgets.'
  },
  {
    section:5,refs:[['8',8],['11',18]],label:'Training signal',min:1,max:3,step:1,value:1,h:221,
    alt:'See which training targets the state model is asked to preserve under reconstruction, contrastive learning and reward-only training.',
    note:'Figures 8 and 11 compare representation losses across tasks. This schematic highlights which signals differ. Reconstruction performed best on most measured tasks.',
    draw:(v,g)=>{
      const {text,rect,path,flow}=g;
      const rows=[['Reconstruction','Predict the camera image','Predict reward'],['Contrastive','Match the correct image','Predict reward'],['Reward only','No image-based target','Predict reward']];
      const [name,first,second]=rows[v-1];
      return text(320,31,name,26)+rect(40,75,176,68,'#e6ddff',10)+text(127,115,'Latent state',24,'#6746ce')
        +flow(229,108,317,108)+path('M330 109L368 77M330 109L368 151','#6746ce',3)
        +rect(376,49,234,49,v===3?'#f1eef7':'#dceaff',8)+text(493,80,first,21,v===3?'#686982':'#285db5')
        +rect(376,128,234,49,'#c8f2e6',8)+text(492,159,second,22,'#00796e')
        +text(319,212,'Targets train the representation',22);
    },
    readout:v=>['Preserve enough information to reconstruct pixels and predict rewards.','Recognize the matching image instead of rebuilding it.','Reward alone gives little signal when almost every step earns zero.'][v-1]
  },
  {
    section:5,refs:[['9',16]],label:'Still active at this imagined step (%)',min:0,max:100,step:5,value:40,h:218,
    alt:'A toy continuation probability changes how much a late predicted score counts in a discrete action task.',
    note:'Figure 9 extends Dreamer to selected discrete tasks. The plot here illustrates how predicted episode termination weighs imagined future rewards, not a game score.',
    draw:(v,g)=>{
      const {text,rect,flow,circle}=g;
      return text(320,31,'Does the imagined episode continue?',24)
        +rect(32,67,217,66,'#e6ddff',11)+text(141,107,'Chance: '+v+'%',24,'#6746ce')+flow(259,100,368,100)
        +circle(467,101,28+33*v/100,'#c8f2e6')+text(467,109,(5*v/100).toFixed(1),31,'#00796e')
        +text(319,197,'Weighted contribution of a 5-point estimate',22);
    },
    readout:v=>'The example’s late value contributes '+(5*v/100).toFixed(1)+' of 5 points.'
  },
  {
    section:5,refs:[['12',19]],label:'Action-repeat setting',min:1,max:3,step:1,value:2,h:218,
    alt:'Eight simulator steps show decisions held for one, two or four steps at a time.',
    note:'Original diagram of the action-repeat variable compared in Figure 12. The paper used two random seeds in these tests and found that repeat 2 worked best across tasks.',
    draw:(v,g)=>{
      const {text,rect}=g;
      const repeat=[1,2,4][v-1],palette=['#e6ddff','#c8f2e6','#dceaff','#ffe1bd'];
      let svg=text(320,29,'Decisions across eight simulator steps',24);
      for(let i=0;i<8;i++){
        const block=Math.floor(i/repeat),x=34+i*72;
        svg+=rect(x,61,64,54,palette[block%4],8)+text(x+32,96,String(block+1),23)
          +text(x+32,145,String(i+1),21);
      }
      return svg+text(320,202,'Repeat '+repeat+' → '+8/repeat+' decisions',24,'#6746ce');
    },
    readout:v=>{const repeat=[1,2,4][v-1];return 'Each decision is held for '+repeat+(repeat===1?' simulator step.':' simulator steps.');}
  },
  {
    section:3,refs:[],label:'Actor mean for the push',min:-2,max:2,step:0.1,value:0.5,h:271,
    alt:'For a fixed noise sample, a changed actor mean moves the unsquashed action and the final bounded push.',
    note:'Toy continuous actor with spread 0.4 and a fixed standard-normal noise draw of 0.5. The bounded push is tanh(mean + 0.4 × 0.5). Dreamer differentiates through sampled actions using this form.',
    draw:(v,g)=>{
      const {text,line,rect,circle,arrow}=g;
      const a=Math.tanh(v+.2), fx=n=>115+(n+2.2)*92,ax=n=>115+(n+1)*202.4;
      return text(320,29,'Hold the random draw fixed',25)
        +text(320,65,'Before bounding: mean + 0.20',22,'#235cb4')
        +line(115,101,520,101,'#a09aaf',2)+line(fx(0),88,fx(0),114,'#a09aaf',2)
        +circle(fx(v),101,8,'#235cb4','white',2)+arrow(fx(v),87,fx(v+.2),87,'#6141c8',3)
        +circle(fx(v+.2),101,10,'#6141c8','white',2)
        +text(320,152,'After tanh: bounded push',22,'#00796e')
        +rect(115,173,405,34,'#c8f2e6',8)+line(ax(0),173,ax(0),207,'#00796e',2)
        +circle(ax(a),190,12,'#00796e','white',3)
        +text(115,239,'−1',22)+text(317,239,'0',22)+text(520,239,'+1',22);
    },
    readout:v=>{
      const u=v+.2,a=Math.tanh(u);
      return 'Mean '+v.toFixed(1)+' gives '+u.toFixed(2)+' before tanh and a push of '+a.toFixed(3)+' after tanh. Small mean changes matter less near either limit.';
    }
  }
];
