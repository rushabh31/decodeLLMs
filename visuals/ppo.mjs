export default [
  {
    section:1,refs:[['1',3]],label:'New-to-old probability ratio',min:.5,max:1.5,step:.05,value:1.3,h:228,
    alt:'Move the probability ratio along the positive and negative advantage plots and see which score is credited.',
    note:'Original rendering of Equation 7 and Figure 1 using advantages +1 and −1 and ε = 0.2. The vertical axis in each panel increases upward.',
    draw:(v,g)=>{
      const {text,line,path,circle,rect}=g;
      const panels=[{x:51,s:'Positive advantage',c:'#00796e',a:r=>Math.min(r,1.2),edge:1.2,base:.5},{x:353,s:'Negative advantage',c:'#b52e62',a:r=>-Math.max(r,.8),edge:.8,base:-1.5}];
      return panels.map(({x,s,c,a,edge,base})=>{
        const px=r=>x+(r-.5)*235, py=q=>172-(q-base)*124;
        return text(x+117,29,s,23,c)+rect(px(.8),54,94,118,'#eee8ff',5)+line(x,177,x+235,177,'#a39ab4',2)
          +path('M'+px(.5)+' '+py(a(.5))+'L'+px(edge)+' '+py(a(edge))+'L'+px(1.5)+' '+py(a(1.5)),c,4)
          +circle(px(v),py(a(v)),8,c,'#fff',2)+text(px(.5),208,'0.5',21)+text(px(1),208,'1.0',21)+text(px(1.5),208,'1.5',21);
      }).join('');
    },
    readout:v=>'Good outcome: '+Math.min(v,1.2).toFixed(2)+' · Bad outcome: −'+Math.max(v,.8).toFixed(2)
  },
  {
    section:3,refs:[['2',4]],label:'Position along the update',min:0,max:10,step:1,value:5,h:242,
    alt:'Moving farther along the update raises the unclipped objective, but clipped credit eventually falls.',
    note:'Selected curves resampled from Figure 2, with each score curve plotted against the same interpolated update positions. The old policy is at interpolation position 2 and the updated policy is at position 6 on this slider. At the update, the paper reports KL divergence of about 0.02.',
    draw:(v,g)=>{
      const {text,line,path,circle}=g;
      const curves=[[0,4,9,16,24,33,43,55,69,84,100],[0,4,9,16,23,29,33,32,28,23,16]];
      let svg=text(320,28,'A Hopper policy update',25)+line(72,177,568,177,'#aaa0b9',2);
      [[0,'Unclipped','#285db5'],[1,'Clipped','#6746ce']].forEach(([i,name,c])=>{
        const pts=curves[i];
        const y=i=>164-pts[i]*1.06;
        svg+=path(pts.map((n,k)=>(k?'L':'M')+(72+49.6*k)+' '+y(k)).join(' '),c,4)
          +circle(72+49.6*v,y(v),8,c,'#fff',2)+text(168+i*290,217,name,23,c);
      });
      return svg+line(72+49.6*v,57,72+49.6*v,178,'#a49cb4',1.5);
    },
    readout:v=>v===2?'The two objectives agree at the old policy.':v>6?'Beyond the updated policy, a larger move lowers the clipped objective in this plot.':'Move from the old policy toward the authors’ update and compare the two scores.'
  },
  {
    section:4,refs:[],label:'Measured KL, thousandths',min:0,max:30,step:1,value:18,h:222,
    alt:'Compare measured policy change with a target of 0.01 and see how the adaptive penalty moves.',
    note:'Toy target using the paper’s rule in Section 4. With a target of 0.010, the penalty doubles above 0.015 and halves below approximately 0.0067.',
    draw:(v,g)=>{
      const {text,line,circle,rect}=g;
      let svg=text(320,31,'Target KL: 0.010',25);
      [[44,126,'Halve','#dceaff','#285db5'],[170,146,'Keep','#c8f2e6','#00796e'],[316,280,'Double','#ffdeeb','#b52e62']].forEach(([x,w,s,bg,c])=>{
        svg+=rect(x,70,w,67,bg,6)+text(x+w/2,100,s,22,c);
      });
      return svg+circle(44+18.4*v,133,9,'#202238','#fff',2)+text(320,193,'Observed KL: '+(v/1000).toFixed(3),25);
    },
    readout:v=>v<6.6667?'Halve the penalty for the next update.':v>15?'Double the penalty for the next update.':'Keep the penalty for the next update.'
  },
  {
    section:5,refs:[['3',7]],label:'MuJoCo task',min:1,max:7,step:1,value:1,h:237,
    alt:'Cycle through the seven MuJoCo benchmarks and compare selected paper curves for PPO, TRPO and A2C.',
    note:'Figure 3 replotted from sampled PDF curves. Three of the six methods are shown. Each panel has its own reward scale, so compare curves within one task.',
    draw:(v,g)=>{
      const {text,line,path}=g;
      const labels=['HalfCheetah','Hopper','Inverted double pendulum','Inverted pendulum','Reacher','Swimmer','Walker2d'];
      const curves=[[[2,35,61,74,83,90,95,95,97,99,100],[0,1,3,4,6,6,8,12,16,20,26],[1,8,18,29,42,51,61,60,65,66,66]],[[2,31,56,71,75,97,88,92,95,100,96],[0,12,20,30,40,56,65,72,73,83,90],[0,20,24,29,30,33,33,30,31,29,27]],[[0,58,90,96,95,88,98,90,77,93,100],[0,1,1,1,1,1,1,2,2,2,2],[0,3,7,57,73,77,82,71,82,80,84]],[[1,90,95,87,88,88,93,100,96,98,96],[0,89,95,91,94,98,95,95,96,94,91],[1,88,22,25,49,88,91,100,94,100,100]],[[27,90,96,98,99,99,99,99,100,100,100],[5,2,1,0,1,1,2,0,1,1,1],[16,61,74,78,80,84,83,84,83,83,84]],[[1,21,30,40,50,63,71,80,85,84,86],[0,26,35,56,68,80,90,95,98,98,100],[6,8,8,5,5,7,9,6,10,10,9]],[[0,11,19,33,65,84,100,85,89,86,87],[0,6,8,9,10,12,15,18,21,25,32],[0,4,7,13,15,20,19,24,20,22,22]]][v-1];
      let svg=text(320,27,labels[v-1],25)+line(67,168,572,168,'#9990a9',2)+line(67,168,67,48,'#9990a9',2);
      ['PPO','TRPO','A2C'].forEach((s,i)=>{
        const c=['#6746ce','#00796e','#285db5'][i];
        svg+=path(curves[i].map((n,k)=>(k?'L':'M')+(67+50.5*k)+' '+(164-1.09*n)).join(' '),c,3.5)
          +text(153+167*i,228,s,22,c);
      });
      return svg+text(68,192,'0',21)+text(552,192,'1M',21)+text(320,195,'Environment steps',22);
    },
    readout:v=>['PPO pulled ahead on HalfCheetah.','Several methods improved substantially on Hopper.','PPO and the trust-region A2C variant reached high rewards.','Several methods reached a similar upper reward on this simpler task.','Reacher uses negative rewards. Higher on the plot is still better.','On Swimmer the TRPO curve climbed above PPO.','PPO produced a much higher reward than the selected comparison curves.'][v-1]
  },
  {
    section:5,refs:[['4',7]],label:'Humanoid task',min:1,max:3,step:1,value:2,h:218,
    alt:'Cycle through Roboschool humanoid learning curves for running, tracking a changing target and tracking under disturbances.',
    note:'Selected trends from Figure 4, sampled from the PDF traces and rescaled separately. The forward-running chart spans 50 million steps. The two target-tracking charts span 100 million.',
    draw:(v,g)=>{
      const {text,line,path}=g;
      const curves=[[[0,4,25,57,65,73,79,86,91,95,99],[0,4,31,50,61,71,77,84,89,92,100]],[[0,13,17,20,26,34,74,85,91,100,100],[0,12,17,20,24,29,37,58,82,90,92]],[[0,10,42,49,69,76,83,86,91,97,100],[0,9,42,60,66,73,77,83,87,91,95]]][v-1];
      let svg=text(320,29,['Run forward','Follow a changing target','Follow under disturbances'][v-1],25)
        +line(66,163,575,163,'#a499b5',2)+line(66,163,66,52,'#a499b5',2);
      curves.forEach((a,i)=>svg+=path(a.map((n,k)=>(k?'L':'M')+(68+50*k)+' '+(161-n*1.05)).join(' '),i===0?'#6746ce':'#00796e',3.5));
      return svg+text(66,196,'0',22)+text(551,196,v===1?'50M':'100M',22)+text(321,196,'Environment steps',23);
    },
    readout:v=>['The first task rewards forward motion.','The middle task changes the navigation target periodically.','The hardest task combines changing targets and disturbances.'][v-1]
  },
  {
    section:5,refs:[['5',8]],label:'Humanoid movement step',min:0,max:10,step:1,value:6,h:239,
    alt:'A stick figure starts toward one flag, then redirects when a second flag becomes the target.',
    note:'Original schematic of Figure 5’s changing-target example. Positions and gait are illustrative.',
    draw:(v,g)=>{
      const {text,line,path,circle,arrow}=g;
      const redirected=v>=5,x=98+Math.min(v,5)*43+(v>5?(v-5)*25:0),y=143-(v>5?(v-5)*12:0);
      const dx=v%2===0?16:4;
      const flag=(x,y,c)=>line(x,y,x,y+41,c,3)+path('M'+x+' '+y+'h31l-10 11 10 10h-31Z',c,2,c);
      let svg=text(320,30,redirected?'Target moved. Turn and run.':'Run toward the first target',24);
      svg+=path('M87 151H309Q371 149 443 83','#d8cceb',3)+flag(442,130,redirected?'#b8adc9':'#6746ce')
        +flag(548,54,redirected?'#00796e':'#d8d3e6')+circle(x,y-42,11,'#285db5')
        +path('M'+x+' '+(y-28)+' v28 m0 0l'+dx+' 19 m'+(-dx)+' -19l-'+(24-dx)+' 20 m'+(24-dx)+' -34l17 5 m-17-5l-16 6','#285db5',4);
      return svg+arrow(x+30,y-10,x+62,y-10-(redirected?20:0),'#00796e',3)
        +text(320,222,redirected?'Steering follows the new goal':'The old goal is ahead',22);
    },
    readout:v=>v<5?'Running toward the first flag.':'The location changed, so the learned policy adjusts its path.'
  },
  {
    section:5,refs:[['6',11]],label:'Atari game in paper order',min:1,max:49,step:1,value:4,h:235,
    alt:'Browse all 49 Atari games and see their exact final scores for A2C, ACER and PPO.',
    note:'Figure 6 plots the learning curves for these 49 games. This companion view uses their exact last-100-episode scores from Table 6, at 40 million game frames. Games use different score scales.',
    draw:(v,g)=>{
      const {text,line,circle}=g;
      const [game,...scores]=[["Alien",1141.7,1655.4,1850.3],["Amidar",380.8,827.6,674.6],["Assault",1562.9,4653.8,4971.9],["Asterix",3176.3,6801.2,4532.5],["Asteroids",1653.3,2389.3,2097.5],["Atlantis",729265.3,1841376.0,2311815.0],["BankHeist",1095.3,1177.5,1280.6],["BattleZone",3080.0,8983.3,17366.7],["BeamRider",3031.7,3863.3,1590.0],["Bowling",30.1,33.3,40.1],["Boxing",17.7,98.9,94.6],["Breakout",303.0,456.4,274.8],["Centipede",3496.5,8904.8,4386.4],["ChopperCommand",1171.7,5287.7,3516.3],["CrazyClimber",107770.0,132461.0,110202.0],["DemonAttack",6639.1,38808.3,11378.4],["DoubleDunk",-16.2,-13.2,-14.9],["Enduro",0.0,0.0,758.3],["FishingDerby",20.6,34.7,17.8],["Freeway",0.0,0.0,32.5],["Frostbite",261.8,285.6,314.2],["Gopher",1500.9,37802.3,2932.9],["Gravitar",194.0,225.3,737.2],["IceHockey",-6.4,-5.9,-4.2],["Jamesbond",52.3,261.8,560.7],["Kangaroo",45.3,50.0,9928.7],["Krull",8367.4,7268.4,7942.3],["KungFuMaster",24900.3,27599.3,23310.3],["MontezumaRevenge",0.0,0.3,42.0],["MsPacman",1626.9,2718.5,2096.5],["NameThisGame",5961.2,8488.0,6254.9],["Pitfall",-55.0,-16.9,-32.9],["Pong",19.7,20.7,20.7],["PrivateEye",91.3,182.0,69.5],["Qbert",10065.7,15316.6,14293.3],["Riverraid",7653.5,9125.1,8393.6],["RoadRunner",32810.0,35466.0,25076.0],["Robotank",2.2,2.5,5.5],["Seaquest",1714.3,1739.5,1204.5],["SpaceInvaders",744.5,1213.9,942.5],["StarGunner",26204.0,49817.7,32689.0],["Tennis",-22.2,-17.6,-14.8],["TimePilot",2898.0,4175.7,4342.0],["Tutankham",206.8,280.8,254.4],["UpNDown",17369.8,145051.4,95445.0],["Venture",0.0,0.0,0.0],["VideoPinball",19735.9,156225.6,37389.0],["WizardOfWor",859.0,2308.3,4185.3],["Zaxxon",16.3,29.0,5008.7]][v-1];
      const lo=Math.min(...scores),hi=Math.max(...scores);
      let svg=text(320,28,game,25);
      ['A2C','ACER','PPO'].forEach((name,i)=>{
        const y=76+i*55,c=['#285db5','#00796e','#6746ce'][i];
        const x=158+(hi===lo?.5:(scores[i]-lo)/(hi-lo))*294;
        svg+=text(133,y+7,name,22,c,650,'end')+line(158,y,452,y,'#e2dcef',3)+circle(x,y,9,c)
          +text(616,y+7,scores[i].toLocaleString('en-US',{minimumFractionDigits:1,maximumFractionDigits:1}),22,c,650,'end');
      });
      return svg;
    },
    readout:v=>'Final episode-average rewards for '+["Alien","Amidar","Assault","Asterix","Asteroids","Atlantis","BankHeist","BattleZone","BeamRider","Bowling","Boxing","Breakout","Centipede","ChopperCommand","CrazyClimber","DemonAttack","DoubleDunk","Enduro","FishingDerby","Freeway","Frostbite","Gopher","Gravitar","IceHockey","Jamesbond","Kangaroo","Krull","KungFuMaster","MontezumaRevenge","MsPacman","NameThisGame","Pitfall","Pong","PrivateEye","Qbert","Riverraid","RoadRunner","Robotank","Seaquest","SpaceInvaders","StarGunner","Tennis","TimePilot","Tutankham","UpNDown","Venture","VideoPinball","WizardOfWor","Zaxxon"][v-1]+'.'
  },
  {
    section:2,refs:[],label:'How the segment ends',min:1,max:2,step:1,value:1,h:279,
    alt:'With a forecast at the segment boundary the first advantage is positive. At a true episode end there is no future value and the first advantage becomes slightly negative.',
    note:'Toy segment from the text above. The two rewards remain 0 and 3. Discount 0.9 times λ of 0.8 gives a weight of 0.72 on the second error.',
    draw:(v,g)=>{
      const {text,rect,line,circle,arrow}=g;
      const terminal=v===2,next=terminal?0:2,δ=terminal?-1:.8,a=.6+.72*δ,x=n=>326+160*n,ink=a<0?'#ba3863':'#00796e';
      return text(320,32,'Does any predicted reward remain?',24)
        +rect(43,57,149,47,'#dceaff',8)+text(118,88,'Value 3',22,'#235cb4')+arrow(197,81,232,81,'#235cb4')
        +rect(239,57,149,47,'#dceaff',8)+text(314,88,'Value 4',22,'#235cb4')+arrow(394,81,429,81,'#235cb4')
        +rect(437,57,160,47,terminal?'#ffdeeb':'#c8f2e6',8)+text(517,88,'Boundary '+next,23,terminal?'#ba3863':'#00796e')
        +text(320,143,'0.60 + 0.72 × ('+δ.toFixed(2)+')',25)
        +line(87,192,553,192,'#a09aaf',2)+line(x(0),170,x(0),211,'#61667a',2)
        +rect(Math.min(x(0),x(a)),176,Math.abs(x(a)-x(0)),32,ink,5)
        +text(x(0),238,'0',21)+text(320,271,'First advantage: '+a.toFixed(3),24,ink);
    },
    readout:v=>v===1?'Cutoff in an ongoing episode: keep the predicted boundary value of 2. The advantage is +1.176.':'Episode truly ends: future value is 0. The last error changes to −1 and the first advantage becomes −0.120.'
  }
];
