export default {
  id:'l2l',title:'Learning to learn by gradient descent by gradient descent',authors:'Marcin Andrychowicz et al.',source:'https://arxiv.org/abs/1606.04474v2',year:2016,
  intro:"A lamp’s brightness misses its target. A learning rule could always make the same kind of turn, or it could use the history of the last few turns. Follow how the authors learn that rule.",
  sections:[
    {
      heading:"Which number is being optimized?",
      text:"Aim at brightness 2. Charge half of the squared distance from 2 as the cost of the miss, ½(brightness − 2)². At 0, increasing the brightness a tiny amount lowers this cost. At 4, increasing it raises the cost. The signed slope of that cost at the current setting is the **gradient**. Here the slope is brightness minus 2. At zero it is −2. The **optimizer** picks a change from the available clues, while the **optimizee** is the number or system it changes.",
      figure:{
        label: 'Starting brightness', min: 0, max: 4, step: 0.25, value: 0, h: 276,
        alt: 'The gradient points uphill on a quadratic loss. An illustrative optimizer steps in the opposite direction toward brightness 2.',
        draw: (v,g) => {
          const {text,line,circle,path,arrow,rect}=g;
          const x=n=>80+120*n, y=n=>152-25*(n-2)**2, next=v-.25*(v-2),violet='#6141c8', green='#00796e';
          const points=Array.from({length:41},(_,i)=>(i===0?'M':'L')+x(i/10)+' '+y(i/10)).join(' ');
          let svg=path(points,violet,3)+line(80,189,560,189,'#a59db4',2)
            +circle(x(2),y(2),8,green)+circle(x(v),y(v),11,'#235cb4','#fff',2);
          if(v!==2) svg+=arrow(x(v),174,x(next),174,green,4);
          for(let i=0;i<=4;i++) svg+=text(x(i),222,String(i),21);
          return svg+text(320,254,'Brightness setting',23)+text(320,25,'Target brightness: 2',24,green)
            +rect(x(next)-6,184,12,12,green,3);
        },
        readout: v => 'The penalty’s slope is '+(v-2).toFixed(2)+'. Following it downhill moves the brightness from '+v.toFixed(2)+' to '+(v-.25*(v-2)).toFixed(2)+'.',
        note: "Move the brightness above or below the target. Each arrow moves back toward it by one quarter of the gap."
      }
    },
    {
      heading:"How far would plain descent move?",
      text:"At brightness 0 the gradient is −2. Use a step size of 0.25 and subtract 0.25 × (−2). That adds 0.5 to the dial and lowers the cost from 2 to ½ × 1.5² = 1.125. At step size 0.3 it moves to 0.6 and costs 0.98. At 1 it reaches the target, and at 1.2 it passes it at 2.4. This example still improves after a slight overshoot. An even larger turn can leave a bigger miss than before.",
      figure:{
        label:'Learning rate in tenths',min:0,max:12,step:1,value:3,h:211,
        alt:'Vary the length of a first gradient step and watch the brightness dial and its loss change.',
        draw(v,g){
          const x=83+218*v/5, l=.5*(v/5-2)**2;
          return g.text(320,29,'Move from brightness 0 toward 2',24)+g.rect(82,75,538,48,'#e6ddff',10)
            +g.line(88,99,614,99,'#ae9ed1',3)+g.circle(519,99,12,'#00796e')+g.circle(x,99,10,'#6746ce','#fff',2)
            +g.text(101,153,'Start 0',22)+g.text(515,153,'Target 2',22,'#00796e')+g.text(320,197,'Loss after the step: '+l.toFixed(3),24);
        },
        readout(v){return 'Rate '+(v/10).toFixed(1)+' moves the dial to '+(v/5).toFixed(1)+'.';},
        note:"Invented fixed-rate baseline. Every trial starts from zero and uses the same initial gradient."
      }
    },
    {
      heading:"How can the same gradient give a different step?",
      text:"Give a **long short-term memory** network the current gradient and a small row of numbers remembering what came before. It returns a signed update and a new memory. Gradients ending in −2 can appear after a steady run of negative values or after a sign reversal. A steady sign could favor a larger correction, while a reversal could signal an overshoot. The toy compares different results with the same current gradient.",
      figure:{
        label:'Recent gradient pattern',min:1,max:3,step:1,value:2,h:215,
        alt:'Three toy gradient histories end with the same gradient, but a memory-based optimizer can propose different updates.',
        draw(v,g){
          const rows=[[-2,-2,-2],[-3,2,-2],[2,1,-2]], values=rows[v-1], update=[.9,.45,.2][v-1];
          let svg=g.text(320,30,'Same current gradient, different history',24);
          values.forEach((n,i)=>{
            const x=48+i*118,c=n<0?'#285db5':'#ba3863';
            svg+=g.rect(x,62,98,54,i===2?'#c8f2e6':'#e6ddff',9)+g.text(x+49,91,String(n).replace('-','−'),24,c)
              +g.line(x+49,98,x+49,113,'#61667a',1.5)+g.rect(x+49+Math.min(0,n)*13,102,Math.abs(n)*13,7,c,3);
          });
          return svg+g.flow(395,91,431,91)+g.rect(447,62,158,54,'#c8f2e6',9)+g.text(526,91,'Δ '+update.toFixed(2),25,'#00796e')
            +g.rect(458,102,135*update,7,'#00796e',3)
            +g.text(225,156,'Past, past, current',22)+g.text(526,156,'Toy update',22,'#00796e');
        },
        readout(v){return 'The illustrative update is +'+[.9,.45,.2][v-1].toFixed(2)+' despite the same final gradient.';},
        note:"Invented choices illustrate how separate histories could influence the same current gradient. The paper trained a recurrent rule on practice problems."
      },
      after:"The shared update rule runs at every coordinate with different private memories."
    },
    {
      heading:"Who grades the optimizer’s trajectory?",
      text:"Let the optimizer edit a practice dial through several steps. Its first two losses of 2 and 1.125 sum to 3.125, and a third loss adds about 0.633. Training the optimizer to improve the total rewards reaching a low loss early. Compare rules at the same horizon, since adding steps can increase the total even when each step helps.\nThe outer trainer works backward from the combined penalties to see how the optimizer’s earlier steps affected them and then updates its rule weights.",
      figure:{
        label:'Length of the toy practice run',min:1,max:4,step:1,value:3,h:216,
        alt:'A practice trajectory accumulates several picture losses into a grade for the optimizer.',
        draw(v,g){
          const losses=[2,1.125,.633,.356],sum=losses.slice(0,v).reduce((a,b)=>a+b,0);
          let svg=g.text(320,31,'Add losses along the practice path',24);
          losses.forEach((n,i)=>{
            const x=40+i*147,c=i<v?'#6746ce':'#b0a4c7';
            svg+=g.rect(x,62,122,68,i<v?'#e6ddff':'#f6f3fa',9)+g.text(x+61,103,n.toFixed(3),24,c);
          });
          return svg+g.text(320,189,'Optimizer’s practice loss: '+sum.toFixed(3),24,'#00796e');
        },
        readout(v){return v===1?'The initial loss counts in this toy grade.':'The first '+v+' pictured losses count in this toy grade.';},
        note:"Invented trajectory with rounded display values. Equation 3 uses the unrounded losses and the chosen step weights."
      },
      aside:{title:'Which numbers change at each level?',formula:'θₜ₊₁ = θₜ + Δₜ     L(φ) = E[Σₜ wₜ f(θₜ)]',body:"θ denotes the optimizee parameters and φ the optimizer weights. The update Δ depends on the current gradient and state. The outer loss sums losses along the steps and averages over practice tasks.",ref:'Equations 2–3'},
      after:"After this outer training, freeze the learned rule. The target parameters and their separate optimizer memories still change during use."
    },
    {
      heading:"Where did the learned steps transfer?",
      text:"Figure 4 shows improvement over tuned baselines on held-out problems of the training type. Figure 5 uses a learned MNIST optimizer on modified networks. Replacing sigmoid units with ReLUs makes transfer difficult. In image styling, the rule transfers to another style and to images with twice the width and height. The latter has four times as many adjustable pixel-channel values at the same channel count.\nThe rule shares weights across those coordinates. It still needs to run and store a memory at each one.",
      figure:{
        label:'Image styling condition',min:1,max:2,step:1,value:2,h:211,
        alt:'The tested image size doubles along each edge and contains four times as many pixel-channel values.',
        draw(v,g){
          const x= v===1?136:90,y=v===1?57:48,n=v===1?4:8,cell=v===1?22:14;
          let svg=g.text(418,32,v===1?'Practiced resolution':'Test resolution',24);
          for(let i=0;i<n;i++)for(let j=0;j<n;j++)svg+=g.rect(x+i*cell,y+j*cell,cell-2,cell-2,(i+j)%3===0?'#00796e':'#aaa0eb',2);
          return svg+g.text(419,91,v===1?'64 × 64 × 3':'128 × 128 × 3',28,'#6746ce')
            +g.text(420,143,v===1?'12,288 settings':'49,152 settings',24)+g.text(320,199,'A separate update state for each setting',22);
        },
        readout(v){return v===1?'The optimizer trained at 64 by 64 pixels.':'The tested image has four times as many editable channel values.';},
        note:"Figure 8 and §3.4 image settings. The diagram compares editable grid sizes rather than measured visual quality."
      }
    }
  ],
  takeaway:"One learned adjustment rule keeps separate memories for different numbers. It can propose different steps when those numbers have different histories.",
  check:{question:"Two weights have current gradient −2. One has had that sign for ten steps and the other just reversed. How might the trained rule give distinct updates even though no optimizer weights change?",answer:"It reads the distinct recurrent state for each coordinate. That history can alter the output update under the same learned weights and current gradient. Only the coordinate’s own setting and memory are advanced during the call."}
};
