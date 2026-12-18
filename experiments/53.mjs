export default {
  heading:'Try budgeting the shape of a low-rank update',
  text:'One hypothetical layer has a 1,000 by 1,000 weight matrix. Vary the rank of the correction to see the shape of its two trainable factors. The condensed drawing scales the small internal dimension and keeps the outer dimensions fixed.\nLook at the shared inner dimension of both matrices. At rank one, the correction sends the input through one intermediate coordinate. At rank eight, it sends it through eight. Predict what happens to the trainable number if rank doubles before dragging the control higher.',
  figure:{
    label:'Correction rank',min:1,max:16,step:1,value:8,h:270,
    alt:'Factor matrices grow in their common inner dimension as rank and trainable parameter count increase.',
    note:'These numbers cover a single matrix update. Its dense frozen weights and activation memory remain separate costs.',
    draw(v,g){
      const s=9*v;
      return g.text(320,30,'Two factors for a one-million-entry layer',24)
        +g.rect(168-s/2,65,s,119,'#e6ddff',6,'#6141c8',2)
        +g.rect(381,120-s/2,132,s,'#dceaff',6,'#235cb4',2)
        +g.text(168,217,'1000 × '+v,24,'#6141c8')+g.text(447,217,v+' × 1000',24,'#235cb4')
        +g.text(318,133,'×',28)+g.text(320,255,(2000*v).toLocaleString('en-US')+' trainable entries',23);
    },
    readout(v){return 'Rank '+v+' uses '+(2000*v).toLocaleString('en-US')+' factor entries, '+(v*.2).toFixed(1)+'% of this dense matrix.';}
  },
  after:'Matching an adapter’s parameter count and its effective layer update are different tests. Rank spends those parameters on particular shared directions.\nThe rank counter does not alter either outside dimension. Multiplying the factors still produces a correction with the same height and width as the original weight matrix. What changes is how many shared intermediate directions the small factors can express and how many trainable values describe those directions.'
};
