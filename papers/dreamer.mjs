export default {
  id: 'dreamer',
  title: 'Dream to Control: Learning Behaviors by Latent Imagination',
  authors: 'Danijar Hafner et al.',
  source: 'https://arxiv.org/abs/1912.01603',
  year: 2019,
  intro: 'A robot rolls a cup toward a tray. Can it practice the move in a model of the room and save its real attempts for what it has learned?',
  sections: [
    {
      heading: 'Learn a compact picture of the room',
      text: 'A camera sees the cup, the tray and the furniture behind them. Dreamer learns to compress what it has seen and done into a **latent state**, a small collection of numbers useful for predicting what happens next. In the toy example, cup position and speed are helpful clues. Dreamer learns its own clues from experience. A world model uses the current state and a possible action to predict a new state, and estimates the rewards along the way.',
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
      heading: 'Practice by rolling the model forward',
      text: 'During training, Dreamer starts from a state inferred from a real sequence. Its **actor**, the part that chooses moves, suggests a push. The model predicts where the cup would move and how much reward that move would earn. The actor draws another move using that new state. Dreamer rehearses many sequences in this compact form without rebuilding the image at every step. The renderer below turns the toy states into cup positions so we can follow them.',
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
      text: 'Imagine that rehearsal stops two pushes before the tray. It has earned zero reward so far, but it has brought the cup close. Dreamer’s **critic** estimates future reward from the final imagined state. The actor can learn to favor an early push because it changes the states and rewards that follow. Dreamer works backward through its model to calculate how changes to the actor would improve this estimate, then gathers fresh real experience with the improved actor.',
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
  check: {
    question: 'A five-step rehearsal ends before the cup touches the tray. What tells the actor that the last imagined position is promising?',
    answer: 'The critic estimates the future reward the current policy can earn from that position, including rewards past the end of the rehearsal.'
  }
};
