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
      text: 'The cart sees its position and a falling parcel. It can nudge left, nudge right or wait. A **policy** gives a probability to each possible move. Under its current policy, the cart nudges right 40% of the time in the pictured situation. At a different position these numbers could change. With this policy the cart tries a batch of catches, recording what it saw, what move it chose and the reward that followed.',
      figure: {
        alt: 'A cart under a falling parcel has three possible moves. In this example the old policy nudges right 40 percent of the time.',
        h: 235,
        draw: (_, g) => {
          const {text, path, rect, circle, arrow, line} = g;
          return path('M52 150H588','#dceaff',12)+line(52,159,588,159,'#285db5',2)
            +rect(317,98,103,38,'#c8f2e6',8,'#00796e',3)
            +circle(341,146,10,'#00796e')+circle(397,146,10,'#00796e')
            +rect(393,19,44,38,'#ffe1bd',6,'#c34e0e',2)+path('M395 34h39m-21-12v15','#c34e0e',2)
            +arrow(418,66,418,89,'#c34e0e',3)
            +arrow(298,118,222,118,'#285db5',3)+arrow(438,118,513,118,'#6746ce',4)
            +text(129,202,'Left 30%',23,'#285db5')+text(320,202,'Wait 30%',23)+text(511,202,'Right 40%',23,'#6746ce');
        },
        note: 'Toy cart and old policy. All three action probabilities come from the same moment.'
      }
    },
    {
      heading: 'Compare a move with what usually happens',
      text: 'A catch says that the whole attempt went well. To judge a particular nudge, PPO compares the reward that followed with a **value estimate** for that situation. A value estimate predicts how much reward an attempt can still earn from here under the current policy. In this toy example the estimate is 3. An outcome worth 5 produces advantage +2. An outcome worth 1 produces advantage −2.',
      figure: {
        alt: 'Two trips begin with the same expected score of 3. The first actually earns 5 for advantage plus 2, and the second earns 1 for advantage minus 2.',
        h: 232,
        draw: (_,g)=>{
          const {text,line,circle,arrow,rect}=g;
          const x=n=>132+73*n;
          let svg=text(349,33,'Reward still to come',23)+line(x(3),67,x(3),190,'#6746ce',2);
          [[99,5,'#00796e','Catch','+2'],[165,1,'#b52e62','Miss','−2']].forEach(([y,n,ink,label,adv])=>{
            svg+=text(110,y+8,label,22,'#202238',600,'end')+rect(125,y-17,392,34,'#f3eff9',8)
              +circle(x(3),y,7,'#6746ce')+arrow(x(3)+(n>3?10:-10),y,x(n),y,ink,3)+circle(x(n),y,8,ink)
              +text(576,y+8,adv,25,ink);
          });
          return svg+text(x(3),225,'Expected reward: 3',21,'#6746ce')
            +text(x(1),129,'1',21,'#b52e62')+text(x(5),129,'5',21,'#00796e');
        },
        note: 'Toy outcomes. PPO can use rewards from several steps and predictions about later rewards when estimating advantage.'
      },
      after: 'A positive advantage gives the optimizer a reason to increase the move’s chance. A negative advantage gives it a reason to decrease that chance. A single catch can be lucky, so the optimizer considers many recorded moves together.'
    },
    {
      heading: 'Compare old and proposed probabilities',
      text: 'The cart has already collected its data. PPO asks how much a proposed policy would favor the same action in the same situation. Going from a 40% chance of nudging right to 44% gives a **probability ratio** of 44 ÷ 40 = 1.10. A ratio of 1 means this move’s probability is unchanged. A ratio of 1.10 means the new policy chooses the action 10% more often relative to the old one, even though the two percentages are four points apart.',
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
      text: 'If raising the chance of a few successful right nudges kept earning more training credit, an update could make those moves nearly automatic. That would make some catches harder and the old batch less representative of what the cart now does. PPO changes which proposals earn credit. The **clipping** setting below is 0.20. The training score for a good nudge grows until the new chance reaches 48%, or 1.20 times the old 40%. After that it levels off.\nA bad nudge gives the mirror case. The score improves as the nudge gets rarer, until its chance reaches 32%, or 0.80 times the old chance. Beyond there, reducing it further earns no extra credit. Changes in the harmful direction still lower the score. These are plateaus in the score for one sample. Other samples and shared model weights can still move the probability past those boundaries.',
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
      text: 'PPO freezes a snapshot of the policy that collected the batch. It uses that snapshot as the denominator while it makes several passes through the recorded moves. The policy itself changes during those passes. Its value estimator trains alongside it. After the passes, the new policy collects fresh practice and becomes the next reference.',
      figure: {
        alt: 'A loop shows the cart collecting outcomes, several updates against a fixed reference, and another collection with the updated policy.',
        h: 220,
        draw: (_,g)=>{
          const {text,rect,circle,path,flow}=g;
          const stack=(x,y,ink)=>rect(x,y,63,49,'#fff',6,ink,2)+path('M'+(x+10)+' '+(y+15)+'h43 m-43 10h38m-38 10h26',ink,2);
          return stack(66,51,'#285db5')+text(97,138,'Collect moves',23,'#285db5')
            +flow(145,77,231,77)+stack(250,44,'#6746ce')+stack(264,50,'#6746ce')+stack(278,56,'#6746ce')
            +text(295,138,'Train on batch',23,'#6746ce')+flow(355,77,445,77)
            +rect(473,63,71,40,'#c8f2e6',10,'#00796e',2)+circle(488,108,8,'#00796e')+circle(529,108,8,'#00796e')
            +text(510,138,'Use new policy',23,'#00796e')+path('M509 153v39H98v-39','#a497c5',2)
            +text(307,213,'Refresh the reference',21,'#4935a0');
        },
        note: 'Toy workflow based on Algorithm 1. Data collection, policy training, and the reference are distinct steps.'
      },
      after: 'A deployed cart only needs the learned policy to choose a move. It can act without a training batch, advantage estimates, or clipping at decision time.'
    },
    {
      heading: 'Measure what clipping changed',
      text: 'Table 1 compares settings on seven simulated movement tasks with three runs each. Clipping at 0.20 scored 0.82 on the authors’ normalized scale, while the version without clipping or a penalty scored −0.39. On each task a random policy anchored zero and the best result anchored one. The below-zero average was driven by very poor performance on the half-cheetah task. The best clipping value here comes from this benchmark.',
      figure: {
        alt: 'Over seven movement tasks the normalized scores were negative 0.39 without clipping or penalty, then 0.76, 0.82, and 0.70 with three clipping settings.',
        h: 257,
        draw: (_,g) => {
          const {text, rect, line} = g;
          const zero=355;
          let svg=text(20,29,'Average normalized reward',23,'#202238',650,'start');
          [['No clip or penalty',-.39],['Clip 0.10',.76],['Clip 0.20',.82],['Clip 0.30',.70]].forEach(([name,n],i)=>{
            const y=49+43*i, w=Math.abs(n)*211, color=n<0?'#b52e62':i===2?'#6746ce':'#285db5';
            svg+=text(181,y+22,name,21,'#202238',600,'end')+rect(n<0?zero-w:zero,y,w,27,color,4)
              +text(n<0?zero-w-7:zero+w+9,y+22,n.toFixed(2).replace('-','−'),22,color,650,n<0?'end':'start');
          });
          return svg+line(zero,43,zero,216,'#686982',1.5)+text(zero,239,'0',21);
        },
        note: 'Selected rows from Table 1. The score summarizes 21 runs for each setting.'
      }
    }
  ],
  takeaway: 'PPO uses recent experience to improve a policy while limiting the extra credit from large changes to action probabilities.',
  check: {
    question: 'A below-average nudge had probability 40%. Two proposed policies drop it to 28% and 24%. With clipping at 0.20, which earns more credit for that sample?',
    answer: 'They earn the same credit. Both proposals are already below 32%, so the score has flattened at the ratio of 0.80.'
  }
};
