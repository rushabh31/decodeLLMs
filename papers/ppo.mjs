export default {
  id: 'ppo',
  title: 'Proximal Policy Optimization Algorithms',
  authors: 'John Schulman et al.',
  source: 'https://arxiv.org/abs/1707.06347v2',
  year: 2017,
  intro: 'A cart catches a parcel after a helpful nudge. How much more often should it make that move after seeing it succeed?',
  sections: [
    {
      heading: 'Collect experience with one policy',
      text: 'The cart sees its position and a falling parcel. It can nudge left, nudge right or wait. A **policy** gives a probability to each possible move. Under its current policy, the cart nudges right 40% of the time in the pictured situation. At a different position these numbers could change. With this policy the cart tries a batch of catches, recording what it saw, what move it chose and the reward that followed.\nTry a draw of 79 and see which region of the distribution contains that draw. Right can be the chosen nudge at this moment without becoming an unconditional rule. The cart records the observation as well as the move so later training can interpret it in the right situation.',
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
        readout: v => 'Draw '+v+' records '+(v<=30?'left (30%)':v<=60?'wait (30%)':'right (40%)')+' under the old policy.',
        note: 'Toy practice. Keep the position fixed and try different random draws. Each attempt records the observed situation, move and resulting reward.'
      }
    },
    {
      heading: 'Compare a move with what usually happens',
      text: 'A catch says that the whole attempt went well. To judge a particular nudge, PPO compares the reward that followed with a **value estimate** for that situation. A value estimate predicts how much reward an attempt can still earn from here under the current policy. In this toy example the estimate is 3. An outcome worth 5 produces advantage +2. An outcome worth 1 produces advantage −2.\nThe baseline matters because an outcome worth three could be excellent from far away and disappointing when the parcel is already over the cart. Hold the forecast fixed in the figure and watch the sign change as actual return crosses it.',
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
        note: 'Toy comparison using a completed return and one fixed value estimate. PPO can also estimate advantage from several rewards and a value forecast.'
      },
      after: 'A positive advantage gives the optimizer a reason to increase the move’s chance. A negative advantage gives it a reason to decrease that chance. A single catch can be lucky, so the optimizer considers many recorded moves together.'
    },
    {
      heading: 'Compare old and proposed probabilities',
      text: 'The cart has already collected its data. PPO asks how much a proposed policy would favor the same action in the same situation. Going from a 40% chance of nudging right to 44% gives a **probability ratio** of 44 ÷ 40 = 1.10. A ratio of 1 means this move’s probability is unchanged. A ratio of 1.10 means the new policy chooses the action 10% more often relative to the old one, even though the two percentages are four points apart.\nIf the proposal falls to 36 percent instead, its ratio is 0.90. That is a four-point decrease and a ten-percent relative decrease. Ratios let the update notice that four points mean a larger proportional change to an already rare move.',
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
        note: 'Toy action probabilities. Compare changes in percentage points with changes in the probability ratio.'
      }
    },
    {
      heading: 'Stop rewarding oversized changes',
      text: 'If raising the chance of a few successful right nudges kept earning more training credit, an update could make those moves nearly automatic. That would make some catches harder and the old batch less representative of what the cart now does. PPO changes which proposals earn credit. The **clipping** setting below is 0.20. The training score for a good nudge grows until the new chance reaches 48%, or 1.20 times the old 40%. After that it levels off.\nA bad nudge gives the mirror case. The score improves as the nudge gets rarer, until its chance reaches 32%, or 0.80 times the old chance. Beyond there, reducing it further earns no extra credit. Changes in the harmful direction still lower the score. These are plateaus in the score for one sample. Other samples and shared model weights can still move the probability past those boundaries.\nThe figure displays scores normalized to advantages of +1 and −1 so the two curves fit the same scale. An advantage of +2 doubles its illustrated score and a negative advantage of −2 doubles the magnitude along the other curve. The cutoffs stay in the same places.',
      figure: {
        alt: 'The contribution of a good move flattens above ratio 1.2. The contribution of a bad move flattens below 0.8.',
        label: 'Proposed right nudge (%)', min: 20, max: 64, step: 2, value: 52, h: 276,
        draw: (v,g) => {
          const {text, rect, line, path, circle} = g;
          const panels = [
            {x:37, name:'Good outcome', color:'#00796e', fill:'#c8f2e6', edge:1.2, score:r=>Math.min(r,1.2)},
            {x:343, name:'Bad outcome', color:'#b52e62', fill:'#ffdeeb', edge:.8, score:r=>-Math.max(r,.8)}
          ];
          return panels.map((p,i)=>{
            const x=r=>p.x+(r-.5)/1.1*260;
            const y=s=>i===0 ? 169-(s-.5)*100 : 85+(-s-.5)*100;
            return text(p.x+130,35,p.name,23,p.color)+rect(x(.8),58,x(1.2)-x(.8),143,p.fill,0)
              +line(p.x,201,p.x+260,201,'#686982',2)+line(x(1),59,x(1),201,'#686982',1)
              +path('M'+x(.5)+' '+y(p.score(.5))+' L'+x(p.edge)+' '+y(p.score(p.edge))+' L'+x(1.6)+' '+y(p.score(1.6)),p.color,4)
              +circle(x(v/40),y(p.score(v/40)),8,p.color,'#fff',2)
              +text(x(.5),231,'0.5',21)+text(x(1),231,'1.0',21)+text(x(1.6),231,'1.6',21);
          }).join('')+text(320,267,'New probability ÷ old probability',23);
        },
        readout: v => 'At ratio ' + (v/40).toFixed(2) + ', good move credit is ' + Math.min(v/40,1.2).toFixed(2) + ' and bad move credit is −' + Math.max(v/40,.8).toFixed(2) + '.',
        note: 'Original illustration of Figure 1 with toy advantages +1 and −1. The two panels use separate vertical scales.'
      },
      after: 'For the catch worth +2 in advantage, a proposed chance of 56% gives a ratio of 1.40. The unclipped score would be 1.40 × 2 = 2.80. PPO uses the smaller score of 1.20 × 2 = 2.40. For the miss worth −2, a proposed chance of 28% gives a ratio of 0.70. The unclipped score is −1.40. PPO uses the smaller clipped score of −1.60.',
      aside: {
        title: 'Which score does PPO choose?',
        formula: 'min(r × A, clip(r, 1 − ε, 1 + ε) × A)',
        body: 'For one sampled move, r is the new-to-old probability ratio and A is its estimated advantage. PPO averages the smaller score over sampled moves and tries to raise the average. The parameter ε sets the width of the clipping interval.',
        ref: 'Equation 7'
      }
    },
    {
      heading: 'Update for a while, then go catch again',
      text: 'PPO freezes a snapshot of the policy that collected the batch. It uses that snapshot as the denominator while it makes several passes through the recorded moves. The policy itself changes during those passes. Its value estimator trains alongside it. After the passes, the new policy collects fresh practice and becomes the next reference.\nA later pass may have already changed the live policy’s right-nudge chance. Divide each new proposal by the probability saved when the sample was generated. Using that fixed denominator keeps the same reference through all passes on the batch.',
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
        note: 'Toy version of Algorithm 1 with three optimizer passes. The denominator comes from the policy that generated each recorded move.'
      },
      after: 'A deployed cart only needs the learned policy to choose a move. It can act without a training batch, advantage estimates, or clipping at decision time.'
    },
    {
      heading: 'Measure what clipping changed',
      text: 'Table 1 compares settings on seven simulated movement tasks with three runs each. Clipping at 0.20 scored 0.82 on the authors’ normalized scale, while the version without clipping or a penalty scored −0.39. On each task a random policy anchored zero and the best result anchored one. The below-zero average was driven by very poor performance on the half-cheetah task. The best clipping value here comes from this benchmark.\nThe normalized bars summarize differences across tasks with different score scales. A negative bar means the chosen condition fell below the random-policy anchor on average after normalization, even though individual tasks in the group can vary widely.',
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
        note: 'Selected rows from Table 1. Each setting uses 21 runs across seven tasks. Here the control highlights real comparisons on the same scale.'
      }
    }
  ],
  takeaway: 'PPO uses recent experience to improve a policy while limiting the extra credit from large changes to action probabilities.',
  check: {
    question: 'A below-average nudge had probability 40%. Two proposed policies drop it to 28% and 24%. With clipping at 0.20, which earns more credit for that sample?',
    answer: 'They earn the same credit. Both proposals are already below 32%, so the score has flattened at the ratio of 0.80.\nThe proposed ratios are 28 ÷ 40 = 0.70 and 24 ÷ 40 = 0.60. For a negative advantage, both fall below the useful reduction boundary. At advantage −2 they both get a score of 0.80 × −2 = −1.60, even though the proposed action frequencies differ.'
  }
};
