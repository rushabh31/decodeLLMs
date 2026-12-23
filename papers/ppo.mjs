export default {
  id: 'ppo',
  title: 'Proximal Policy Optimization Algorithms',
  authors: 'John Schulman et al.',
  source: 'https://arxiv.org/abs/1707.06347v2',
  year: 2017,
  intro: "One practice catch starts with a 40% chance of moving right. Keep the old chance written down. PPO compares it with the new one and uses the result to decide how much that catch should count in training.",
  sections: [
    {
      heading: "What does one catch add to the batch?",
      text: "At this spot, the cart’s rule gives left 30 chances out of 100, wait 30 and right 40. A rule with chances for actions is a **policy**. To use this one, draw a number from 1 to 100. Numbers 1–30 mean left, 31–60 mean wait and 61–100 mean right. A draw of 79 sends the cart right. A draw of 52 makes it wait.\nRepeat under the same rule and record the position, the move and the reward. For this right move, also save its old chance, 0.40. Later we will divide a new right-move chance by that number to see how much it changed.",
      figure: {
        label: 'Draw from 1 to 100', min: 1, max: 100, step: 1, value: 79, h: 270,
        alt: 'A sample from the old policy selects left, wait or right with probabilities 30, 30 and 40 percent.',
        draw: (v,g) => {
          const {text,rect,line,circle,arrow}=g;
          const move=v<=30?0:v<=60?1:2, c=['#235cb4','#61667a','#6141c8'], x=[165,320,475][move];
          return text(320,27,'Old policy at this cart position',23)
            +rect(50,42,162,44,'#dceaff',7)+rect(212,42,162,44,'#f6f5fb',7)+rect(374,42,216,44,'#e6ddff',7)
            +text(131,73,'Left 30%',21,c[0])+text(293,73,'Wait 30%',21,c[1])+text(482,73,'Right 40%',21,c[2])
            +circle(50+5.4*(v-.5),104,8,c[move],'#fff',2)
            +rect(356,121,37,32,'#ffe1bd',4,'#c34e0e',2)+line(375,154,375,172,'#c34e0e',2)
            +line(103,224,536,224,'#88849c',2)+rect(276,177,88,34,'#f6f5fb',5)
            +(move===1?'':arrow(320,199,x,199,c[move],4))
            +rect(x-42,181,84,34,['#dceaff','#f6f5fb','#e6ddff'][move],5,c[move],2)
            +circle(x-24,218,7,c[move])+circle(x+24,218,7,c[move])
            +text(320,260,'Recorded move: '+['left','wait','right'][move],23,c[move]);
        },
        readout: v => 'Drawing '+v+' makes the cart '+(v<=30?'turn left. That move has 30 chances out of 100.':v<=60?'wait. That move has 30 chances out of 100.':'turn right. That move has 40 chances out of 100.'),
        note: "The cart stays at the same spot. Move the number to 60 and then to 61 to see how the rule picks a different action."
      }
    },
    {
      heading: "Was the nudge better than expected?",
      text: "Imagine we usually expect an attempt from this spot to earn 3 points. That forecast is the **value estimate**. A catch earning 5 comes in 2 points above the forecast. A miss earning 1 comes in 2 below. This amount above or below the forecast estimates the move’s **advantage**. A return of 3 just meets expectations, so this comparison gives zero reason on its own to make the move more or less likely.\nA score of 3 might be good from much farther away. That is why the forecast goes with the cart’s situation.",
      figure: {
        label: 'Reward actually earned', min: 1, max: 5, step: 1, value: 5, h: 250,
        alt: 'A fixed baseline of 3 is compared with a varying observed return. The signed gap is the toy advantage.',
        draw: (v,g) => {
          const {text,line,circle,arrow,rect}=g;
          const x=n=>78+n*96,theGap=v-3,col=theGap<0?'#ba3863':theGap>0?'#00796e':'#61667a';
          let svg=rect(45,86,550,74,'#f6f5fb',10)+line(x(0),120,x(5),120,'#8e8b9e',2)
            +text(x(3),43,'Expected: 3',24,'#235cb4')+line(x(3),52,x(3),108,'#235cb4',3)+circle(x(3),120,9,'#235cb4');
          for(let i=0;i<=5;i++) svg+=line(x(i),130,x(i),143,'#8e8b9e',2)+text(x(i),182,String(i),22);
          if(theGap!==0) svg+=arrow(x(3),92,x(v),92,col,4);
          return svg+circle(x(v),120,12,col,'#fff',3)+text(320,227,'Advantage = '+v+' − 3 = '+(theGap>0?'+':'')+theGap,27,col);
        },
        readout: v => v===3?'The outcome matches the expectation. Advantage is 0.':'The outcome is '+Math.abs(v-3)+' points '+(v>3?'above':'below')+' expectation. The toy advantage is '+(v>3?'+':'')+(v-3)+'.',
        note: "Invented completed returns for the pictured cart position. PPO can also estimate advantage from a partial trajectory and a forecast of later rewards."
      },
      after: "A better result than expected gives the rule a reason to pick that move more often. A worse result gives it a reason to pick it less often. The update averages scores over a batch because a single successful catch can be lucky."
    },
    {
      heading: "How different is the proposed policy?",
      text: "Return to the recorded right nudge. A proposal assigns it probability 0.44. Compare it with the saved 0.40 by dividing: 0.44 ÷ 0.40 = 1.10. Right became four percentage points more likely, which is a 10% increase relative to its old chance. The **probability ratio** tells us how much the new policy favors this particular recorded action at the same observation.\nTry 0.36. The ratio is 0.90. Equal changes in percentage points can yield different ratios when the original chances differ.",
      figure: {
        alt: 'A fixed old probability of 40 percent is compared to the proposed probability, which sets the PPO ratio.',
        label: 'Proposed right nudge (%)', min: 20, max: 64, step: 2, value: 44, h: 211,
        draw: (v,g) => {
          const {text, rect, line} = g;
          let svg = text(150,31,'Chance of nudging right',23,'#202238',650,'start');
          [['Old',40,'#285db5'],['Proposed',v,'#6746ce']].forEach(([name,p,color],i)=>{
            const y=52+57*i;
            svg+=text(125,y+23,name,22,'#202238',600,'end')+rect(150,y,408,29,'#f0eef9',6)
              +rect(150,y,p*4.08,29,color,6)+text(160+p*4.08,y+23,p+'%',22,color,650,'start');
          });
          return svg+line(313.2,89,313.2,107,'#285db5',2)+text(320,187,'Ratio '+(v/40).toFixed(2)+'  =  '+v+' ÷ 40',25,'#6746ce');
        },
        readout: v => 'Proposed probability is ' + (v/40).toFixed(2) + ' times the old probability.',
        note: "Invented action probabilities. The two bars share the same scale and the denominator remains 0.40."
      }
    },
    {
      heading: "At what point does the score flatten?",
      text: "Take the catch with advantage +2 and a proposal of 56% right. Its ratio is 0.56 ÷ 0.40 = 1.40. Multiplying by +2 would give 2.80. PPO also checks a version of the ratio limited to 20% on either side of 1 in this example. This is called clipping. Here the cap is 1.20 and multiplying it by +2 gives 2.40. The training rule uses the smaller of the two scores, so the larger guess buys no more credit. The curve goes flat at 48%, since 0.40 × 1.20 = 0.48.\nFor the missed catch with advantage −2, try 28% right. The ratio of 0.70 gives −1.40, while the clipped ratio of 0.80 gives −1.60. Since −1.60 is lower than −1.40, the rule uses −1.60. Lowering the bad move below 32% buys no extra credit. Harmful changes keep lowering the score.\nThe two curves keep those advantages fixed at +2 and −2 while you change the proposed probability. Try 56% on the green curve and 28% on the pink curve to check the two scores.",
      figure: {
        alt: 'The contribution of a good move flattens above ratio 1.2. The contribution of a bad move flattens below 0.8.',
        label: 'Proposed right nudge (%)', min: 20, max: 64, step: 2, value: 52, h: 276,
        draw: (v,g) => {
          const {text, rect, line, path, circle} = g;
          const panels = [
            {x:37, name:'Good outcome', color:'#00796e', fill:'#c8f2e6', edge:1.2, score:r=>2*Math.min(r,1.2)},
            {x:343, name:'Bad outcome', color:'#b52e62', fill:'#ffdeeb', edge:.8, score:r=>-2*Math.max(r,.8)}
          ];
          return panels.map((p,i)=>{
            const x=r=>p.x+(r-.5)/1.1*260;
            const y=s=>i===0 ? 169-(s-1)*50 : 85+(-s-1)*50;
            return text(p.x+130,35,p.name,23,p.color)+rect(x(.8),58,x(1.2)-x(.8),143,p.fill,0)
              +line(p.x,201,p.x+260,201,'#686982',2)+line(x(1),59,x(1),201,'#686982',1)
              +path('M'+x(.5)+' '+y(p.score(.5))+' L'+x(p.edge)+' '+y(p.score(p.edge))+' L'+x(1.6)+' '+y(p.score(1.6)),p.color,4)
              +circle(x(v/40),y(p.score(v/40)),8,p.color,'#fff',2)
              +text(x(.5),231,'0.5',21)+text(x(1),231,'1.0',21)+text(x(1.6),231,'1.6',21);
          }).join('')+text(320,267,'New probability ÷ old probability',23);
        },
        readout: v => 'At ratio ' + (v/40).toFixed(2) + ', good move credit is ' + (2*Math.min(v/40,1.2)).toFixed(2) + ' and bad move credit is −' + (2*Math.max(v/40,.8)).toFixed(2) + '.',
        note: "Figure 1’s objective with invented advantages +2 and −2. The two panels have separate vertical ranges."
      },
      after: "The benefit flattens for this sample. Other moves in the batch share model weights and can still push that probability further. This one attempt runs out of influence in that direction. Other attempts can still change the rule.",
      aside: {
        title: 'Which score does PPO choose?',
        formula: 'min(r × A, clip(r, 1 − ε, 1 + ε) × A)',
        body: "Compute both products before taking the minimum. The sign of A matters because multiplying by a negative advantage reverses their order. Once every sample has a clipped score, PPO optimizes their average together with other loss terms in Equation 9.",
        ref: 'Equation 7'
      }
    },
    {
      heading: "When does 0.40 stop being the reference?",
      text: "The cart reuses the same recorded catches for several rounds of adjusting the policy’s numbers. The current policy keeps changing during those passes. For the recorded right move, compare every proposal with the probability saved at collection, 0.40. If a first pass raises it to 44% and a second raises it to 48%, the second ratio is still 0.48 ÷ 0.40 = 1.20.\nAfter training on this batch, use the updated policy to collect a fresh batch. Any new right nudges carry whatever new probability applied when they were drawn.",
      figure: {
        label: 'Practice and update stage', min: 1, max: 5, step: 1, value: 3, h: 275,
        alt: 'A fixed reference and practice buffer remain in place during optimizer passes. They change after the next collection.',
        draw: (v,g) => {
          const {text,rect,circle,line,arrow}=g;
          const train=v>=2&&v<=4,next=v===5,pass=train?v-1:0;
          let svg=text(320,30,'One batch, several passes',25)
            +rect(38,55,168,67,'#dceaff',9)+text(122,82,'Saved policy',22,'#235cb4')+text(122,109,next?'New reference':'Old reference',21,'#235cb4')
            +rect(229,55,180,67,'#e6ddff',9)+text(319,82,'Recorded batch',22,'#6141c8')+text(319,109,next?'New catches':'Same catches',21,'#6141c8')
            +rect(433,55,169,67,'#c8f2e6',9)+text(517,82,'Live policy',22,'#00796e')+text(517,109,pass?'After pass '+pass:next?'Collecting':'Collecting',21,'#00796e')
            +arrow(204,144,231,144,next?'#00796e':'#235cb4')+arrow(407,144,436,144,train?'#6141c8':'#b8b4c7');
          for(let i=1;i<=5;i++){
            const x=85+(i-1)*118;
            if(i<5) svg+=line(x+17,192,x+101,192,'#c7c3d0',3);
            svg+=circle(x,192,i===v?19:11,i===v?'#6141c8':'#e6ddff')
              +text(x,238,['Collect','Pass 1','Pass 2','Pass 3','Collect'][i-1],21);
          }
          return svg;
        },
        readout: v => v===1?'Collect with the old policy and save that policy as the reference.':v===5?'Collect with the updated policy. The new batch gets its own reference.':'Pass '+(v-1)+': the live policy changes. The recorded catches and old-policy probabilities stay fixed.',
        note: "Algorithm 1 illustrated with an invented batch and three optimizer passes. New data and a new reference enter together."
      },
      after: "The saved moves and scores help rewrite the rule. Once the cart is ready to use that rule, it just draws a number to choose what to do."
    },
    {
      heading: "How did clipping compare on simulated tasks?",
      text: "In Table 1 the authors compare objectives on seven MuJoCo movement tasks with three runs per task. A clipping setting of 0.20 yields a normalized mean of 0.82. Another setting scored −0.39. It used neither clipping nor a KL penalty, a cost for how much the whole set of action chances changed. Performance is first scaled per task from zero for a random policy to one for the best result, then averaged, so the negative mean isn’t a negative percentage of goals completed.\nA very poor half-cheetah result drives much of the below-zero score. The same table shows means of 0.76 at a clip of 0.10 and 0.70 at 0.30. The setting that wins this comparison still depends on the benchmark and the other choices the authors held fixed.",
      figure: {
        label: 'Setting to inspect', min: 1, max: 4, step: 1, value: 3, h: 282,
        alt: 'On a shared scale, three clipping settings score above zero and the run without clipping or a penalty scores below zero.',
        draw: (v,g) => {
          const {text,rect,line,circle}=g;
          const scores=[-.39,.76,.82,.70], names=['No clip or penalty','Clip at 0.10','Clip at 0.20','Clip at 0.30'];
          const zero=350, scale=212;
          let svg=text(320,26,'Normalized mean across seven tasks',24)+line(zero,48,zero,226,'#61667a',2);
          scores.forEach((s,i)=>{
            const y=54+i*44, active=i===v-1,color=s<0?'#ba3863':'#6141c8';
            if(active) svg+=circle(22,y+15,7,color);
            svg+=text(177,y+23,names[i],20,'#202238',600,'end')
              +rect(zero+Math.min(0,s)*scale,y,Math.abs(s)*scale,31,active?color:s<0?'#ffdeeb':'#e6ddff',4)
              +text(s<0?zero+s*scale-7:zero+s*scale+8,y+23,s.toFixed(2),21,color,600,s<0?'end':'start');
          });
          return svg+line(zero+scale,222,zero+scale,235,'#61667a',2)
            +text(350,263,'0 = random policy',21,'#61667a')+text(544,263,'1 = best per task',21,'#61667a');
        },
        readout: v => ['With no clip or penalty, the mean is −0.39. One task accounts for most of the shortfall.','Clipping at 0.10 gives a mean of 0.76.','Clipping at 0.20 gives the highest mean in these rows, 0.82.','Clipping at 0.30 gives a mean of 0.70.'][v-1],
        note: "Reported normalized means from Table 1. Compare each bar with the shared zero anchor. Each setting spans 21 runs."
      }
    }
  ],
  takeaway: "PPO learns from recent attempts. When a change already makes an action much more or less likely in the direction encouraged by one example, that example stops earning extra credit for going farther.",
  check: {
    question: "The old right-nudge probability is 40%. Both proposed policies lower it to 28% or 24%. Do they tie in credit at ε = 0.20 for a sample with advantage −2? What about a sample with advantage +2?",
    answer: "The ratios are 0.70 and 0.60. For the bad nudge, both earn −1.60 because the clipped term at 0.80 is the smaller product. For a good catch, the decreases go in the harmful direction. The smaller products come from the unclipped ratios, +1.40 and +1.20, so 28% earns more credit."
  }
};
