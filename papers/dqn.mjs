export default {
  id: 'dqn',
  title: 'Playing Atari with Deep Reinforcement Learning',
  authors: 'Volodymyr Mnih et al.',
  source: 'https://arxiv.org/abs/1312.5602v1',
  year: 2013,
  intro: "Both turns at the fork earn zero. One route leads to points later. DQN learns from the whole trip so it can change what it expects at a decision made earlier.",
  sections: [
    {
      heading: "What did the turn earn immediately?",
      text: "Take the upper turn and record its immediate reward, zero. The lower turn also pays zero now. Farther along the upper route, the robot can deliver the parcel and earn a reward. Learning actions from such feedback is called **reinforcement learning**. Add up future rewards, with later ones often counting less, to grade where each turn tends to lead. Switch routes to see why the first reward alone cannot break the tie.",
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
        note: "Invented delivery game. Both first turns pay zero. The drop-off reward happens later."
      }
    },
    {
      heading: "Does one frame tell you which way the robot moves?",
      text: "A single camera frame shows the robot next to a fork. Four recent frames can show the fork getting closer, which tells the robot more about motion. The 2013 system stacks four game screens after converting them to gray and reducing their size. A **convolutional network** is a program that picks up visual clues with the same small checks at many places. It gives one estimate for each button from the stack of screens.\nIn this toy, the upper turn starts with an estimate of 3 and the lower with 4. Choosing the higher one every time would miss the upper route until the estimates improve.",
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
        note: "Invented frame stack and early estimates. The slider reveals frames from the same input."
      },
      after: "An exploration choice can try a random move. Later, its outcome can teach the network about an action that its original estimates made unlikely."
    },
    {
      heading: "How does value at the next frame reach this turn?",
      text: "Save a record of the upper turn: the frame stack before the action, the action, reward zero, and the next stack. In the new stack the best predicted move is worth 8. Discount that estimate by 0.90 to get 7.2, then add the zero immediate reward. The target for the upper turn is 0 + 0.9 × 8 = 7.2.\nThe **Q-value** estimates return from taking the action and following good future moves. The current Q estimate and its target both concern the original turn, even though the future term comes from a different view.",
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
        note: "A saved move includes its reward and where it went. Turn the slider to make the reward expected from that new spot count for more or less."
      },
      aside: {
        title: 'What goes into the target?',
        formula: 'target = r + γ maxₐ′ Q(s′, a′)',
        body: "For a continuing transition, the target takes the observed reward r plus γ times the maximum next-state action value. At a terminal transition no next action is available, so the target consists of r alone.",
        ref: 'Algorithm 1'
      }
    },
    {
      heading: "How much correction flips the choice?",
      text: "The upper-turn estimate was 3. Difference from the target is 7.2 − 3 = 4.2, a **temporal-difference error**. Move 25% of that gap in the toy and upper becomes 4.05. The unchanged lower value is 4, so upper now wins.\nThe actual optimizer updates shared weights to reduce squared target errors. Changing one weight can affect estimates at many other views and actions. The pictured percentage changes one stored estimate directly so you can isolate the arithmetic.",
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
        note: "This example adjusts one guess on its own. In the actual program, changing the numbers to improve a guess can change other guesses too."
      },
      after: "At the final drop-off with reward 10 the target is exactly 10. Better estimates near that outcome can then improve targets for earlier turns."
    },
    {
      heading: "Why practice from saved transitions?",
      text: "Store a record before and after each move as the robot explores. The two observations, move and reward together are called a **transition**. Neighboring records tend to show nearby positions in the same trip. **Experience replay** draws a random batch, so the upper fork, a lower branch and a past drop-off can all give lessons in one update. A rare successful delivery can be drawn again as long as its record remains in the buffer. Older transitions leave when memory fills.\nFollow a starred transition to a sampled batch. It supplies a past lesson to the current network even if a different policy collected it.",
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
        note: "Toy uniform replay samples. Stars mark saved drop-offs eligible to be drawn again."
      }
    },
    {
      heading: "What did the seven-game evaluation show?",
      text: "On Enduro, Table 1 reports mean DQN score 470 and Sarsa 129, with an expert human median of 368. On Seaquest, DQN scores 1,705 and the human scores 28,010. Both comparisons use the 2013 system and game scores at evaluation. Training clips rewards to −1, 0 or +1 to put the learning signal on a common scale.\nRaw points differ in meaning between games. Compare methods within a game, and remember the human figure summarizes a median while the agent score is an average.",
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
        note: "Reported Table 1 scores by game. Each game uses its own score scale."
      }
    }
  ],
  takeaway: "DQN practices on saved moves. It judges a move using its first reward and an estimate of what can still be earned afterward.",
  check: {
    question: "Two moves pay one point. One ends the game and one leads to a new state with best predicted action value 8. At discount 0.9, which target could exceed the actual observed one-point reward?",
    answer: "The terminal target equals 1, since no actions follow. The continuing target is 1 + 0.9 × 8 = 8.2. The extra 7.2 is an estimate based on the next state, so it can change as the action-value network learns."
  }
};
