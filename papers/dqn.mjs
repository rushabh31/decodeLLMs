export default {
  id: 'dqn',
  title: 'Playing Atari with Deep Reinforcement Learning',
  authors: 'Volodymyr Mnih et al.',
  source: 'https://arxiv.org/abs/1312.5602v1',
  year: 2013,
  intro: 'A delivery robot rolls toward a fork. The short branch leaves it empty-handed. How can a robot with a camera and a reward signal learn to take the long way?',
  sections: [
    {
      heading: 'Which turn deserves credit?',
      text: 'At the fork, the robot can take the upper route to the drop-off or coast down the lower branch. Turning onto the upper route earns zero immediately. Only delivering the parcel earns points. In **reinforcement learning**, those points are a reward. They tell the robot how an attempt went, while the robot must work out which earlier actions helped.',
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
        note: 'Toy delivery route. The robot sees camera images and receives reward signals. Nobody labels which move it should take.'
      }
    },
    {
      heading: 'From four frames to one decision',
      text: 'A single frame puts the robot beside the fork. It cannot tell you whether the robot is rolling toward the fork or backing away. Four recent frames together give it a clue. The original DQN stacked four small grayscale images. A network of learned image filters turned that stack into one score per possible action in a single calculation.',
      figure: {
        alt: 'Four successive camera frames show a fork moving closer. A network reads the stack and reports one estimated value for each turn.',
        h: 224,
        draw: (_, g) => {
          const {text, path, rect, circle, flow} = g;
          let svg=text(125,30,'Four camera frames',23)+text(456,31,'Estimated reward',23);
          for(let i=0;i<4;i++){
            const x=26+i*40, y=49+i*21, fork=x+79-i*11;
            svg+=rect(x,y,115,72,'#e9e6ff',7,'#6746ce',2)
              +path('M'+(x+8)+' '+(y+38)+'H'+fork+'l25-22 M'+fork+' '+(y+38)+'l25 21','#6746ce',2.5)
              +circle(x+31,y+38,5,'#285db5');
          }
          return svg+flow(266,148,344,148)+text(145,210,'Newest frame in front',21)
            +text(366,101,'Upper route',23,'#6746ce',600,'start')+rect(516,78,76,35,'#e6ddff',6)
            +text(553,103,'3.0',23,'#4935a0')
            +text(366,157,'Lower route',23,'#285db5',600,'start')+rect(516,134,76,35,'#dceaff',6)
            +text(553,159,'4.0',23,'#285db5');
        },
        note: 'Toy frames and values. The fork moves closer across the four camera views. The chart shows the robot’s estimates before it learns from a successful delivery.'
      },
      after: 'Here the higher estimate is 4, so the robot would normally choose the lower route. It needs a way to discover that the other route can pay off. During training it sometimes ignores its highest score and samples a random action. This is **exploration**.'
    },
    {
      heading: 'Let a later reward reach the fork',
      text: 'A **Q-value** predicts the total discounted reward after one action. DQN tries to estimate what that action is worth if the robot makes the best choices it can afterward. To improve a guess, start with a stored move. The robot saw the fork, took the upper route and received zero. A new stack of camera frames arrived afterward. The before and after stacks, the action and the reward make up one **transition**.\nThe network’s highest estimate among moves from that new stack is 8. If future reward carries 90% of its usual weight per step, the target for the upper turn is 0 + 0.9 × 8 = 7.2. The 90% is a **discount**. It gives an earlier reward more influence than the same reward farther away.',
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
      heading: 'Turn the target into a correction',
      text: 'The network guessed 3 for the upper turn. Its new target is 7.2, so the gap is 4.2 points. We call this the **temporal-difference error** because the target uses an estimate from the next moment. Training pushes the upper-turn estimate toward the target. If a toy update closed one quarter of the gap, the estimate would rise from 3 to 4.05. That would make the upper route more attractive the next time the robot sees the fork.',
      figure: {
        alt: 'On a reward scale, a slider increases how much of the gap between a prediction of 3 and target of 7.2 is closed.',
        label: 'Share of gap closed (%)', min: 0, max: 100, step: 5, value: 25, h: 219,
        draw: (v,g) => {
          const {text,line,circle,arrow,rect}=g;
          const x=n=>48+67*n, to=3+4.2*v/100;
          let svg=rect(32,69,570,80,'#f4f0ff',12)+line(x(0),119,x(8),119,'#9b91ba',2)
            +text(x(3),37,'Old guess 3',23,'#285db5')+line(x(3),47,x(3),104,'#285db5',2)
            +text(x(7.2),37,'Target 7.2',23,'#6746ce')+line(x(7.2),47,x(7.2),104,'#6746ce',2)
            +circle(x(3),119,9,'#285db5')+circle(x(7.2),119,9,'#6746ce');
          if(v>0) svg+=arrow(x(3),91,x(to),91,'#00796e',3);
          return svg+circle(x(to),119,10,'#00796e','#fff',2)
            +text(320,186,'Updated upper route: '+to.toFixed(2),24,'#00796e');
        },
        readout: v => 'Toy update: 3 + ' + (4.2*v/100).toFixed(2) + ' = ' + (3+4.2*v/100).toFixed(2),
        note: 'The slider acts directly on one value. DQN reduces squared errors by changing shared network weights, so a real update can change predictions for other views and actions too.'
      },
      after: 'At the drop-off itself, the trip ends. If the observed reward there is 10, the target is exactly 10. The robot can learn from the final transition first, then use better downstream estimates to correct earlier turns.'
    },
    {
      heading: 'Shuffle the robot’s practice',
      text: 'The records build up in time order, so neighboring records often show almost the same stretch of road. The robot trains on a small random sample from this memory. This is **experience replay**. A rare drop-off can teach the network many times. Records from several trips can share one practice batch even if earlier versions of the robot made the moves.\nThe cycle is act, store, sample and update. A full replay buffer overwrites its oldest records and the paper samples uniformly. When the robot is ready to use, its network can choose a high-value move directly from camera frames.',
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
        readout: v => ['Three forward moves','Right turn, left turn and drop-off','Forward move, drop-off and right turn','Two forward moves and a right turn'][v-1],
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
  takeaway: 'A DQN learns which moves pay off by correcting today’s values with actual rewards and estimates of what can happen next.',
  check: {
    question: 'The robot takes two moves that each pay 1. One ends the trip. The other leaves the robot at a view where the best next move is estimated at 8. What are their targets at a discount of 0.9?',
    answer: 'The terminal move has target 1. The continuing move has target 1 + 0.9 × 8 = 8.2 because later moves can still earn rewards.'
  }
};
