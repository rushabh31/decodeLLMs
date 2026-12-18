export default {
  id: 'maml',
  title: 'Model-Agnostic Meta-Learning for Fast Adaptation of Deep Networks',
  authors: 'Chelsea Finn et al.',
  source: 'https://arxiv.org/abs/1703.03400',
  year: 2017,
  intro: 'You have a few readings from an unfamiliar harbor. Can experience with other tides help you sketch a full tide cycle after just one correction?',
  sections: [
    {
      heading: 'Start with a model you can adjust',
      text: 'Tides have a repeating shape, but their height and timing vary between harbors. A model trained to make a single good prediction across harbors can average away those differences. **MAML** trains a set of starting weights that can be adapted quickly. Each harbor stands for a separate task. You copy the starting model, use a few readings to adjust the copy and then forecast the tide at that harbor.',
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
      text: 'Simplify the forecast to a tide with known timing and one adjustable number, its height above the midpoint at high tide. A high-tide reading of 4 tells us how far off the model is. A **gradient step** changes the weights in the direction that reduces prediction error. Our toy step closes one quarter of the gap. The paper uses the same kind of step on all the adjustable weights of a neural network.',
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
        body: 'The starting weights are θ and the adapted weights are θ′. The gradient ∇ gives the direction in which the error on the readings grows fastest. Subtract a fraction α of it to move downhill.',
        ref: 'Equation 1'
      }
    },
    {
      heading: 'Judge the start after the correction',
      text: 'During training, MAML tries many harbors. For each harbor it adapts a copy using a few readings. It then scores that copy on different readings from the same harbor. These extra readings guide an **outer update** to the shared starting weights. That outer update accounts for how the inner step depends on the start. In the toy model, two harbors peak at 2 and 4. The start at 3 gives both the same small miss after adaptation.',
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
  check: {
    question: 'Why score the adapted tide curve on extra readings before updating the shared starting weights?',
    answer: 'The adaptation readings already told the copy which way to move. Extra readings test whether that change helped it predict the rest of the tide.'
  }
};
