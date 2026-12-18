export default [
  {
    section:1,refs:[['1',2]],label:'Recent camera frame',min:1,max:4,step:1,value:3,h:236,
    alt:'A parcel robot moves across four camera frames. Each frame appears in a four-layer input stack.',
    note:'Figure 1 shows examples of raw screens from five Atari games. This original parcel scene represents the paper’s input problem without recreating any game screen. The four-frame input stack is described in Section 4.1.',
    draw:(v,g)=>{
      const {text,rect,path,circle,flow}=g;
      let svg=text(152,26,'Camera view',25)+text(499,26,'Q-network input',25);
      svg+=rect(33,46,235,137,'#dceaff',10)+path('M42 137H178L243 90M178 137L249 166','#285db5',3);
      svg+=rect(58+27*v,111,45,24,'#fff',6,'#6746ce',2.5)+circle(68+27*v,140,6,'#6746ce')+circle(93+27*v,140,6,'#6746ce');
      svg+=flow(283,110,405,110);
      for(let i=0;i<4;i++){
        const x=427+17*i,y=54+17*i;
        svg+=rect(x,y,107,67,i===v-1?'#c8f2e6':'#e6ddff',7,i===v-1?'#00796e':'#6746ce',2)
          +text(x+28,y+35,String(i+1),23,i===v-1?'#00796e':'#6746ce');
      }
      return svg+text(151,217,'Moment '+v,24,'#285db5')+text(497,217,'Four grayscale frames',23);
    },
    readout:v=>v===1?'One image shows position.':'The vehicle is closer to the fork than in frame 1.'
  },
  {
    section:3,refs:[],label:'Transition step',min:1,max:3,step:1,value:2,h:208,
    alt:'Three highlighted steps separate the action that was recorded from the future value used in its update.',
    note:'Toy replay example based on Algorithm 1. A later random choice remains part of the experience but the target uses the highest next estimate.',
    draw:(v,g)=>{
      const {text,rect,arrow}=g;
      const cards=[['Recorded turn','Upper'],['Random next move','Continue'],['Best next value','8 points']];
      let svg=text(320,27,'What goes into the target?',25);
      for(let i=0;i<3;i++){
        const x=16+i*206,accent=v===i+1;
        svg+=rect(x,53,196,85,accent?'#c8f2e6':'#eee8ff',10)
          +text(x+98,82,cards[i][0],21,accent?'#00796e':'#4935a0')
          +text(x+98,119,cards[i][1],25,accent?'#00796e':'#202238');
      }
      svg+=arrow(521,148,521,170,'#00796e',3);
      return svg+text(320,197,v===1?'Update the upper turn':v===2?'Record the actual reward':'Target: 0 + 0.9 × 8 = 7.2',24);
    },
    readout:v=>['The recorded first action selects which output gets updated.','What the robot actually tried next may be exploratory.','The target uses the largest next value estimate.'][v-1]
  },
  {
    section:4,refs:[['2',7]],label:'Evidence to inspect',min:1,max:4,step:1,value:3,h:246,
    alt:'Four selectable schematic trend lines cover recorded reward or estimated action value for Breakout and Seaquest.',
    note:'Trends sampled from Figure 2. The reward panels summarize played episodes. The value panels average the network’s highest predicted action score over the same fixed set of states at every checkpoint. The plots are rescaled separately so the variation is visible.',
    draw:(v,g)=>{
      const {text,line,path,circle}=g;
      const panels=[['Breakout · reward',[0,5,18,42,89,79,81,100,83,98,80]],['Seaquest · reward',[2,0,51,22,32,80,79,100,56,1,1]],['Breakout · estimated value',[0,8,36,50,66,74,73,79,81,84,100]],['Seaquest · estimated value',[0,23,50,67,76,81,87,90,91,96,100]]];
      const [label,points]=panels[v-1], c=v<3?'#285db5':'#6746ce';
      return text(320,28,label,25,c)+line(69,190,570,190,'#9287a7',2)+line(69,190,69,55,'#9287a7',2)
        +path(points.map((p,i)=>(i?'L':'M')+(71+49*i)+' '+(187-1.37*p)).join(' '),c,4)
        +circle(561,187-1.37*points.at(-1),7,c)+text(320,229,'Training checkpoints →',22);
    },
    readout:v=>v<3?'Episode rewards fluctuate as play changes.':'A fixed set of camera states gives a smoother monitoring curve.'
  },
  {
    section:4,refs:[['3',7]],label:'Moment in the value trace',min:1,max:3,step:1,value:2,h:227,
    alt:'The value rises when a reward becomes possible, peaks just before it arrives and falls afterward.',
    note:'Figure 3 describes a 30-frame Seaquest segment. Here shapes stand for the opportunity, anticipation and aftermath. The curve height is schematic.',
    draw:(v,g)=>{
      const {text,rect,path,line,circle}=g;
      const x=[173,336,490][v-1], y=[105,66,154][v-1];
      return line(46,169,591,169,'#a49ab8',2)+path('M46 151Q102 153 139 132L173 105Q234 77 279 72L336 66Q402 76 440 137L490 154H590','#6746ce',4)
        +line(x,y,x,169,'#6746ce',2)+circle(x,y,11,'#c8f2e6','#00796e',3)
        +text(178,202,'A · appears',22)+text(335,202,'B · near hit',22)+text(502,202,'C · cleared',22)
        +text(320,30,'Largest predicted action value',24);
    },
    readout:v=>['An opportunity appears. Predicted value rises.','The score peaks just before the expected hit.','The opportunity disappears and the estimate falls.'][v-1]
  },
  {
    section:5,refs:[],label:'Game to compare',min:1,max:7,step:1,value:3,h:231,
    alt:'Compare the reported agent scores and human median one Atari game at a time.',
    note:'Exact values from Table 1. The agents report means and the human reports a median. Each game uses its own scale.',
    draw:(v,g)=>{
      const {text,line,circle}=g;
      const [name,dqn,sarsa,human]=[['Beam Rider',4092,996,7456],['Breakout',168,5.2,31],['Enduro',470,129,368],['Pong',20,-19,-3],['Q*bert',1952,614,18900],['Seaquest',1705,665,28010],['Space Invaders',581,271,3690]][v-1];
      const lo=Math.min(0,dqn,sarsa,human), hi=Math.max(dqn,sarsa,human);
      let svg=text(320,28,name,27);
      [['DQN',dqn,'#6746ce'],['Sarsa',sarsa,'#285db5'],['Human',human,'#00796e']].forEach(([label,n,ink],i)=>{
        const y=83+i*55,x=172+320*(n-lo)/(hi-lo);
        svg+=text(145,y+7,label,22,ink,650,'end')+line(172,y,492,y,'#ded8ea',3)+circle(x,y,8,ink)
          +text(615,y+7,String(n).replace('-','−'),23,ink,650,'end');
      });
      return svg;
    },
    readout:v=>[2,3,4].includes(v)?'DQN scored above the human median on this game.':'The human median exceeded DQN’s score on this game.'
  },
  {
    section:3,refs:[],label:'Exploration chance (%)',min:0,max:100,step:5,value:20,h:271,
    alt:'The robot either follows its highest score or makes a uniform random choice. Both routes receive some probability from exploration.',
    note:'Toy fork with two legal turns. Keep the Q estimates at upper 3 and lower 4. Random exploration still chooses the higher-scoring lower route half the time.',
    draw:(v,g)=>{
      const {text,rect}=g;
      const upper=v/2,lower=100-upper,x=176,w=395,explore=w*v/200;
      return text(320,27,'Which route gets tried?',24)
        +text(155,79,'Upper',23,'#235cb4',600,'end')+text(155,147,'Lower',23,'#235cb4',600,'end')
        +rect(x,52,w,38,'#f6f5fb',7)+rect(x,120,w,38,'#f6f5fb',7)
        +rect(x,52,explore,38,'#235cb4',6)+rect(x,120,w*(1-v/100),38,'#6141c8',6)
        +rect(x+w*(1-v/100),120,explore,38,'#235cb4',6)
        +text(604,80,upper+'%',22,'#235cb4')+text(604,148,lower+'%',22,'#235cb4')
        +rect(86,199,20,19,'#6141c8',4)+text(116,215,'Follow value estimates',21,'#6141c8',600,'start')
        +rect(376,199,20,19,'#235cb4',4)+text(406,215,'Choose at random',21,'#235cb4',600,'start')
        +text(320,253,'Two legal turns share the random draws equally.',22);
    },
    readout:v=>'Upper gets '+v/2+'% from random choice. Lower gets '+(100-v)+'% from its higher estimate and another '+v/2+'% from random choice.'
  }
];
