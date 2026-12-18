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
      figure: {
        alt: 'One starting tide curve branches into two different adapted curves for two harbors.',
        h: 255,
        draw: (_,g) => {
          const {text,rect,line,path,circle,flow}=g;
          const wave=(x,y,w,a,phase,color)=>{
            let d='';
            for(let i=0;i<=40;i++) d+=(i===0?'M':'L')+(x+w*i/40).toFixed(1)+' '+(y-a*Math.sin(i/40*2*Math.PI+phase)).toFixed(1)+' ';
            return path(d,color,3.5);
          };
          return rect(24,64,220,123,'#f1ebff',12)+line(39,132,229,132,'#c2afe9',2)+wave(44,132,177,16,0,'#6746ce')
            +text(134,38,'Starting curve',24,'#6746ce')
            +flow(257,117,372,64,'#6746ce',3)+flow(257,154,372,196,'#6746ce',3)
            +rect(390,32,220,85,'#eaf6ff',12)+line(400,77,598,77,'#b1cef3',2)+wave(407,77,179,24,.6,'#285db5')
            +circle(448,54,6,'#285db5','#fff',2)+circle(478,76,6,'#285db5','#fff',2)
            +rect(390,156,220,85,'#e9f9f4',12)+line(400,199,598,199,'#a1d7ca',2)+wave(407,199,179,27,3.5,'#00796e')
            +circle(452,226,6,'#00796e','#fff',2)+circle(486,199,6,'#00796e','#fff',2)
            +text(499,23,'North harbor',22,'#285db5')+text(499,148,'South harbor',22,'#00796e')
            +text(133,222,'Shared weights',23);
        },
        note: 'Toy curves. The dots represent the few readings supplied at each harbor.'
      }
    },
    {
      heading: 'Try a single correction',
      text: 'Give the toy forecast known timing and one adjustable number, the height above the midpoint at high tide. Suppose the starting model predicts 2 and the harbor’s one practice reading is 4. A **gradient** says how a tiny change in the adjustable number changes the error.\nHere a higher forecast reduces that error. Our **inner step** closes one quarter of the gap. One quarter of 4 − 2 is 0.5, so the adapted model predicts a peak of 2.5. The original paper adjusts many network weights at once.',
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
        alt: 'A toy outer gradient step moves the shared start from 2 to about 2.56, reducing the mean held-out squared error from about 1.13 to 0.67.',
        h: 231,
        draw: (_,g)=>{
          const {text,rect,path,circle,flow}=g;
          const x=n=>70+110*n;
          let svg=text(321,31,'Held-out loss after the inner step',23);
          const y=n=>135-(.5625*((n-2)**2+(n-4)**2)/2-.5625)*35;
          let d='';
          for(let i=0;i<=40;i++){
            const n=1+i*.1;
            d+=(i===0?'M':'L')+x(n).toFixed(1)+' '+y(n).toFixed(1)+' ';
          }
          return svg+path(d,'#b5a8d7',3)+circle(x(2),y(2),9,'#6746ce','#fff',2)
            +circle(x(2.5625),y(2.5625),9,'#00796e','#fff',2)
            +flow(x(2)+2,175,x(2.5625)-2,175,'#00796e')
            +text(151,65,'Before 1.13',22,'#6746ce')+path('M185 69L279 107','#6746ce',2)
            +text(513,65,'After 0.67',22,'#00796e')+path('M479 69L364 125','#00796e',2)
            +text(242,216,'Start at 2',22,'#6746ce')+text(476,216,'Move to 2.56',22,'#00796e');
        },
        note: 'Toy loss curve. An outer step of size 0.5 moves the start from 2 to 2.5625. Labels are rounded.'
      },
      after: 'MAML differentiates this held-out loss with respect to the common starting weights. It accounts for how changing the start changes each task’s inner step. In the toy model the slope at 2 is −1.125. Subtracting half that slope moves the shared start up to 2.5625. In the next round, every harbor gets a fresh copy of that improved start.'
    },
    {
      heading: 'Adapt once more at a harbor the model has never seen',
      text: 'Bring the learned shared start to an unfamiliar harbor. Now the new readings tell the model how to adapt. In our toy example, start at 3 and use one reading of 5. Closing a quarter of the gap moves the adapted forecast to 3.5. The next prediction uses that new curve. Updating the shared starting weights was part of meta-training. Making a local correction is what happens at test time.',
      figure: {
        alt: 'An unfamiliar harbor starts at tide amplitude 3 and a reading of 5 moves the adapted forecast just partway to 3.5.',
        h: 179,
        draw: (_,g)=>{
          const {text,rect,circle,line,flow}=g;
          return rect(27,49,585,64,'#f3efff',12)+line(62,82,581,82,'#aa9acb',2)
            +circle(160,82,13,'#6746ce','#fff',2)+circle(258,82,13,'#00796e','#fff',2)
            +circle(552,82,13,'#285db5','#fff',2)+flow(178,82,239,82,'#00796e')
            +text(103,31,'Learned start',23,'#6746ce')+text(313,31,'Adapted',23,'#00796e')
            +text(542,31,'New reading',23,'#285db5')+text(160,151,'3',23,'#6746ce')
            +text(258,151,'3.5',23,'#00796e')+text(552,151,'5',23,'#285db5');
        },
        note: 'Toy adaptation on a held-out harbor. The learned starting model is reusable on another harbor.'
      },
      after: '“Model-agnostic” means MAML changes how the starting weights are trained. It can use different models and tasks as long as a gradient can tell the model how to change its weights. A new task is easier when the earlier tasks taught a starting point it can use.'
    },
    {
      heading: 'Check adaptation on unfamiliar tasks',
      text: 'Figure 2 shows that with five samples, MAML could fit parts of a toy sine wave where it had no readings. A supervised model pretrained on the same range of waves extrapolated poorly in the example. Table 1 tests adaptation on images. Given one example per class and five candidate classes, MAML reached 48.70% on held-out miniImageNet tasks, versus 28.86% for the fine-tuning baseline. The authors meta-trained on related tasks before testing on new ones.',
      figure: {
        alt: 'In five-way one-shot miniImageNet tasks, MAML reached 48.70 percent and the fine-tuning baseline reached 28.86 percent.',
        h: 188,
        draw: (_,g)=>{
          const {text,rect}=g;
          let svg=text(20,29,'miniImageNet · 5-way, 1-shot',23,'#202238',650,'start');
          [['MAML',48.70,'#6746ce'],['Fine-tuning',28.86,'#285db5'],['Chance',20,'#686982']].forEach(([name,score,color],i)=>{
            const y=48+i*46;
            svg+=text(142,y+22,name,22,'#202238',600,'end')+rect(161,y,score*7.4,27,color,5)
              +text(171+score*7.4,y+22,score.toFixed(i===2?0:2)+'%',22,color,650,'start');
          });
          return svg;
        },
        note: 'Selected results from Table 1. The paper reports 95% confidence intervals of ±1.84 and ±0.54 percentage points, respectively.'
      }
    }
  ],
  takeaway: 'MAML learns a starting point by checking how well a small correction works on fresh examples of each practice task.',
  check: {
    question: 'MAML trains on many harbors. A new harbor has only two readings. Which weights does it start with, and does adapting on those readings change what another harbor starts with?',
    answer: 'It copies the weights learned during meta-training, then adjusts that copy with the two local readings. Another harbor can still start from the original shared weights.'
  }
};
