export default {
  id: 'dqn',
  title: 'Playing Atari with Deep Reinforcement Learning',
  authors: 'Volodymyr Mnih et al.',
  source: 'https://arxiv.org/abs/1312.5602',
  year: 2013,
  intro: 'A delivery robot rolls toward a fork. The short branch leaves it empty-handed. How can a robot with a camera and a reward signal learn to take the long way?',
  sections: [
    {
      heading: 'Give each move a score',
      text: 'At the fork, our robot gets no points for turning right. It gets points two turns later, when it drops off the parcel. A **Q-value** estimates how much total reward an action will bring, counting later rewards at a discount. The network reads four recent camera views so it can pick up clues about motion. It produces a score for each possible action in one pass. The robot usually takes the action with the highest estimate and sometimes tries a random move to explore.',
      figure: {
        alt: 'A camera robot at a fork can turn up toward a parcel drop or coast along a branch that earns no reward.',
        h: 225,
        draw: (_, g) => {
          const {text, path, rect, circle, flow} = g;
          const turn = 'M65 123H252Q308 123 342 96L418 38H505';
          const coast = 'M252 123Q308 123 342 148L418 187H505';
          return path(turn,'#e6ddff',40)+path(coast,'#dceaff',40)
            +path(turn,'#6746ce',3)+path(coast,'#285db5',3)
            +rect(67,101,83,45,'#fff',9,'#202238',2)+circle(84,148,7,'#202238')+circle(133,148,7,'#202238')
            +circle(123,122,11,'#6746ce')+circle(123,122,4,'#fff')+flow(163,123,234,123)
            +rect(497,19,28,35,'#ffe1bd',4,'#c34e0e',2)+path('M502 34h18m-9-11v12','#c34e0e',2)
            +text(581,47,'Drop-off',23,'#6746ce')+text(581,194,'No reward',21,'#285db5')
            +text(112,196,'Camera robot',23)+text(381,124,'Choose a turn',23);
        },
        note: 'Toy delivery route. The upper branch pays only after the parcel reaches its drop-off.'
      }
    },
    {
      heading: 'Let a later reward reach the fork',
      text: 'A training step starts with a move the robot actually tried. Suppose the turn pays zero now and the best move from the next stack of four camera views has an estimated value of 8. At a discount of 0.90, the target for the turn is 7.2. The network adjusts its earlier prediction toward that target. By repeating this update on many transitions, a reward at the drop-off can eventually change what the robot does back at the fork.',
      figure: {
        alt: 'The reward now and discounted best future value add up to the target for the previous action.',
        label: 'Future reward weight (%)', min: 0, max: 100, step: 5, value: 90, h: 191,
        draw: (v, g) => {
          const {text, rect, circle, flow} = g;
          const target = (8*v/100).toFixed(1);
          return text(117,34,'Reward now',23)+text(327,34,'8 × '+(v/100).toFixed(2),24,'#6746ce')+text(530,34,'Turn target',23)
            +circle(117,111,35,'#dceaff')+text(117,120,'0',27,'#285db5')+text(219,119,'+',29)
            +rect(254,86,146,53,'#e6ddff',10)+rect(254,86,146*v/100,53,'#6746ce',10)
            +flow(416,113,461,113)+circle(530,111,53,'#c8f2e6')
            +text(530,123,target,36,'#00796e')+text(327,171,'Discounted future value',22);
        },
        readout: v => 'Target reward estimate ' + (8*v/100).toFixed(1),
        note: 'Toy numbers for Algorithm 1. Change the weight to see how much of the next estimate travels backward.'
      },
      aside: {
        title: 'What goes into the target?',
        formula: 'target = r + γ maxₐ′ Q(s′, a′)',
        body: 'The observed reward is r. For a step that continues, γ discounts the best predicted value from next state s′. On a terminal step the target is simply r, since there are no more moves.',
        ref: 'Algorithm 1'
      }
    },
    {
      heading: 'Shuffle the robot’s practice',
      text: 'The robot records both the current and next stacks of camera views, along with the move and reward from each transition. Training draws a random batch from this memory, called **experience replay**. The same rare drop-off can teach the network many times. And a batch can mix turns, straight segments and drop-offs from different trips. Sampling this way reduces the similarity between consecutive training examples. The original buffer drops old experiences as it fills and gives each stored example equal odds of being selected.',
      figure: {
        alt: 'A sample of three transitions is drawn from different trips in a replay memory.',
        label: 'Sample batch', min: 1, max: 4, step: 1, value: 2, h: 259,
        draw: (v, g) => {
          const {text, rect, path, circle, arrow} = g;
          const picks = [[0,4,6],[1,3,8],[0,5,7],[2,4,7]][v-1];
          const moves = ['forward','right','forward','left','forward','drop','forward','right','drop'];
          const icon = (x,y,move,ink) => {
            const shift = 'M'+x+' '+y;
            if(move==='drop') return path(shift+' m0-13 4 8 9 1-7 6 2 9-8-4-8 4 2-9-7-6 9-1Z',ink,1,ink);
            if(move==='forward') return arrow(x-11,y,x+11,y,ink,2.5);
            const sign = move==='right'?1:-1;
            const end = x+10*sign;
            return path(shift+' v10 m0-10q0-10 '+(10*sign)+'-10',ink,2.5)
              +arrow(end-7*sign,y-10,end+4*sign,y-10,ink,2.5);
          };
          let svg = text(320,28,'Saved in trip order',23);
          for (let i=0;i<9;i++) {
            const x=64+i*64;
            const selected=picks.includes(i);
            svg += rect(x-24,47,48,52,selected?'#6746ce':'#eee8ff',8)+icon(x,73,moves[i],selected?'#fff':'#4935a0');
          }
          picks.forEach((i,n)=>{
            const x=64+i*64;
            const target=206+n*114;
            svg+=path('M'+x+' 105 C'+x+' 139 '+target+' 126 '+target+' 152','#6746ce',2)
              +arrow(target,146,target,165,'#6746ce')
              +circle(target,193,23,'#c8f2e6')+icon(target,193,moves[i],'#00796e');
          });
          return svg+text(320,247,'One practice batch',23);
        },
        note: 'Toy replay buffer. Each setting shows one possible draw. Stars mark drop-off transitions.'
      }
    },
    {
      heading: 'Test the method on seven games',
      text: 'Table 1 reports the 2013 system’s mean evaluation scores on seven Atari games. For Enduro, DQN scored 470, Sarsa scored 129 and the reported expert human median was 368. For Seaquest, DQN scored 1,705 and the human scored 28,010. The authors highlighted the challenge of learning strategies that take many moves to pay off. The agents trained with rewards clipped to −1, 0 or +1 and evaluation used ordinary game scores.',
      figure: {
        alt: 'The paper reports DQN and Sarsa Enduro scores of 470 and 129, with the expert human median at 368.',
        h: 206,
        draw: (_, g) => {
          const {text, rect, line} = g;
          let svg = text(20,24,'Enduro evaluation score',23,'#202238',650,'start');
          const rows = [['DQN',470,'#6746ce'],['Sarsa',129,'#285db5'],['Human',368,'#00796e']];
          rows.forEach(([name,score,color],i)=>{
            const y=50+i*50;
            svg+=text(121,y+22,name,22,'#202238',600,'end')
              +rect(145,y,score*.87,27,color,5)+text(155+score*.87,y+22,String(score),22,color,650,'start');
          });
          return svg+line(145,47,145,184,'#686982',1.5);
        },
        note: 'Redrawn data from Table 1. Agent entries are averages and the expert human entry is a median.'
      }
    }
  ],
  check: {
    question: 'Why might a turn that pays zero eventually outrank another turn that pays one point right away?',
    answer: 'If the zero-reward turn leads to larger later rewards, the discounted next-state value can more than make up for the missing point.'
  }
};
