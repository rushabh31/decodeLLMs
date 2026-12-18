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
      text: 'The robot wants the cup to reach the tray without tipping. Its camera sees the cup, the table and the furniture behind it. Dreamer learns a shortcut called a **world model**. It learns to turn recent observations and actions into a **latent state**, a compact collection of numbers that carries clues about what could happen next. Cup position and speed are helpful ways to picture those numbers. In the paper the model learns its own features.\nDreamer alternates three jobs. It learns the world model from recorded experience, trains its behavior by using the model to imagine what happens, and takes real actions to collect more experience.\nWatch the three stages in the figure. The camera shows a large number of pixels, but the short code can carry information about what matters to the next move, such as which way the cup is sliding.',
      figure: {
        label: 'World model stage', min: 1, max: 3, step: 1, value: 2, h: 244,
        alt: 'A cup scene enters a compact representation, which can be used to predict a future state after a push.',
        draw: (v,g) => {
          const {text,rect,circle,arrow,line,path}=g;
          const blue='#235cb4',violet='#6141c8',green='#00796e', active=['#dceaff','#e6ddff','#c8f2e6'];
          let svg='';
          for(let i=0;i<3;i++){
            const x=24+205*i;
            svg+=rect(x,38,182,135,v===i+1?active[i]:'#f6f5fb',12,v===i+1?[blue,violet,green][i]:'#d4d0df',v===i+1?3:1)
              +text(x+91,71,['Camera frame','Current code','Possible next code'][i],21);
            if(i<2) svg+=arrow(x+183,113,x+203,113,'#a19aaa',2.5);
          }
          svg+=line(40,143,188,143,blue,2)+rect(76,109,33,33,'#fff',5,blue,2)
            +path('M109 115q18 4 0 18',blue,2)+path('M145 127v13h29v-13',green,2);
          [44,26,53].forEach((h,i)=>{const x=261+i*46;svg+=rect(x,145-h,24,h,v>=2?violet:'#d5d1df',4);});
          [32,43,53].forEach((h,i)=>{const x=466+i*46;svg+=rect(x,145-h,24,h,v===3?green:'#d5d1df',4);});
          return svg+text(320,224,['Observe the cup and tray.','Summarize the observation and recent history.','Forecast the effect of one push.'][v-1],23);
        },
        readout: v => ['The camera supplies pixels, including details the robot might never need.','The learned state can preserve clues about the cup and its motion.','The transition model predicts a new state given the current state and a push.'][v-1],
        note: 'Toy world-model stages based on Figure 3a. The bars stand for learned numbers. They do not assign a named feature to each coordinate.'
      }
    },
    {
      heading: 'Check the forecast against the camera',
      text: 'Suppose the robot pushes and predicts the cup will slide 10 centimeters. The next camera frame puts it only 6 centimeters away. Dreamer has two routes to a new state. The **transition model** predicts from the previous state and the push. The **representation model** also sees the latest image, so it can revise that prediction. The paper calls these the prior and the posterior.\nBefore the image arrives, the robot has only its last state and the push it chose. After the image arrives, it can use the discrepancy to revise its state. That revision is helpful when friction or another unseen factor changes the actual motion.',
      figure: {
        label: 'Information available after the push', min: 1, max: 2, step: 1, value: 2, h: 265,
        alt: 'A model predicts a ten-centimeter slide. The next camera frame reveals that the cup moved six centimeters.',
        draw: (v,g) => {
          const {text,rect,circle,line,arrow}=g;
          const x=n=>66+42*n,blue='#235cb4',violet='#6141c8',green='#00796e';
          let svg=text(320,31,'One push on the same table',24)+rect(42,95,556,68,'#f6f5fb',9)
            +line(x(0),128,x(12),128,'#8e8b9e',2)+circle(x(10),128,11,violet,'#fff',2)
            +text(x(10),77,'Forecast',23,violet);
          for(const n of [0,2,4,6,8,10,12]) svg+=line(x(n),151,x(n),164,'#8e8b9e',2)+text(x(n),193,String(n),21);
          if(v===2) svg+=arrow(x(10),104,x(6),104,blue,4)+circle(x(6),128,13,blue,'#fff',3)+text(x(6),77,'Camera',23,blue);
          return svg+text(320,238,v===1?'Prior uses the push and earlier state.':'Posterior also uses what the camera sees.',23,v===1?violet:green);
        },
        readout: v => v===1?'Before the next image, the model predicts a 10 cm slide.':'The camera shows a 6 cm slide, 4 cm shorter. The posterior can use this evidence.',
        note: 'Toy centimeter scale. The paper’s prior and posterior are distributions over learned latent features. The figure isolates the difference in information they receive.'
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
      text: 'Start from a state inferred from a real camera sequence. The **actor**, the part that chooses moves, proposes a push. The transition model predicts a new state and the reward model predicts whether it paid off. The actor proposes another push using that imagined state. Each new state takes the place of a camera reading for the next step.\nThe illustration below draws the toy cup positions so you can see them. The learned model can do these rehearsals using its compact states alone, so there is no need to draw every imagined camera frame.\nFollow the second imagined action back to its input. It uses a predicted state from the first action, so any mistake in that first prediction can alter the action the actor chooses and the resulting forecast.',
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
      text: 'Imagine rehearsal stops at step 3. The cup is near the tray and has earned zero. If the modeled policy will earn 1 at step 5, the estimated future value at step 3 is 0.90 × 0.90 × 1 = 0.81 when each step discounts later rewards by 0.90.\nDreamer’s **critic** learns to estimate what the current actor can earn from such a state. It trains to match targets that combine rewards on imagined paths with the critic’s own predictions from later states.\nThe actor trains to increase those estimated returns. For a continuous action such as how hard to push, Dreamer traces how a change to the push changes the next state, then the later states and the estimated rewards. The same early push can look useful even if its immediate reward is zero.\nSlide the cutoff to see what remains outside the imagined sequence. A return can include a predicted reward before the cutoff and a value for what may happen after it. Moving the cutoff changes which source provides the information.',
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
      text: 'The actor now tries a real push. If it expected the cup to slide easily but the cup stuck, the new camera frame brings the estimated state back in line with what happened. The robot can choose a different next action using that fresh information. Real camera frames, actions and rewards go back into memory to improve the world model.\nThe record saved after a real push includes the result the robot actually saw. Repeating this collection step matters especially when a new policy starts taking actions that the earlier model had little chance to observe.',
      figure: {
        label: 'Real interaction stage', min: 1, max: 3, step: 1, value: 2, h: 258,
        alt: 'A chosen push moves the real cup. A new image updates state, and the interaction is saved for model training.',
        draw: (v,g) => {
          const {text,rect,circle,arrow,line,path}=g;
          const x=[104,281,281][v-1],ink='#235cb4';
          let svg=text(320,30,'Close the loop in the real room',24)
            +rect(44,67,356,112,'#dceaff',11)+line(59,153,376,153,ink,2)
            +rect(x-16,111,35,41,'#fff',5,ink,2)+path('M'+(x+19)+' 120q22 5 0 22',ink,2)
            +path('M320 140v12h49v-12','#00796e',3)
            +rect(462,87,129,74,v===3?'#c8f2e6':'#f6f5fb',11)+text(526,132,'Memory',23,v===3?'#00796e':'#61667a');
          if(v===1) svg+=arrow(126,95,237,95,'#6141c8',4);
          if(v===2) svg+=rect(252,102,77,59,'none',6,'#6141c8',3);
          if(v===3) svg+=arrow(405,122,450,122,'#00796e',4);
          return svg+text(320,224,['Choose and apply a push.','Camera sees where the cup stops.','Save the real action, frame and reward.'][v-1],22);
        },
        readout: v => ['The trained actor turns the current latent state into one real push.','The next image revises the state before the actor chooses again.','The saved experience can improve the world model in later training.'][v-1],
        note: 'Toy loop based on Figure 3c. Real observations return after each action. The actor can choose a move directly from the updated state.'
      },
      after: 'A learned model can be wrong away from the situations it has seen. An actor trained inside that model can learn to take advantage of those mistakes. Continuing to test and learn from real interactions gives the system another chance to correct them.'
    },
    {
      heading: 'Compare scores and real practice',
      text: 'Figure 6 compares 20 visual control tasks in simulation. Dreamer averaged an episode return of 823 after five million environment steps, compared with 332 for PlaNet at the same step count. The model-free D4PG agent scored 786 after 100 million steps. The authors averaged results over five seeds, or repeated runs with different random starts. These are simulated movement tasks. Useful rehearsal depends on the world model making good predictions in states the new policy reaches.\nEnvironment steps are visits to the actual simulator. The actor’s internal practice can add compute even though it does not add those interactions. This is why the chart’s reported sample counts and a separate wall-clock comparison tell different things.',
      figure: {
        label: 'Aggregate result to inspect', min: 1, max: 3, step: 1, value: 1, h: 253,
        alt: 'Dreamer scored 823 at five million steps, PlaNet scored 332 at five million, and D4PG scored 786 at one hundred million.',
        draw: (v,g) => {
          const {text,rect,line,circle}=g;
          const labels=['Dreamer','PlaNet','D4PG'],returns=[823,332,786],steps=[5,5,100];
          let svg=text(320,28,'Visual control return',24)+line(159,43,159,191,'#686982',2);
          returns.forEach((score,i)=>{
            const y=54+47*i, color=i===v-1?'#6141c8':'#e6ddff', w=300*score/1000;
            svg+=text(145,y+23,labels[i],22,'#202238',600,'end')+rect(159,y,w,30,color,5)
              +text(173+w,y+23,score+' at '+steps[i]+'M steps',21,'#202238',600,'start');
            if(i===v-1) svg+=circle(27,y+15,7,'#6141c8');
          });
          return svg+text(320,229,'Steps count real simulator interactions.',22,'#61667a');
        },
        readout:v=>['Dreamer: average return 823 after five million environment steps.','PlaNet: average return 332 after five million environment steps.','D4PG: average return 786 after one hundred million environment steps, 20 times the steps of the other shown results.'][v-1],
        note:'Selected aggregate results from Figure 6. Bar length measures return. The labels give the number of environment steps when each return was measured.'
      }
    }
  ],
  takeaway: 'Dreamer uses real experience to learn a world model, then uses the model’s imagined outcomes to train its choices.',
  check: {
    question: 'At the same starting state, the robot imagines a gentle push that brings the cup close to the tray and a hard push that sends it past the tray. Neither earns reward within the rehearsal. How could the actor learn to prefer the gentle push?',
    answer: 'The critic can predict more reward after the gentle push because the next actions from that position are more likely to reach the tray. The actor learns from that difference even if the imagined rewards so far are both zero.\nCompare where each rehearsal ends. A gentle push leaves a plausible path to a reward of one, while recovering from the overshoot may take longer or fail altogether. The critic can assign different values at those imagined endpoints. Discounting these estimated futures gives the actor a training difference before either path observes a reward.'
  }
};
