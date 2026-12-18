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
      text: 'At the fork, the robot can take the upper route to the drop-off or coast down the lower branch. Turning onto the upper route earns zero immediately. Only delivering the parcel earns points. In **reinforcement learning**, those points are a reward. They tell the robot how an attempt went, while the robot must work out which earlier actions helped.\nTry both branches. For each, the number beside the turn is zero. The upper route eventually reaches the parcel drop-off. That creates a credit assignment problem. If the robot learns only from the number received at the instant it acts, the two turns look equally unhelpful.',
      figure: {
        label: 'Upper or lower route', min: 1, max: 2, step: 1, value: 1, h: 263,
        alt: 'A robot travels through a fork. Both turns reward zero immediately. Only the upper route leads to a delivery reward.',
        draw: (v, g) => {
          const {text,path,rect,circle,arrow}=g;
          const upper=v===1, violet='#6141c8', blue='#235cb4', green='#00796e';
          const common='M90 128H243', up='M243 128Q280 128 315 97L377 57H510';
          const down='M243 128Q280 128 315 162L377 202H510';
          const y=upper?57:202;
          return path(common,'#e6ddff',29)+path(up,upper?'#e6ddff':'#f6f5fb',29)+path(down,upper?'#f6f5fb':'#dceaff',29)
            +path(common,violet,3)+path(up,upper?violet:'#89899d',upper?5:2)
            +path(down,upper?'#89899d':blue,upper?2:5)+circle(243,128,8,violet)
            +rect(54,108,73,40,'#fff',8,violet,2)+circle(71,148,6,'#202238')+circle(109,148,6,'#202238')
            +arrow(142,128,216,128,violet)+circle(471,y,15,upper?green:blue,'white',3)
            +text(245,175,'Turn reward 0',22)+text(479,29,'Drop-off +10',24,green)
            +text(482,246,'Empty branch 0',23,blue);
        },
        readout: v => v===1?'Upper: zero for the turn, then +10 at the drop-off.':'Lower: zero for the turn and zero when the route ends.',
        note: 'Toy delivery route. Try both turns. The immediate reward gives the same signal on both branches.'
      }
    },
    {
      heading: 'From four frames to one decision',
      text: 'A single frame puts the robot beside the fork. It cannot tell you whether the robot is rolling toward the fork or backing away. Four recent frames together give it a clue. The original DQN stacked four small grayscale images. A network of learned image filters turned that stack into one score per possible action in a single calculation.\nReveal the frames in order and compare where the fork sits. A landmark growing closer across the sequence is evidence about motion. The network’s output is still a guess about reward, so understanding which way the robot is moving does not by itself tell it which branch pays.',
      figure: {
        label: 'Frames revealed', min: 1, max: 4, step: 1, value: 4, h: 274,
        alt: 'Four successive camera frames reveal the robot approaching a fork. When the full stack is visible, the value network estimates 3 for the upper route and 4 for the lower route.',
        draw: (v,g) => {
          const {text,path,rect,circle,arrow}=g;
          let svg=text(166,29,'Last four camera frames',23);
          for(let i=0;i<4;i++){
            const x=23+i*74,y=57+i*21, fork=x+98-i*12;
            svg+=rect(x,y,122,81,i<v?'#e6ddff':'#f6f5fb',7,i<v?'#6141c8':'#c6c3d0',2);
            if(i<v) svg+=path('M'+(x+9)+' '+(y+45)+'H'+fork+'l14-18 M'+fork+' '+(y+45)+'l14 18','#6141c8',2.5)
              +circle(x+35,y+45,6,'#235cb4')+text(x+14,y+25,String(i+1),20,'#235cb4');
          }
          if(v<4) return svg+text(492,118,'Reveal all four',25,'#61667a')+text(332,247,'Compare where the fork sits in each frame.',22);
          return svg+arrow(377,173,432,173,'#6141c8')+text(525,66,'Q estimates',23)
            +rect(443,86,171,43,'#e6ddff',7)+text(528,115,'Upper  3.0',24,'#6141c8')
            +rect(443,143,171,43,'#dceaff',7)+text(528,172,'Lower  4.0',24,'#235cb4')
            +text(165,247,'Newest frame in front',22);
        },
        readout: v => v===1?'Frame 1 alone shows a position without a direction of travel.':v<4?'The fork is getting nearer. The complete stack uses four frames.':'The full stack shows an approaching fork. The lower turn has the higher estimate, 4 versus 3.',
        note: 'Toy camera frames and estimates before the first successful delivery. The slider reveals a fixed input stack one frame at a time.'
      },
      after: 'Here the higher estimate is 4, so the robot would normally choose the lower route. It needs a way to discover that the other route can pay off. During training it sometimes ignores its highest score and samples a random action. This is **exploration**.'
    },
    {
      heading: 'Let a later reward reach the fork',
      text: 'A **Q-value** predicts the total discounted reward after one action. DQN tries to estimate what that action is worth if the robot makes the best choices it can afterward. To improve a guess, start with a stored move. The robot saw the fork, took the upper route and received zero. A new stack of camera frames arrived afterward. The before and after stacks, the action and the reward make up one **transition**.\nThe network’s highest estimate among moves from that new stack is 8. If future reward carries 90% of its usual weight per step, the target for the upper turn is 0 + 0.9 × 8 = 7.2. The 90% is a **discount**. It gives an earlier reward more influence than the same reward farther away.\nThe target belongs to the upper turn at the original fork. The estimate of 8 belongs to the best move from the next view. Keeping those two views distinct shows how information travels back one transition without treating a predicted reward as a reward the robot already received.',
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
      text: 'The network guessed 3 for the upper turn. Its new target is 7.2, so the gap is 4.2 points. We call this the **temporal-difference error** because the target uses an estimate from the next moment. Training pushes the upper-turn estimate toward the target. If a toy update closed one quarter of the gap, the estimate would rise from 3 to 4.05. That would make the upper route more attractive the next time the robot sees the fork.\nAt no correction the lower estimate of 4 would still lead, since the upper estimate stays 3. Closing a quarter of the gap moves the upper estimate slightly above 4. In the figure, that change is just enough to switch the greedy choice.',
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
      text: 'The records build up in time order, so neighboring records often show almost the same stretch of road. The robot trains on a small random sample from this memory. This is **experience replay**. A rare drop-off can teach the network many times. Records from several trips can share one practice batch even if earlier versions of the robot made the moves.\nThe cycle is act, store, sample and update. A full replay buffer overwrites its oldest records and the paper samples uniformly. When the robot is ready to use, its network can choose a high-value move directly from camera frames.\nThe star marks a saved drop-off. If it is sampled today and survives in memory, it can be sampled again later. The robot can therefore correct a guess using an earlier success without having to repeat that success before every lesson.',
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
      text: 'Table 1 reports the 2013 system’s mean evaluation scores on seven Atari games. For Enduro, DQN scored 470, Sarsa scored 129 and the reported expert human median was 368. For Seaquest, DQN scored 1,705 and the human scored 28,010. The authors highlighted the challenge of learning strategies that take many moves to pay off. The agents trained with rewards clipped to −1, 0 or +1 and evaluation used ordinary game scores.\nChanging games changes the scale as well as the challenge. Compare methods within one game before looking across games. A gain of a hundred ordinary score points can correspond to a different difference in gameplay on a different title.',
      figure: {
        label: "Atari game", min: 1, max: 2, step: 1, value: 1, h: 253,
        alt: "On Enduro DQN outscores the reported human median. On Seaquest the paper reports a far higher human median.",
        draw: (v,g) => {
          const {text,rect,line}=g;
          const category=["Enduro", "Seaquest"][v-1], values=[[470, 129, 368], [1705, 665, 28010]][v-1];
          const names=["DQN", "Sarsa", "Human median"], colors=['#6141c8','#235cb4','#00796e'];
          const scale=330/Math.max(...values);
          let svg=text(320,26,category,24)+line(190,46,190,206,'#686982',2);
          values.forEach((n,i)=>{
            const y=55+i*50;
            svg+=text(175,y+24,names[i],21,'#202238',600,'end')
              +rect(190,y,n*scale,31,colors[i],5)
              +text(200+n*scale,y+24,n.toLocaleString('en-US')+"",21,colors[i],650,'start');
          });
          return svg+text(190,226,'0',21,'#61667a');
        },
        readout: v => ["Enduro: DQN 470, Sarsa 129, human median 368.", "Seaquest: DQN 1,705, Sarsa 665, human median 28,010."][v-1],
        note: "Redrawn comparisons from Table 1 using each game’s own score scale. Agent entries are averages and the expert human entry is a median."
      }
    }
  ],
  takeaway: 'A DQN learns which moves pay off by correcting today’s values with actual rewards and estimates of what can happen next.',
  check: {
    question: 'The robot takes two moves that each pay 1. One ends the trip. The other leaves the robot at a view where the best next move is estimated at 8. What are their targets at a discount of 0.9?',
    answer: 'The terminal move has target 1. The continuing move has target 1 + 0.9 × 8 = 8.2 because later moves can still earn rewards.\nAt the end of the trip there is no next action to choose, so the initial point supplies the whole target. In the second transition, the first point is still observed now, and 7.2 more points of the target come from the discounted model prediction.'
  }
};
