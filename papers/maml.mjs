export default {
  id: 'maml',
  title: 'Model-Agnostic Meta-Learning for Fast Adaptation of Deep Networks',
  authors: 'Chelsea Finn et al.',
  source: 'https://arxiv.org/abs/1703.03400v3',
  year: 2017,
  intro: "A new harbor gives us little time to learn its tides. MAML wants a starting forecast that becomes useful after a small adjustment. Two toy harbors show how to grade that starting point.",
  sections: [
    {
      heading: "What does every harbor get to start with?",
      text: "Begin with the same tide forecast in two harbors. In this drawing the time of high tide stays fixed and the height can change. Give each harbor its own copy of that forecast so we can adjust it using local readings. The copies start alike and then diverge.\nThe program grades the adjusted forecasts on other readings from those harbors. It uses that grade to learn a starting forecast that other harbors can adapt quickly. Practicing across tasks in this way is **meta-learning**.",
      after:"The shared starting weights and the temporarily adapted copies serve different purposes. Only the shared weights are carried to an unfamiliar harbor.",
      figure: {
        label: 'Local harbor for adaptation', min: 1, max: 2, step: 1, value: 2, h: 274,
        alt: 'The shared tide forecast peaks at 3. In one step toward harbor A it drops to 2.75, while a step toward harbor B lifts it to 3.25.',
        draw: (v,g) => {
          const {text,line,path,circle,arrow}=g;
          const local=v===1?2:4, after=3+.25*(local-3),blue='#235cb4',violet='#6141c8',green='#00796e';
          const y=n=>204-35*n;
          const wave=a=>Array.from({length:41},(_,i)=>(i?'L':'M')+(51+i*13.45)+' '+y(a*Math.sin(Math.PI*i/40))).join(' ');
          return line(51,204,589,204,'#9b93aa',2)+path(wave(3),'#a098b6',2)+path(wave(after),violet,4)
            +circle(320,y(local),11,blue,'white',2)+arrow(350,y(3),350,y(after),green,3)
            +text(64,36,'Shared peak 3',22,'#61667a',600,'start')
            +text(578,36,'Harbor '+(v===1?'A':'B')+' reads '+local,22,blue,600,'end')
            +text(320,254,'Local peak '+after.toFixed(2)+' after one step',23,violet);
        },
        readout: v => v===1?'Harbor A reads 2. A quarter correction moves its copy from 3 to 2.75.':'Harbor B reads 4. A quarter correction moves its copy from 3 to 3.25.',
        note: "In this example we know when the tide peaks. Switch harbors to change its height."
      }
    },
    {
      heading: "How far does one practice reading move the forecast?",
      text: "Start with a forecasted peak of 2 and a reading of 4. Close a quarter of the gap, (4 − 2) ÷ 4 = 0.5. The new forecast is 2.5. Repeat the rule from a starting height of 6 and it falls to 5.5. At 4, the correction is zero. This local adjustment is the **inner step**.\nA full MAML model can adjust many numbers in such a step. Here we keep one height so we can follow which harbor’s copy changes.",
      after:"That reading changes only the copy for this harbor. Use a different reading to check whether the change helps.",
      figure: {
        alt: 'A tide forecast moves one quarter of the way from its starting amplitude toward the reading of four units.',
        label: 'Starting tide amplitude', min: 0, max: 6, step: .5, value: 2, h: 250,
        draw: (v,g)=>{
          const {text,rect,line,path,circle}=g;
          const updated=v+.25*(4-v);
          const x=a=>65+a*85;
          let svg=text(128,37,'Starting value',23,'#6746ce')+text(512,37,'Reading',23,'#285db5')
            +rect(36,82,567,103,'#f4f0ff',12)+line(65,157,575,157,'#686982',2);
          for(let i=0;i<=6;i++) svg+=line(x(i),154,x(i),165,'#686982',2)+text(x(i),199,String(i),21);
          svg+=line(x(v),100,x(v),153,'#6746ce',2)+circle(x(v),101,9,'#6746ce')
            +line(x(4),72,x(4),154,'#285db5',2)+circle(x(4),71,9,'#285db5')
            +line(x(updated),123,x(updated),153,'#00796e',2)+circle(x(updated),124,9,'#00796e');
          if(v!==4) svg+=path('M'+x(v)+' 101Q'+(x(v)+x(updated))/2+' 124 '+x(updated)+' 124','#00796e',2);
          return svg+text(320,232,'After one step   '+updated.toFixed(2),23,'#00796e');
        },
        readout: v => 'Amplitude after one step: ' + (v+.25*(4-v)).toFixed(2) + '.',
        note: "Invented one-parameter update. At an initial amplitude of 4, the starting and updated traces coincide."
      },
      aside: {
        title: 'What changes in the inner step?',
        formula: 'θ′ = θ − α ∇θ L_support(θ)',
        body: "Write the shared start as θ. Form θ′ by subtracting α times the gradient of the practice loss at θ, with α the inner learning rate.",
        ref: 'Algorithm 1, inner step'
      }
    },
    {
      heading: "Which reading grades the adapted copy?",
      text: "Copy a shared start of 3. Harbor A’s practice peak is 2, so its copy moves to 2.75. Harbor B’s practice peak is 4, so its copy moves to 3.25. Now have each copy predict another high tide from its own harbor. Only these separate **held-out** readings enter the outer error for the example.\nA passing boat could lift a practice observation without affecting the next tide. Testing after adaptation on independent readings helps judge whether a useful starting point learned a correction that generalizes.",
      after:'Which observation would you trust to judge the update if the boat passed again at exactly the same time on both days?',
      figure: {
        alt: 'Two tide tasks independently adapt from one starting amplitude and their held-out errors are used to improve it.',
        label: 'Shared starting amplitude', min: 0, max: 6, step: .5, value: 3, h: 250,
        draw: (v,g)=>{
          const {text,rect,circle,line,arrow}=g;
          const x=a=>177+a*69;
          let svg=text(322,29,'Each harbor adjusts its own copy',23)+line(x(v),61,x(v),184,'#6746ce',2);
          [2,4].forEach((target,i)=>{
            const y=90+i*69;
            const next=v+.25*(target-v);
            svg+=text(151,y+8,i===0?'Harbor A':'Harbor B',22,'#202238',600,'end')
              +rect(164,y-17,435,34,i===0?'#dceaff':'#c8f2e6',8)
              +circle(x(v),y,6,'#6746ce')+circle(x(next),y,9,'#00796e','#fff',2)
              +circle(x(target),y,11,'none','#285db5',3);
            if(Math.abs(next-v)>.3) svg+=arrow(x(v),y-24,x(next),y-24,'#6746ce',2);
          });
          return svg+circle(144,213,6,'#6746ce')+text(158,220,'Start',22,'#4935a0',600,'start')
            +circle(263,213,8,'#00796e')+text(276,220,'Adapted',22,'#00796e',600,'start')
            +circle(423,213,10,'none','#285db5',3)+text(439,220,'Held-out target',22,'#285db5',600,'start');
        },
        readout: v => 'Average squared error after adaptation: ' + (.5625*((v-2)**2+(v-4)**2)/2).toFixed(2) + '.',
        note: "Invented training tasks with matched toy peaks in separate cycles. Both copies take the same fractional inner step."
      }
    },
    {
      heading: "How does the held-out error move the common start?",
      text: "At shared start 2, the A and B copies adapt to 2 and 2.5. Their test peaks are 2 and 4, giving misses of 0 and 1.5, whose squares are 0 and 2.25 and mean 1.125. Starting at 3 instead gives adapted values 2.75 and 3.25. Both errors have magnitude 0.75 and the mean loss falls to 0.5625.\nAt start 2 the outer slope is −1.125, including how each adapted copy depends on its start. With outer step size 0.5, subtracting half the slope gives a new start of 2.5625. The next local copies are approximately 2.422 and 2.922.",
      figure: {
        label: 'Size of outer update', min: 0, max: 1, step: 0.05, value: 0.5, h: 369,
        alt: 'An outer step moves the shared start along a curve showing the mean held-out loss after both local forecasts adapt.',
        draw: (v,g) => {
          const {text,circle,line,path,arrow,rect}=g;
          const x=n=>67+248*(n-2),loss=n=>.5625*((n-3)**2+1),y=n=>222-132*n;
          const w=2+1.125*v,curve=Array.from({length:41},(_,i)=>{
            const n=2+i*.05;return (i?'L':'M')+x(n)+' '+y(loss(n));
          }).join(' ');
          let svg=text(320,31,'Mean held-out squared error after adaptation',23)
            +line(67,204,563,204,'#8e8b9e',2)+path(curve,'#6141c8',4)+circle(x(2),y(loss(2)),8,'#235cb4')
            +circle(x(w),y(loss(w)),10,'#00796e','#fff',2)
            +text(67,232,'2',21)+text(315,232,'3',21)+text(563,232,'4',21)
            +text(148,106,'Old start',21,'#235cb4')+text(465,102,'Loss '+loss(w).toFixed(3),23,'#00796e');
          if(v>0) svg+=arrow(x(2),176,x(w),176,'#00796e',3);
          const errors=[(.75*w+.5-2)**2,(.75*w+1-4)**2];
          svg+=text(320,267,'Fresh copies: held-out squared error',23);
          errors.forEach((error,i)=>{
            const y=287+40*i;
            svg+=text(138,y+20,i===0?'Harbor A':'Harbor B',21,'#235cb4',600,'end')
              +rect(154,y,328,26,'#dceaff',5)+rect(154,y,error*140,26,'#235cb4',5)
              +text(502,y+20,error.toFixed(3),21,'#235cb4',600,'start');
          });
          return svg;
        },
        readout: v => {
          const w=2+1.125*v, a=.75*w+.5,b=.75*w+1;
          const loss=((a-2)**2+(b-4)**2)/2;
          return 'Shared start '+w.toFixed(3)+' → fresh peaks '+a.toFixed(3)+' and '+b.toFixed(3)+'. Their mean squared miss is '+loss.toFixed(3)+'.';
        },
        note: "Invented outer step. The gradient is computed at the original shared amplitude 2. Each trial recomputes both local adaptations."
      },
      after: "With step size 0.5 the updated start yields a new mean loss of about 0.670. Reusing the already corrected copies would be a different computation."
    },
    {
      heading: "What does an unfamiliar harbor get?",
      text: "Take the learned shared weights and copy them for the new harbor. In the toy, start at 3 and measure a peak of 5. A quarter of the gap gives +0.5, moving that harbor’s forecast to 3.5. Predict the next tide with this local copy. The master start is available for another new harbor.\n“Model-agnostic” means the same training procedure can shape initial weights of different differentiable models. Our single adjustable height can handle amplitude, while a shifted peak would require a model able to change timing too.",
      figure: {
        label: 'Reading at the new harbor', min: 1, max: 5, step: 0.25, value: 5, h: 241,
        alt: 'A new local reading moves the adapted peak a quarter of the way from the learned shared peak toward the observation.',
        draw: (v,g) => {
          const {text,line,path,circle,arrow}=g;
          const revised=3+.25*(v-3), y=n=>184-28*n;
          const wave=a=>Array.from({length:41},(_,i)=>(i?'L':'M')+(46+i*13.7)+' '+y(a*Math.sin(Math.PI*i/40))).join(' ');
          return line(46,184,594,184,'#9b93aa',2)+path(wave(3),'#a098b6',2)
            +path(wave(revised),'#6141c8',4)+circle(320,y(v),10,'#235cb4','white',2)
            +(v===3?'':arrow(350,y(3),350,y(revised),'#00796e',3))
            +text(131,32,'Shared peak: 3',22,'#61667a')+text(514,32,'Local reading: '+v,22,'#235cb4')
            +text(320,222,'Adapted peak: '+revised.toFixed(2),24,'#6141c8');
        },
        readout: v => 'The shared start stays at 3. A reading of '+v+' gives a local peak of '+(3+.25*(v-3)).toFixed(2)+'.',
        note: "Invented test-time adaptation. A new harbor receives a fresh copy of the unchanged master start."
      },
      after: "Transfer depends on the kind of variation represented by the earlier tasks and on which parts of the model can adapt."
    },
    {
      heading: "What did the few-shot tests measure?",
      text: "In Figure 2, MAML fits parts of a sampled sine curve away from its five support readings. A comparison model learned ahead of time from answers to similar tasks. In the illustrated case it makes poor predictions beyond the five known readings. Table 1 evaluates new image classification tasks with five labels. With one example per class on miniImageNet, MAML scores 48.70% versus 28.86% for the fine-tuning baseline.\nMove to five examples per class. Now each model can adapt with 25 images. Accuracy reflects both the learned initialization and the support available when it adapts.",
      after:"The test tasks use classes held out from meta-training, and their evaluation images are separate from the support used for adaptation.",
      figure: {
        label: "Examples per class", min: 1, max: 5, step: 4, value: 1, h: 253,
        alt: "A five-way miniImageNet comparison shows how accuracy changes when each label gets one or five support examples.",
        draw: (v,g) => {
          const {text,rect,line}=g;
          const category=["miniImageNet · 1 shot", "miniImageNet · 5 shots"][v===1?0:1], values=[[48.7, 28.86, 20], [63.11, 49.79, 20]][v===1?0:1];
          const names=["MAML", "Fine-tuning", "Chance"], colors=['#6141c8','#235cb4','#00796e'];
          const scale=330/100;
          let svg=text(320,26,category,24)+line(190,46,190,206,'#686982',2);
          values.forEach((n,i)=>{
            const y=55+i*50;
            svg+=text(175,y+24,names[i],21,'#202238',600,'end')
              +rect(190,y,n*scale,31,colors[i],5)
              +text(200+n*scale,y+24,n.toLocaleString('en-US')+"%",21,colors[i],650,'start');
          });
          return svg+text(190,226,'0',21,'#61667a');
        },
        readout: v => ["With 1 example per class: MAML 48.70%, supervised fine-tuning 28.86%.", "With 5 examples per class: MAML 63.11%, supervised fine-tuning 49.79%."][v===1?0:1],
        note: "Reported five-way miniImageNet results in Table 1. One-shot 95% confidence intervals are ±1.84 and ±0.54 percentage points. Chance is 20%."
      }
    }
  ],
  takeaway: "MAML learns starting numbers that can be adjusted quickly. It checks those changes on fresh examples from the same tasks.",
  check: {
    question: "A new harbor adapts using two readings. You then bring a different harbor two readings of its own. Where should its update start? When would it make sense to change the shared weights?",
    answer: "Start both local updates from the learned initialization. This gives each harbor a forecast adapted only to its own evidence. To train the shared weights again, assess adapted copies on fresh task observations and optimize their combined held-out loss."
  }
};
