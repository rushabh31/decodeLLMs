export default [
  {
    section:1,refs:[['1',2]],label:'Step of the optimization loop',min:1,max:3,step:1,value:2,h:217,
    alt:'A gradient from the current picture enters the learned optimizer and its proposed update changes the picture.',
    draw(v,g){
      const a=['Gradient','Update rule','New picture'];
      let svg=g.text(320,31,a[v-1],25);
      for(let i=0;i<3;i++){
        const x=29+i*204,c=i===v-1?'#00796e':'#6746ce';
        svg+=g.rect(x,65,173,74,i===v-1?'#c8f2e6':'#e6ddff',10)+g.text(x+86,108,a[i],23,c);
        if(i<2)svg+=g.flow(x+178,101,x+198,101);
      }
      return svg+g.path('M523 150v37H116v-37','#a799c9',2);
    },
    readout(v){return ['Read the loss gradient at the current settings.','The optimizer combines the gradient with its private state.','Add the proposed update and evaluate the new picture.'][v-1];},
    note:'Adaptation of Figure 1. The update rule receives gradients while the optimizee supplies the objective.'
  },
  {
    section:2,refs:[['2',4]],label:'Outer gradient begins at step',min:1,max:3,step:1,value:3,h:235,
    alt:'A highlighted loss sends credit backward through optimizee states and the optimizer, while dashed paths through gradients are omitted.',
    draw(v,g){
      let svg=g.text(320,30,'Losses grade the optimizer’s steps',24);
      for(let i=0;i<3;i++){
        const x=101+i*216;
        svg+=g.rect(x-63,50,126,40,i===v-1?'#c8f2e6':'#eee8ff',7)+g.text(x,77,'Loss '+(i+1),22)
          +g.circle(x,127,14,'#285db5')+g.circle(x,178,14,'#6746ce')
          +g.line(x,90,x,113,'#285db5',2)+g.path('M'+(x-8)+' 142l4 5m3 4 4 5m3 4 4 5','#ba3863',2);
        if(i<v-1)svg+=g.flow(x+201,178,x+18,178,'#00796e');
      }
      return svg+g.text(324,223,'Trace backward through the update rule',22);
    },
    readout(v){return 'The loss at step '+v+' can credit earlier updates without differentiating through fresh gradient inputs.';},
    note:'Original redraw of Figure 2’s differentiation choices. The red dashed marks indicate the derivative path dropped by the paper.'
  },
  {
    section:3,refs:[['3',4]],label:'Coordinate to follow',min:1,max:3,step:1,value:2,h:235,
    alt:'Each weight’s own gradient and state enters a copy of the same learned update rule.',
    draw(v,g){
      let svg=g.text(320,30,'Independent states, shared update weights',24);
      for(let i=0;i<3;i++){
        const y=63+i*51,c=v===i+1?'#00796e':'#6746ce';
        svg+=g.tag(107,y,'Weight '+(i+1),'#dceaff','#285db5',139,37,22)+g.flow(187,y,231,y,c)
          +g.tag(319,y,v===i+1?'State '+(i+1)+' + LSTM':'Shared LSTM','#e6ddff',c,168,41,22)
          +g.flow(413,y,460,y,c)+g.tag(540,y,'Update '+(i+1),'#c8f2e6',c,135,38,22);
      }
      return svg+g.text(320,215,'Coordinates can move by different amounts',22);
    },
    readout(v){return 'Coordinate '+v+' keeps a separate gradient history while using the same learned rule.';},
    note:'Original adaptation of Figure 3. Replicas share learned parameters, rather than hidden state.'
  },
  {
    section:4,refs:[['4',5],['5',6],['6',6],['7',7]],label:'Generalization test',min:1,max:7,step:1,value:3,h:207,
    alt:'Seven study settings show how the test optimizee changes relative to the learned optimizer’s practice condition.',
    draw(v,g){
      const conditions=[['Quadratic','Fresh target'],['MNIST','Same architecture'],['MNIST','More hidden units'],['MNIST','Two narrow layers'],['MNIST','ReLU activations'],['CIFAR-10','Same label set'],['CIFAR subset','Different labels']];
      const [name,setting]=conditions[v-1];
      let svg=g.text(321,28,name,25)+g.rect(29,57,236,74,'#e6ddff',11)+g.text(147,103,'Learned update rule',23,'#4935a0')+g.flow(278,94,350,94)
        +g.rect(365,57,241,74,v===5?'#ffdeeb':'#c8f2e6',11)+g.text(485,103,setting,22,v===5?'#ba3863':'#00796e');
      return svg+g.text(320,183,v===5?'The activation change was difficult':'Evaluate on a new optimization problem',22);
    },
    readout(v){return ['Same family, freshly sampled quadratic.','Compare loss as the base network trains.','Increase width from the 20-unit optimizee.','Use two narrow sigmoid layers.','Replace sigmoids with ReLUs, a harder transfer.','Use separate update weights for convolutional and fully connected parameters.','Apply a learned rule on a different subset of labels.'][v-1];},
    note:'Original comparison of the test conditions in Figures 4–7. The cards do not encode measured scores; the source panels plot losses and include more baselines.'
  },
  {
    section:5,refs:[['8',8],['9',8]],label:'Styling test condition',min:1,max:3,step:1,value:2,h:223,
    alt:'Switch the toy image from the training size and style to a larger grid or a different style.',
    draw(v,g){
      const n=v===1?5:10,cell=v===1?24:12;
      let svg=g.text(321,27,['Training size and style','Larger image, same style','Larger image, new style'][v-1],24);
      for(let i=0;i<n;i++)for(let j=0;j<n;j++)svg+=g.rect(145+i*cell,50+j*cell,cell-2,cell-2,(i+j)%3===0?(v===3?'#ba3863':'#00796e'):'#cabcfa',2);
      return svg+g.flow(296,101,386,101)+g.tag(488,102,v===1?'64 × 64':'128 × 128','#e6ddff','#4935a0',167,53,25)+g.text(321,209,'Compare the loss trace and the output image',22);
    },
    readout(v){return v===1?'The rule trained with one style and 64-pixel images.':'The optimizer is frozen while the test changes its input problem.';},
    note:'Schematic of the setup behind Figure 8’s loss curves and Figure 9’s qualitative images. The tiles are original abstractions, not paper outputs.'
  },
  {
    section:5,refs:[['10',11],['11',13],['12',14],['13',15]],label:'Current gradient in toy probe',min:-4,max:4,step:1,value:2,h:218,
    alt:'At a fixed history, change the observed gradient and see linear and saturating illustrative update rules propose different corrections.',
    draw(v,g){
      const x=n=>318+50*n,y=n=>110-29*n, learned=n=>-Math.tanh(n)*1.6;
      return g.text(320,26,'Hold the gradient history fixed',24)+g.line(105,110,530,110,'#9b8cb8',2)+g.line(318,50,318,171,'#9b8cb8',2)
        +g.path('M118 52L518 168','#285db5',3)+g.path('M118 64Q252 64 318 110T518 156','#6746ce',4)
        +g.circle(x(v),y(-v*.5),8,'#285db5')+g.circle(x(v),y(learned(v)),8,'#6746ce')
        +g.text(320,202,'Current gradient →',22);
    },
    readout(v){return 'At gradient '+v+', the toy rules propose different signed steps.';},
    note:'Toy update curves inspired by Figures 10–13. The authors vary the present gradient while fixing a coordinate’s history; observed response shapes differ over steps and coordinates.'
  },
  {
    section:6,refs:[['14',16],['15',17]],label:'External memory operation',min:1,max:2,step:1,value:2,h:210,
    alt:'Select either a matrix-vector read or a rank-one write into shared optimizer memory.',
    draw(v,g){
      const read=v===1;
      const cells=read?g.line(276,70,276,120,'#285db5',4):g.rect(279,66,80,58,'none',5,'#00796e',3);
      return g.text(320,28,read?'Read from matrix memory':'Write a rank-one correction',25)
        +g.tag(108,96,read?'Read vector':'Two write vectors','#e6ddff','#4935a0',179,46,22)+g.flow(204,96,253,96)
        +g.rect(269,58,102,76,'#dceaff',8)+cells+g.text(320,103,read?'M r':'a bᵀ',25,'#285db5')+g.flow(381,96,430,96)
        +g.tag(520,96,read?'Feed to next step':'Add to memory','#c8f2e6','#00796e',170,46,22)
        +g.text(320,192,read?'The result can depend on several coordinates':'The write can create off-diagonal entries',22);
    },
    readout(v){return v===1?'Multiply memory by a read vector and return the result to the controller.':'Add an outer product to the memory matrix.';},
    note:'Original adaptation of Appendix E Figures 14–15. Learned vectors determine the read and write; the matrix structure enables exchange across coordinates.'
  },
  {
    section:2,refs:[],label:'Paths included in outer differentiation',min:1,max:2,step:1,value:2,h:282,
    alt:'A two-step toy optimizer has the same forward states under two differentiation rules. Dropping a dependence through the second gradient changes the outer derivative.',
    note:'Toy fixed-rate rule replacing the LSTM. Both passes use a rate of 0.25 and loss (θ − 2)² ÷ 2. The reported numbers differentiate the final setting with respect to that rate, before multiplying by the slope of the outer loss.',
    draw:(v,g)=>{
      const {text,rect,path,arrow}=g;
      const full=v===1,gray='#a09aaf',violet='#6141c8';
      return text(320,29,'Same forward settings in both modes',24)
        +rect(45,57,152,56,'#dceaff',8)+text(121,92,'θ₀ = 0',23,'#235cb4')+arrow(199,84,238,84,violet)
        +rect(244,57,152,56,'#e6ddff',8)+text(320,92,'θ₁ = 0.50',23,violet)+arrow(399,84,438,84,violet)
        +rect(444,57,152,56,'#c8f2e6',8)+text(520,92,'θ₂ = 0.875',23,'#00796e')
        +path('M320 113V146Q320 165 341 165H501Q520 165 520 144V113',full?violet:gray,full?5:2)
        +arrow(520,144,520,117,full?violet:gray,full?5:2)
        +rect(61,208,518,48,'#f6f5fb',8)+text(320,240,'Final-setting derivative: '+(full?'3.0':'3.5'),24,violet)
        +text(320,196,full?'Include how θ₁ changes the next slope.':'Treat the next slope as a fixed input.',22);
    },
    readout:v=>v===1?'Full derivative: the direct terms 2 and 1.5 gain a −0.5 correction through the second slope. Result 3.0.':'Detached slope: keep the direct terms 2 and 1.5. Result 3.5. The forward calculation still uses both gradients.'
  }
];
