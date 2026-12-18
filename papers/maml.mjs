export default {
  id: 'maml',
  title: 'Model-Agnostic Meta-Learning for Fast Adaptation of Deep Networks',
  authors: 'Chelsea Finn et al.',
  source: 'https://arxiv.org/abs/1703.03400v3',
  year: 2017,
  intro: 'You have a few readings from an unfamiliar harbor. Can experience with other tides help you sketch a full tide cycle after just one correction?',
  sections: [
    {
      heading: 'Start with a model you can adjust',
      text: 'Tides have a repeating shape, but their height and timing vary between harbors. For any given time, a model trained to make one prediction for all harbors may just give you the average. To forecast at an unfamiliar harbor, you want a starting model that can change quickly after seeing a few local readings. That’s what **Model-Agnostic Meta-Learning**, or MAML, trains.\nDuring training, each harbor is a separate task. Train by making a copy of the shared start, adapting that copy to the harbor, then checking how well its forecast works. Later, use the shared start and a few readings at a harbor it hasn’t seen.',
      after:'Think of keeping a master copy of a forecasting notebook. You hand the same starting page to two crews. Each crew can write on its own copy. When both crews return with forecasts, you can ask how to improve the starting page you hand out next time. Learning that starting page is the “meta” part.',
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
        note: 'Toy tide curves with one adjustable peak and fixed timing. Both local forecasts begin from the same shared model.'
      }
    },
    {
      heading: 'Try a single correction',
      text: 'Give the toy forecast known timing and one adjustable number, the height above the midpoint at high tide. Suppose the starting model predicts 2 and the harbor’s one practice reading is 4. A **gradient** says how a tiny change in the adjustable number changes the error.\nHere a higher forecast reduces that error. Our **inner step** closes one quarter of the gap. One quarter of the gap is (4 − 2) ÷ 4 = 0.5, so the adapted model predicts a peak of 2.5. The original paper adjusts many network weights at once.',
      after:'Push the start past the observed height, to 6. Now the gap is 4 − 6 = −2. A quarter of that gap is −0.5, moving the forecast down to 5.5. The same rule can correct in either direction, and at a start of 4 there is nothing to correct.',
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
        note: 'Toy one-parameter model. The purple start and teal update coincide with the reading when the guess is 4.'
      },
      aside: {
        title: 'What changes in the inner step?',
        formula: 'θ′ = θ − α ∇θ L_support(θ)',
        body: 'The starting weights are θ and the adapted weights are θ′. The gradient ∇ gives the direction in which the error on the readings grows fastest. Subtract the gradient multiplied by the step size α to move downhill.',
        ref: 'Equation 1'
      }
    },
    {
      heading: 'Judge the start after the correction',
      text: 'Start two copies at 3. Harbor A has a peak of 2 and B has a peak of 4. Their local readings pull the copies in different directions. A moves a quarter of the way down to 2.75. B moves a quarter of the way up to 3.25. Neither change alters the common starting value.\nNow test each adapted copy on a different reading from the same harbor, such as the next high tide. These **held-out readings** measure how well the small correction helps the model predict beyond its practice reading. The training score adds up this kind of error across harbors.',
      after:'Why use another reading? A passing boat could raise the first measurement for a moment. A forecast that followed that disturbance exactly might look brilliant on the practice observation and fail at the next tide. A fresh observation helps expose that failure.',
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
        note: 'Toy loss on held-out high points in two cycles. Both model copies close one quarter of the gap to their own harbor’s target.'
      }
    },
    {
      heading: 'Move the shared start, then make fresh copies',
      text: 'Compare two shared starts. At 2, the adapted forecasts for harbors A and B peak at 2 and 2.5. The squared misses on their separate test readings are 0 and 2.25, giving an average loss of 1.125. At 3, the adapted peaks are 2.75 and 3.25. Both miss by 0.75, and the average squared loss falls to 0.5625.',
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
        note: 'Toy outer gradient held at −1.125 from the old shared start 2. Each slider setting makes new adapted copies before measuring their two held-out errors.'
      },
      after: 'MAML differentiates this held-out loss with respect to the common starting weights. It accounts for how changing the start changes each task’s inner step. In the toy model the slope at 2 is −1.125. Subtracting half that slope moves the shared start up to 2.5625. In the next round, every harbor gets a fresh copy of that improved start.\nThe control changes how large an **outer step** we take. Follow the new shared start into both forecasts. At a step size of 0.5, the start rounds to 2.563. Harbor A’s copy then moves down to about 2.422, and B’s moves up to about 2.922. The new average loss is close to 0.670.'
    },
    {
      heading: 'Adapt once more at a harbor the model has never seen',
      text: 'Bring the learned shared start to an unfamiliar harbor. Now the new readings tell the model how to adapt. In our toy example, start at 3 and use one reading of 5. Closing a quarter of the gap moves the adapted forecast to 3.5. The next prediction uses that new curve.\nUpdating the shared starting weights was part of meta-training. Making a local correction is what happens at test time.',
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
        note: 'Toy test-time step on a harbor unseen during training. The shared start stays available for the next harbor.'
      },
      after: '“Model-agnostic” means MAML changes how the starting weights are trained. It can use different models and tasks as long as a gradient can tell the model how to change its weights. A new task is easier when the earlier tasks taught a starting point it can use.\nThe harbor exercise assumes the time of the peak is already known. If the new harbor peaks several hours later, adjusting height alone cannot fix the timing. The set of things the model can change still constrains what a good starting point can do.'
    },
    {
      heading: 'Check adaptation on unfamiliar tasks',
      text: 'Figure 2 shows that with five samples, MAML could fit parts of a toy sine wave where it had no readings. A supervised model pretrained on the same range of waves extrapolated poorly in the example.\nTable 1 tests adaptation on images. Given one example per class and five candidate classes, MAML reached 48.70% on held-out miniImageNet tasks, versus 28.86% for the fine-tuning baseline. The authors meta-trained on related tasks before testing on new ones.',
      after:'Five candidate classes give random guessing a one-in-five chance. With five labeled examples of each class, the learner gets 25 images to practice on. Move to that setting and compare both bars. The fine-tuning baseline also benefits from extra evidence.',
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
        note: "Selected five-way tasks from Table 1. Chance is 20%. The one-shot 95% confidence intervals are ±1.84 and ±0.54 percentage points, respectively."
      }
    }
  ],
  takeaway: 'MAML learns a starting point by checking how well a small correction works on fresh examples of each practice task.',
  check: {
    question: 'MAML trains on many harbors. A new harbor has only two readings. Which weights does it start with, and does adapting on those readings change what another harbor starts with?',
    answer: 'It copies the weights learned during meta-training, then adjusts that copy with the two local readings. Another harbor can still start from the original shared weights.\nThe two readings serve as practice data for this harbor. To decide whether to change the shared starting weights during training, MAML would also need evidence about how adapted copies perform on fresh observations. At test time the next harbor should receive the same starting opportunity as this one.'
  }
};
