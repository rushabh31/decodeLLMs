export default {
  id:'l2l',title:'Learning to learn by gradient descent by gradient descent',authors:'Marcin Andrychowicz et al.',source:'https://arxiv.org/abs/1606.04474v2',year:2016,
  intro:'A picture looks too dark. A gradient tells you which way to adjust the brightness. Could a second network learn how big each correction should be?',
  sections:[
    {
      heading:'Separate the picture from the rule that edits it',
      text:'Suppose a brightness dial should reach 2 from a starting point of 0. The farther it sits from 2, the larger the **loss**, the number we want to reduce. A **gradient** tells us how the loss changes if we move the dial slightly. The **optimizer** decides the size and direction of the actual step. The dial setting is what the optimizer changes. The paper calls the thing being optimized, such as a dial or the weights of an image classifier, the **optimizee**.\nRead the horizontal position as the value you can edit and the vertical position as the loss it produces. At brightness zero the loss is high and the gradient is negative, meaning a small increase in brightness lowers the loss. At brightness four the same increase would raise it. Move the marker through two and watch the proposed correction switch direction. The optimizer is the rule behind that arrow, while the dial is the number being changed.',
      figure:{
        label: 'Starting brightness', min: 0, max: 4, step: 0.25, value: 0, h: 276,
        alt: 'The gradient points uphill on a quadratic loss. An illustrative optimizer steps in the opposite direction toward brightness 2.',
        draw: (v,g) => {
          const {text,line,circle,path,arrow,rect}=g;
          const x=n=>80+120*n, y=n=>52+25*(n-2)**2, next=v-.25*(v-2),violet='#6141c8', green='#00796e';
          const points=Array.from({length:41},(_,i)=>(i===0?'M':'L')+x(i/10)+' '+y(i/10)).join(' ');
          let svg=path(points,violet,3)+line(80,189,560,189,'#a59db4',2)
            +circle(x(2),y(2),8,green)+circle(x(v),y(v),11,'#235cb4','#fff',2);
          if(v!==2) svg+=arrow(x(v),174,x(next),174,green,4);
          for(let i=0;i<=4;i++) svg+=text(x(i),222,String(i),21);
          return svg+text(320,254,'Brightness setting',23)+text(320,25,'Target brightness: 2',24,green)
            +rect(x(next)-6,184,12,12,green,3);
        },
        readout: v => 'Gradient '+(v-2).toFixed(2)+'. The example rule changes brightness from '+v.toFixed(2)+' to '+(v-.25*(v-2)).toFixed(2)+'.',
        note: 'Toy loss (brightness − 2)² ÷ 2. The arrow shows a plain gradient step of size 0.25. The following sections replace the fixed rule with a learned one.'
      }
    },
    {
      heading:'Choose how far to step',
      text:'For our toy dial, loss is one half the squared distance to 2. At 0 the gradient is −2, so increasing the dial reduces loss here. Ordinary gradient descent subtracts the gradient multiplied by a fixed **learning rate**. At rate 0.25, it moves the dial to 0.5 and the loss drops from 2 to 1.125. A step past the target can still help if it leaves the dial closer to 2, and a very large step can make things worse.\nAt a rate of 0.3 the slider proposes a change of −0.3 × (−2) = +0.6. The new distance from the target is 1.4, so the loss becomes half of 1.4 squared, or 0.98. At a rate of one it reaches the target in this one-dimensional toy. At 1.2 it reaches 2.4 and lands on the other side, even though the distance is smaller than at the start.',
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
        note:'Invented quadratic. This slider changes the fixed-rate baseline, with the same starting dial and gradient.'
      }
    },
    {
      heading:'Let recent gradients change the next step',
      text:'The paper puts a recurrent network in the optimizer’s place. It receives the current gradient and a private memory of past steps, then proposes a signed change and updates its memory. A **long short-term memory network**, or LSTM, is a type of recurrent network that can learn which parts of its state to retain. If the dial’s recent gradients kept the same sign, the optimizer could learn to react differently than if the sign just flipped.\nCompare the rows whose latest value is −2. The latest gradient tells the system the same direction in all three cases. The earlier signs convey different histories. A stable sign may suggest that larger steps have been useful; a recent change may indicate an overshoot. A recurrent state is information carried from previous calls. It gives the learned rule a way to respond to those patterns without storing each old gradient as text.',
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
        note:'Invented updates to show why the recurrent state matters. These are not predictions from the authors’ trained network.'
      },
      after:'For a picture with many dials, each one gets its own memory. They all use the same learned rule. The optimizer can react differently to two parameters without fitting a new network for each one.'
    },
    {
      heading:'Train the rule on practice problems',
      text:'Draw a new practice picture or a new toy target. Let the optimizer take several steps, then grade it by the losses along that path. A step that helps early can improve the grade even when two rules finish at the same place. Gradients pass backward through the optimizer’s proposed steps, and an outer optimizer updates the weights of the update rule itself.\nAt two included losses, the displayed practice grade adds 2 and 1.125, giving 3.125. At three it includes another 0.633. For two rules with an equal number of steps, a lower total means the trajectory spent more time nearer the target. Compare like with like. Adding another step usually increases the sum even if the rule improves the dial, so changing the length control is useful for reading the objective and is not itself a comparison of optimizer quality.',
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
        readout(v){return 'The first '+v+' pictured losses count in this toy grade.';},
        note:'The displayed toy losses are rounded, and this drawing sums those displayed values. In Equation 3 the outer objective sums the actual losses.'
      },
      aside:{title:'Which numbers change at each level?',formula:'θₜ₊₁ = θₜ + Δₜ     L(φ) = E[Σₜ wₜ f(θₜ)]',body:'The optimizee parameters are θ. The recurrent optimizer with weights φ gives the signed change Δ. The outer loss sums the optimizee losses, with weights w, over the practice trajectory and averages across practice tasks. The authors use equal step weights.',ref:'Equations 2–3'},
      after:'After training the rule, freeze its weights. Use it on a fresh picture or model. The dial settings and their private memories change as it runs, even while the rule’s learned weights stay fixed.'
    },
    {
      heading:'Try the rule on a problem it did not practice',
      text:'Figure 4 shows a learned rule reducing loss faster than tuned baselines on fresh examples from its training problem family. In Figure 5, a rule trained to tune a small MNIST model could also tune some modified networks. Swapping sigmoid activations for ReLUs was a difficult transfer. In the image-styling experiment, the authors successfully tested a learned rule on a different style and on images whose width and height doubled.\nWidth and height each double, so the grid covers four times as many cells at the same number of color channels. The shared update rule does not have to learn a separate parameter for every new pixel value. It is invoked more times, once at each editable channel, using that channel’s private state. Transfer still needs a good test, because the average gradient pattern or preferred update might differ on another size or style.',
      figure:{
        label:'Image styling condition',min:1,max:2,step:1,value:2,h:211,
        alt:'The tested image size doubles along each edge and contains four times the pixel channels.',
        draw(v,g){
          const x= v===1?136:90,y=v===1?57:48,n=v===1?4:8,cell=v===1?22:14;
          let svg=g.text(418,32,v===1?'Practiced resolution':'Test resolution',24);
          for(let i=0;i<n;i++)for(let j=0;j<n;j++)svg+=g.rect(x+i*cell,y+j*cell,cell-2,cell-2,(i+j)%3===0?'#00796e':'#aaa0eb',2);
          return svg+g.text(419,91,v===1?'64 × 64 × 3':'128 × 128 × 3',28,'#6746ce')
            +g.text(420,143,v===1?'12,288 settings':'49,152 settings',24)+g.text(320,199,'A separate update state for each setting',22);
        },
        readout(v){return v===1?'The optimizer trained at 64 by 64 pixels.':'The tested image has four times as many editable channel values.';},
        note:'Figure 8 and Section 3.4. These grids show pixel-channel counts, rather than paper-generated samples or an accuracy measurement.'
      }
    }
  ],
  takeaway:'A learned optimizer turns gradient history into update steps using a rule trained on related practice problems.',
  check:{question:'Two model weights have the same gradient right now. One has had that sign for ten steps and the other just reversed. Can the learned optimizer move them differently even when it shares the rule?',answer:'Yes. The shared rule takes both the current gradient and each weight’s separate memory. Different memories can produce different signed updates.\nThe latest gradients alone do not fix the step. If the memory of the first coordinate makes the rule interpret its steady sign as continued progress, it may propose a larger move. The recent reversal in the second history can lead to a different response. During actual use, the shared parameters stay fixed while these state histories evolve.'}
};
