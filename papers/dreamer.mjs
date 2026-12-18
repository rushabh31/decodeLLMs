export default {
  id: 'dreamer',
  title: 'Dream to Control: Learning Behaviors by Latent Imagination',
  authors: 'Danijar Hafner et al.',
  source: 'https://arxiv.org/abs/1912.01603v3',
  year: 2019,
  intro: 'A robot rolls a cup toward a tray. Can it practice the move in a model of the room and save its real attempts for what it has learned?',
  sections: [
    {
      heading: 'Learn a compact picture of the room',
      text: 'The robot wants the cup to reach the tray without tipping. Its camera sees the cup, the table and the furniture behind it. Dreamer learns a shortcut called a **world model**. It learns to turn recent observations and actions into a **latent state**, a compact collection of numbers that carries clues about what could happen next. Cup position and speed are helpful ways to picture those numbers. In the paper the model learns its own features.\nDreamer alternates three jobs. It learns the world model from recorded experience, trains its behavior by using the model to imagine what happens, and takes real actions to collect more experience.',
      figure: {
        alt: 'A camera scene with a cup moving toward a tray is encoded as a compact state that can be projected forward.',
        h: 207,
        draw: (_, g) => {
          const {rect,circle,path,line,text,flow} = g;
          return rect(20,32,220,120,'#dceaff',14)+path('M27 119h204','#285db5',3)
            +rect(30,53,59,55,'#fff',3)+line(60,53,60,108,'#b9d3f8',3)+line(30,80,89,80,'#b9d3f8',3)
            +path('M107 84h42l-6 34h-30Z','#c34e0e',2,'#ffe1bd')+path('M149 89h7q12 6 0 15h-9','#c34e0e',3)
            +path('M174 107v11h51v-11','#00796e',5)+flow(250,95,317,95)
            +circle(374,95,48,'#e6ddff')+circle(356,84,7,'#6746ce')+circle(379,104,8,'#285db5')+circle(390,79,6,'#00796e')
            +flow(431,95,490,95)+circle(548,95,48,'#c8f2e6')
            +circle(532,103,7,'#6746ce')+circle(548,82,8,'#285db5')+circle(568,103,6,'#00796e')
            +text(130,190,'Camera view',23)+text(374,190,'State now',23,'#6746ce')+text(548,190,'Predicted state',23,'#00796e');
        },
        note: 'Toy illustration of Figure 3a. The dots stand for learned features rather than a new camera image.'
      }
    },
    {
      heading: 'Check the forecast against the camera',
      text: 'Suppose the robot pushes and predicts the cup will slide 10 centimeters. The next camera frame puts it only 6 centimeters away. Dreamer has two routes to a new state. The **transition model** predicts from the previous state and the push. The **representation model** also sees the latest image, so it can revise that prediction. The paper calls these the prior and the posterior.',
      figure: {
        alt: 'A push predicts a cup at 10 centimeters. The camera sees it at 6 centimeters and the observation-informed state shifts toward the actual cup.',
        h: 218,
        draw: (_,g)=>{
          const {text,line,path,circle,flow}=g;
          const cup=(x,y,ink,fill)=>path('M'+(x-20)+' '+y+'h40l-6 31h-28Z',ink,2,fill)
            +path('M'+(x+20)+' '+(y+5)+'h6q12 5 0 14h-9',ink,2);
          return text(112,35,'Before push',23)+text(321,35,'Camera sees 6 cm',23,'#00796e')
            +text(530,35,'Predicted 10 cm',23,'#6746ce')
            +line(54,134,586,134,'#c2b7e2',3)+cup(112,102,'#c34e0e','#ffe1bd')
            +cup(321,102,'#00796e','#c8f2e6')+cup(530,102,'#6746ce','#e6ddff')
            +flow(490,166,358,166,'#00796e')+text(424,207,'Revise with observation',23,'#00796e');
        },
        note: 'Illustrative positions. In the paper both paths describe distributions over learned state features.'
      },
      after: 'To learn the state, Dreamer can train a decoder to reconstruct the frame and a reward predictor to match the reward it saw. The two state predictions also learn to agree. This makes the transition model useful on its own when there is no new camera frame.',
      aside: {
        title: 'Which model sees the image?',
        formula: 'prior: q(sₜ | sₜ₋₁, aₜ₋₁)    posterior: p(sₜ | sₜ₋₁, aₜ₋₁, oₜ)',
        body: 'The previous state is sₜ₋₁ and the push is aₜ₋₁. Only the posterior uses the new camera observation oₜ. It helps train the prior and provides a starting state for imagination.',
        ref: 'Figure 3 and Equations 9–10'
      }
    },
    {
      heading: 'Practice by rolling the model forward',
      text: 'Start from a state inferred from a real camera sequence. The **actor**, the part that chooses moves, proposes a push. The transition model predicts a new state and the reward model predicts whether it paid off. The actor proposes another push using that imagined state. Each new state takes the place of a camera reading for the next step.\nThe illustration below draws the toy cup positions so you can see them. The learned model can do these rehearsals using its compact states alone, so there is no need to draw every imagined camera frame.',
      figure: {
        alt: 'A toy world model places a cup progressively closer to a tray over five imagined steps.',
        label: 'Imagined step', min: 0, max: 5, step: 1, value: 2, h: 231,
        draw: (v,g) => {
          const {rect,circle,path,line,text,arrow} = g;
          const x=84+89*v;
          let svg=rect(28,47,584,101,'#f5f2ff',13)
            +path('M44 132H593','#d6cdfa',11)+path('M44 132H593','#6746ce',2)
            +path('M487 111v20h91v-20','#00796e',4,'#c8f2e6')
            +text(520,31,'Tray',23,'#00796e')+line(520,37,520,107,'#00796e',1.5);
          for (let i=0;i<=5;i++){
            const pos=84+89*i;
            svg+=line(pos,149,pos,172,'#b4a5e1',1.5)
              +circle(pos,174,i===v?10:5,i<=v?'#6746ce':'#cfc4f1')
              +text(pos,213,String(i),21,i===v?'#4935a0':'#686982');
          }
          if(v<5) svg+=arrow(x+38,95,x+73,95,'#6746ce',3);
          return svg+path('M'+(x-25)+' 89h50l-7 41h-36Z','#c34e0e',2,'#ffe1bd')
            +path('M'+(x+25)+' 95h7q15 7 0 17h-11','#c34e0e',3)
            +text(128,31,'Imagined positions',23,'#6746ce');
        },
        readout: v => v === 0 ? 'Start from a state inferred from experience.' : 'Predicted step ' + v + '. Toy reward ' + (v === 5 ? '1 at the tray.' : '0 so far.'),
        note: 'Toy trajectory. Each dot marks one imagined state, starting with state 0 inferred from the real camera.'
      }
    },
    {
      heading: 'Estimate what happens after practice ends',
      text: 'Imagine rehearsal stops at step 3. The cup is near the tray and has earned zero. If the modeled policy will earn 1 at step 5, the estimated future value at step 3 is 0.90 × 0.90 × 1 = 0.81 when each step discounts later rewards by 0.90.\nDreamer’s **critic** learns to estimate what the current actor can earn from such a state. It trains to match targets that combine rewards on imagined paths with the critic’s own predictions from later states.\nThe actor trains to increase those estimated returns. For a continuous action such as how hard to push, Dreamer traces how a change to the push changes the next state, then the later states and the estimated rewards. The same early push can look useful even if its immediate reward is zero.',
      figure: {
        alt: 'A movable forecast boundary shows imagined rewards on the left and the critic’s estimate of later rewards on the right.',
        label: 'Last imagined step', min: 1, max: 5, step: 1, value: 3, h: 227,
        draw: (v,g) => {
          const {rect,circle,line,text,path} = g;
          const boundary=65+100*v;
          let svg=text(144,31,'Imagined steps',23,'#6746ce')+text(476,31,'Later rewards',23,'#00796e')
            +rect(38,65,565,99,'#f1faf7',11)+rect(38,65,boundary-38,99,'#e6ddff',11)
            +line(boundary,62,boundary,167,'#4935a0',3)+path('M73 113H557','#a1b8bb',3)
            +path('M557 98l4 10 11 1-9 7 3 11-9-6-9 6 3-11-9-7 11-1Z','#c34e0e',1.5,'#ffe1bd');
          for(let i=1;i<5;i++) svg+=circle(57+100*i,113,8,i<=v?'#6746ce':'#a8d9cd');
          return svg+text(156,204,v===5?'Reward seen: 1':'Reward seen: 0',22,'#6746ce')
            +text(471,204,v===5?'Later estimate: 0':'Later estimate: '+Math.pow(.9,5-v).toFixed(2),22,'#00796e');
        },
        readout: v => v === 5 ? 'The drop-off reward falls inside the imagined path.' : 'The critic estimates reward beyond imagined step ' + v + '.',
        note: 'Toy single-endpoint estimate with a 0.90 discount. The paper blends forecasts with different endpoints.'
      },
      aside: {
        title: 'How several forecasts become one',
        formula: 'Vₖ = r₀ + γr₁ + … + γᵏ v(sₖ)',
        body: 'For a k-step forecast, add the predicted rewards through step k−1 and a discounted value estimate v at the last state. Dreamer combines forecasts of several lengths with geometric weights controlled by λ.',
        ref: 'Equations 5–6'
      }
    },
    {
      heading: 'Take one real action and look again',
      text: 'The actor now tries a real push. If it expected the cup to slide easily but the cup stuck, the new camera frame brings the estimated state back in line with what happened. The robot can choose a different next action using that fresh information. Real camera frames, actions and rewards go back into memory to improve the world model.',
      figure: {
        alt: 'The actor nudges a cup in the room, looks at where it actually stopped, and saves the action and new observation for training.',
        h: 216,
        draw: (_,g)=>{
          const {text,path,circle,rect,flow}=g;
          return rect(24,51,170,87,'#e6ddff',12)+path('M57 113h85m-11-10 11 10-11 10','#6746ce',3)
            +text(110,81,'Push',24,'#6746ce')+flow(208,94,245,94)
            +rect(258,51,148,87,'#c8f2e6',12)+circle(332,93,24,'#fff','#00796e',3)+circle(332,93,10,'#00796e')
            +text(328,175,'Observe again',23,'#00796e')+flow(417,94,454,94)
            +rect(469,58,140,65,'#dceaff',10)+path('M493 76h92m-92 13h81m-81 13h62','#285db5',3)
            +text(539,175,'Save the result',23,'#285db5');
        },
        note: 'Toy behavior loop from Figure 3c. When acting, the actor chooses from the current state without searching over imagined futures at every move.'
      },
      after: 'A learned model can be wrong away from the situations it has seen. An actor trained inside that model can learn to take advantage of those mistakes. Continuing to test and learn from real interactions gives the system another chance to correct them.'
    },
    {
      heading: 'Compare scores and real practice',
      text: 'Figure 6 compares 20 visual control tasks in simulation. Dreamer averaged an episode return of 823 after five million environment steps, compared with 332 for PlaNet at the same step count. The model-free D4PG agent scored 786 after 100 million steps. The authors averaged results over five seeds, or repeated runs with different random starts. These are simulated movement tasks. Useful rehearsal depends on the world model making good predictions in states the new policy reaches.',
      figure: {
        alt: 'Dreamer scored 823 at five million steps, PlaNet scored 332 at five million, and D4PG scored 786 at 100 million.',
        h: 219,
        draw: (_,g) => {
          const {text,rect} = g;
          let svg=text(20,28,'Average episode return',23,'#202238',650,'start')+text(608,28,'Task steps',22,'#202238',600,'end');
          [['Dreamer',823,'5M','#6746ce'],['PlaNet',332,'5M','#285db5'],['D4PG',786,'100M','#00796e']].forEach(([name,score,steps,color],i)=>{
            const y=55+i*53;
            svg+=text(123,y+24,name,23,'#202238',600,'end')+rect(142,y,score*.407,29,color,5)
              +text(152+score*.407,y+23,String(score),22,color,650,'start')+text(607,y+23,steps,22,'#202238',600,'end');
          });
          return svg;
        },
        note: 'Selected aggregate results from Figure 6. The step counts refer to simulator interactions.'
      }
    }
  ],
  takeaway: 'Dreamer uses real experience to learn a world model, then uses the model’s imagined outcomes to train its choices.',
  check: {
    question: 'At the same starting state, the robot imagines a gentle push that brings the cup close to the tray and a hard push that sends it past the tray. Neither earns reward within the rehearsal. How could the actor learn to prefer the gentle push?',
    answer: 'The critic can predict more reward after the gentle push because the next actions from that position are more likely to reach the tray. The actor learns from that difference even if the imagined rewards so far are both zero.'
  }
};
