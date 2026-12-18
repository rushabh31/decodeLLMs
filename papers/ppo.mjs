export default {
  id: 'ppo',
  title: 'Proximal Policy Optimization Algorithms',
  authors: 'John Schulman et al.',
  source: 'https://arxiv.org/abs/1707.06347',
  year: 2017,
  intro: 'A cart catches a parcel after a helpful nudge. How much more often should it make that move after seeing it succeed?',
  sections: [
    {
      heading: 'Collect experience with one policy',
      text: 'Our cart sees a falling parcel and chooses whether to nudge left, nudge right or wait. A **policy** gives the chances of those moves at the current position. The cart samples actions, records the consequences and estimates an **advantage** for each move it tried. An advantage measures how much better or worse the outcome was than the cart expected from that situation. A nudge that led to a catch might get a positive advantage.',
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
      heading: 'Compare old and proposed probabilities',
      text: 'Suppose the old policy nudged right 40% of the time in this situation. A proposed policy might choose that action 44% of the time. Divide the proposed probability by the old one to get a **ratio** of 1.10, a 10% relative increase. PPO keeps the old probabilities as a reference while it makes several training passes over the batch. It then uses the updated policy to collect another batch.',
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
      text: 'With a clipping setting of 0.20, a good nudge stops earning extra credit once its proposed chance reaches 48%, or 1.20 times the old 40%. For a bad nudge, the corresponding floor for earning more credit is 32%. Changes in the wrong direction still lower the score. **Clipping changes the training objective.** The final odds can still cross those boundaries because each update combines many examples and the network shares weights across decisions.',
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
      aside: {
        title: 'Which score does PPO choose?',
        formula: 'min(r × A, clip(r, 1 − ε, 1 + ε) × A)',
        body: 'For one sampled move, r is the new-to-old probability ratio and A is its estimated advantage. PPO averages the smaller score over sampled moves and tries to raise the average. The parameter ε sets the width of the clipping interval.',
        ref: 'Equation 7'
      }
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
  check: {
    question: 'An above-average nudge goes from 40% to 56%. Under the toy setting, would going from 56% to 60% earn more credit for that sample?',
    answer: 'Both proposals are already above 48%. With positive advantage, the contribution of this sample is flat once its probability ratio reaches 1.20.'
  }
};
