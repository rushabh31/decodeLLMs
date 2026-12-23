export default [
  {
    section:1,refs:[['1',3]],label:'Episode split',min:1,max:3,step:1,value:1,h:217,
    alt:'Training, validation and test episodes draw distinct parent classes, and each supplies support and query items.',
    draw(v,g){
      const label=['Meta-training','Meta-validation','Meta-test'][v-1], pal=['#6746ce','#285db5','#00796e'];
      let svg=g.text(320,28,label+' episode',25);
      for(let i=0;i<5;i++){
        const x=72+i*92,c=pal[(i+v)%3];
        svg+=g.circle(x,81,19,v===i+1?'#eee8ff':'#f4f0fa',c,2)+g.text(x,88,String(i+1),22,c);
        svg+=g.rect(x-16,133,32,31,'#c8f2e6',6)+g.text(x,155,String(i+1),20,'#00796e');
      }
      return svg+g.text(539,87,'Support',22,'#285db5')+g.text(539,155,'Query',22,'#00796e')+g.text(320,203,'Five local labels, different classes per split',22);
    },
    readout(v){return ['Train the optimizer on sampled episodes.','Evaluate choices of optimizer settings on validation classes.','Keep the optimizer frozen on held-out classes.'][v-1];},
    note:"Figure 1 redrawn. Episode labels are local to the current classes, and the classes themselves come from disjoint training, validation and test lists."
  },
  {
    section:2,refs:[],label:'Input gate strength (%)',min:0,max:100,step:5,value:50,h:212,
    alt:'Change the gradient gate while the portion of the previous weight retained stays fixed.',
    draw(v,g){
      const n=.6*v/100;
      return g.text(320,30,'Previous weight: 0.8 · keep 75%',24)+g.rect(74,61,236,41,'#6746ce',7)
        +g.rect(310,61,393*n,41,'#00796e',7)+g.text(151,142,'Retained 0.60',23,'#6746ce')
        +g.text(472,142,'Add '+n.toFixed(2),23,'#00796e')+g.text(320,197,'New weight '+(.6+n).toFixed(2),24);
    },
    readout(v){return 'The input gate scales the correction from a negative gradient of −0.6.';},
    note:"Invented one-coordinate update for Equations 1–2. Change the input gate to scale the negative-gradient term independently of what the retention gate keeps."
  },
  {
    section:3,refs:[['2',5]],label:'Episode pass',min:1,max:3,step:1,value:3,h:217,
    alt:'Trace the path from the learner’s support gradient to an update, then trace the outer loss back through adapted weights.',
    draw(v,g){
      const labels=['Support loss','Update the weights','Query loss'];
      let svg=g.text(320,29,labels[v-1],25);
      for(let i=0;i<3;i++){
        const x=25+205*i;
        svg+=g.rect(x,65,184,64,i===v-1?'#c8f2e6':'#e6ddff',9)+g.text(x+92,105,labels[i],21,i===v-1?'#00796e':'#4935a0');
        if(i<2)svg+=g.flow(x+184,98,x+205,98);
      }
      if(v===3)svg+=g.flow(538,162,139,162,'#00796e');
      return svg+g.text(320,203,v===3?'Backpropagate to the update rule':'Run the learner on the current examples',22);
    },
    readout(v){return ['Obtain loss and gradient from support photos.','The optimizer updates the learner cell.','The held-out loss trains recurrent steps and the initialization.'][v-1];},
    note:"Figure 2. The support step computes the gradients for adaptation. The query step scores the adapted learner and sends an outer training signal through the updates."
  },
  {
    section:4,refs:[],label:'Normalization stage',min:1,max:3,step:1,value:2,h:202,
    alt:'Running averages from a toy support batch carry to its own query, then are cleared before the next episode.',
    draw(v,g){
      let svg=g.text(320,27,['Collect support statistics','Use this episode’s average','Reset for next episode'][v-1],24);
      for(let i=0;i<3;i++){
        const x=52+i*190,c=i<v?'#00796e':'#6746ce';
        svg+=g.rect(x,63,155,57,i<v?'#c8f2e6':'#e6ddff',8)+g.text(x+77,98,['Support','Query','Next task'][i],22,c);
        if(i<2)svg+=g.flow(x+159,94,x+187,94,c);
      }
      return svg+g.text(320,180,['Average builds toward 0.7','Use 0.7 without using query labels','Discard the old average'][v-1],24);
    },
    readout(v){return ['Learn statistics on the episode’s labeled support batches.','Apply the within-episode statistics to query images.','Reset before processing a different task.'][v-1];},
    note:"Invented running means illustrating §3.4. The current episode’s support images determine the statistics used when scoring its queries."
  },
  {
    section:5,refs:[],label:'Examples per class setting',min:1,max:2,step:1,value:2,h:230,
    alt:'Compare held-out accuracy for three methods at one or five support examples per class.',
    draw(v,g){
      const scores=v===1?[28.86,43.56,43.44]:[49.79,55.31,60.60];
      let svg=g.text(320,29,v===1?'Five-way, one-shot':'Five-way, five-shot',25);
      ['Fine-tune','Matching FCE','Meta-LSTM'].forEach((s,i)=>{
        const y=54+i*52,c=i===2?'#00796e':'#6746ce';
        svg+=g.text(165,y+22,s,21,c,600,'end')+g.rect(184,y,6*scores[i],29,c,6)+g.text(619,y+22,scores[i].toFixed(2)+'%',22,c,650,'end');
      });
      return svg;
    },
    readout(v){return v===1?'The one-shot matching and LSTM confidence intervals overlap.':'The meta-learner leads these five-shot results.';},
    note:"Exact selected Table 1 estimates. Confidence intervals and the separate training settings matter to the one-shot and five-shot comparison."
  },
  {
    section:6,refs:[['3',9]],label:'Gate and shot setting',min:1,max:4,step:1,value:2,h:224,
    alt:'Four schematic sets of gate traces show relatively similar retention and more varied gradient gate patterns.',
    draw(v,g){
      const names=['One-shot · retention','One-shot · gradient gate','Five-shot · retention','Five-shot · gradient gate'];
      const points=[[[65,69,71,73,74],[63,66,68,70,71],[67,68,70,71,73]],[[28,65,36,76,47],[65,31,57,19,35],[43,73,53,46,66]],[[58,63,65,66,67],[60,66,69,70,72],[59,62,64,67,69]],[[21,42,63,38,46],[53,46,32,51,58],[38,60,39,77,60]]][v-1];
      let svg=g.text(318,28,names[v-1],24)+g.line(69,169,572,169,'#a79ab9',2)+g.line(69,169,69,52,'#a79ab9',2);
      points.forEach((row,i)=>svg+=g.path(row.map((q,j)=>(j?'L':'M')+(80+117*j)+' '+(167-q*1.35)).join(' '),['#285db5','#6741c8','#00796e'][i],3.5));
      return svg+g.text(320,207,'Successive learner updates →',22);
    },
    readout(v){return v%2?'Retention traces can look similar across settings.':'The strength of the gradient update can vary with the task history.';},
    note:"Invented traces illustrate the four Figure 3 panels. The paper plots selected coordinates and uses ten displayed updates for the one-shot trajectories."
  },
  {
    section:4,refs:[],label:'Mean used to normalize the query',min:1,max:2,step:1,value:2,h:272,
    alt:'The same query feature is farther above the old episode’s mean than above the current support mean, so its normalized value changes.',
    note:'Toy feature activation 0.9 and standard deviation 0.2, ignoring the small denominator constant and the affine scale and bias. During meta-testing the paper builds held-out statistics from current support images.',
    draw:(v,g)=>{
      const {text,line,circle,arrow,rect}=g;
      const mean=v===1?.1:.7,x=n=>79+482*n,ink=v===1?'#ba3863':'#00796e',dist=(.9-mean)/.2;
      let svg=text(320,31,'Same query activation: 0.9',24)
        +line(x(0),114,x(1),114,'#a09aaf',2)
        +circle(x(mean),114,13,ink,'white',3)+circle(x(.9),114,13,'#235cb4','white',3)
        +arrow(x(mean),82,x(.9),82,ink,4)+text(x(mean),155,mean.toFixed(1),22,ink)
        +text(x(.9),155,'0.9',22,'#235cb4')
        +rect(131,182,376,44,'#f6f5fb',7)+rect(131,182,94*dist,44,v===1?'#ffdeeb':'#c8f2e6',7)
        +text(320,255,'Normalized query: +'+dist.toFixed(1),23,ink);
      return svg;
    },
    readout:v=>v===1?'Old mean 0.1: (0.9 − 0.1) ÷ 0.2 = +4. This leaks the old episode into a new prediction.':'Current mean 0.7: (0.9 − 0.7) ÷ 0.2 = +1. The current support set supplies the mean.'
  }
];
