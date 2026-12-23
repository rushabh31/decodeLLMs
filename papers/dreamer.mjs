export default {
  id: 'dreamer',
  title: 'Dream to Control: Learning Behaviors by Latent Imagination',
  authors: 'Danijar Hafner et al.',
  source: 'https://arxiv.org/abs/1912.01603v3',
  year: 2019,
  intro: "Give a robot a real cup and a tray. Watch what changes in its prediction after a real push. Then see how it practices another move without needing a new view from the camera.",
  sections: [
    {
      heading: "What does the rehearsal remember?",
      text: "The camera shows a room, a table and the cup. Dreamer learns a **world model** that keeps the clues it needs to predict what happens after a push. The holdover description, called a **latent state**, is a small set of numbers. It might contain useful information about where the cup is and how fast it moves, without having a labeled entry for each clue.\nThe robot collects real experiences, improves that prediction rule and practices moves in its imagined room. The short lists in the drawing stand for the model’s memory of the current situation.",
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
        readout: v => ['The camera gives the program a picture, including details it might never need.','The program keeps a short description of the cup and how it is moving.','Use that description and a push to guess where the cup will go.'][v-1],
        note: "Follow one camera image into a short description and then a guess about what happens next. The bars stand for the numbers in that description."
      }
    },
    {
      heading: "Which state changes when a camera frame arrives?",
      text: "Before the camera shows the result of a push, predict from the earlier state and the move. In the toy the cup is expected to move 10 centimeters. The camera shows 6. The program uses the photograph to revise what it thinks just happened. The first estimated state is called the **prior** and the revised one the **posterior**.\nSwitch to the moment before the frame becomes available. That kind of prediction is all the robot has when it rehearses moves without looking at the real room.",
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
        note: "Invented centimeter readout. Both real models output distributions over latent features rather than points on a ruler."
      },
      after: "Practice teaches the program to make its guess before seeing the picture more like the description it can build afterward. It also learns to predict the picture and the points actually earned.",
      aside: {
        title: 'Which model sees the image?',
        formula: 'prior: q(sₜ | sₜ₋₁, aₜ₋₁)    posterior: p(sₜ | sₜ₋₁, aₜ₋₁, oₜ)',
        body: "At step t the prior uses the previous state sₜ₋₁ and action aₜ₋₁. The posterior additionally uses observation oₜ. Imagined rollouts can begin from a posterior state and move forward with the prior.",
        ref: 'Figure 3 and Equations 9–10'
      }
    },
    {
      heading: "How does the actor practice without a camera?",
      text: "Start with the world model’s short description of a real camera recording. The **actor**, the part that chooses moves, picks a first push from that description. The learned transition predicts a new state, and the reward model scores it. The next imagined push uses that predicted state as its input. No image needs to be decoded to choose the next action.\nFollow two rolls of the loop. An error in the first predicted movement changes where the actor thinks the cup has landed and can change every subsequent push.",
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
        note: "Invented cup trajectory from a camera-backed state at step zero. Later states are shown as interpreted positions."
      }
    },
    {
      heading: "What if the reward comes after the rollout ends?",
      text: "Stop an imagined rehearsal at step 3 with the cup near the tray. If a modeled policy could earn one unit at step 5, a discount of 0.9, meaning each extra step multiplies the reward by 0.9, gives present value 0.9² × 1 = 0.81 at step 3. The **critic** estimates what the actor can earn from that endpoint, so training need not wait for the full imagined trip.\nDreamer combines predicted rewards with discounted later values. It trains the actor to increase that return by passing gradients through imagined states and their dependence on earlier actions. An early push can earn a helpful gradient with zero immediate reward.",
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
        readout: v => v === 5 ? 'The tray reward falls inside the imagined path.' : 'The critic estimates reward beyond imagined step ' + v + '.',
        note: "Invented single-endpoint example. The paper’s target combines multiple rollout lengths."
      },
      aside: {
        title: 'How several forecasts become one',
        formula: 'Vₖ = r₀ + γr₁ + … + γᵏ v(sₖ)',
        body: "An estimate for length k adds the predicted rewards through k − 1 and a discounted value at the endpoint. Dreamer mixes several such estimates with weights controlled by λ.",
        ref: 'Equations 5–6'
      }
    },
    {
      heading: "What changes when the actor takes a real step?",
      text: "Apply one push and check the camera. A sticky table can leave the actual cup short of the imagined one. The posterior can use the new frame to correct the state before the actor chooses its next move. Save the real action, frame and reward to train the world model later.\nThis matters as the actor starts doing things that rarely appeared in the early recordings. It may have found a way to get a high predicted score that exploits a mistake in the learned model.",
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
        note: "Toy real interaction from Figure 3c. The camera frame comes from the environment and revises what the actor sees."
      },
      after: "Real experience updates both the state used now and the evidence available to train the next world model. The imagined rollout itself does not supply new ground truth."
    },
    {
      heading: "What did the comparison count as experience?",
      text: "Figure 6 aggregates reward on 20 visual control tasks in simulation. After five million real environment steps, Dreamer averaged episode return 823 and PlaNet 332. Model-free D4PG reached 786 after 100 million. The authors report repeated trials over five seeds. An environment step measures interaction with the simulator, even if the agent also rehearsed many imagined steps in between.\nRead both budgets next to the bars. A sample-efficient method can spend computation in rehearsal, so these counts do not directly convert to elapsed time.",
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
        note:"Reported Figure 6 returns. Each label gives the environment interaction count at the measured checkpoint."
      }
    }
  ],
  takeaway: "Dreamer learns what the room does from real camera views. It uses the learned predictions to practice moves and estimate how well they might turn out.",
  check: {
    question: "Both a gentle push and a hard push receive zero within the rollout. The gentle one ends near the tray. The hard one overshoots. Where can the actor get a reason to prefer one before it sees a reward?",
    answer: "The critic can give the gentle endpoint a higher expected return if reaching the tray looks easier from there. This value supplies a discounted difference to the actor even when the observed imagined rewards tie. A next real push can test whether the model was right."
  }
};
