export default {
  heading:"How do the factor shapes make a small update?",
  text:"A large correction has a thousand rows and a thousand columns. Make it from two smaller tables that meet in the middle. The rank sets the first table’s number of columns and the second table’s number of rows. Double it. The large result stays the same shape, so count how many more settings the small tables need.",
  figure:{
    label:'Correction rank',min:1,max:16,step:1,value:8,h:270,
    alt:"The common inner dimension grows while the full-sized update stays the same shape.",
    note:"Only trainable factor parameters for the toy matrix are counted. The frozen matrix and working tensors have separate costs.",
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
  after:"Doubling the middle size doubles the number of learned values in both small tables. The resulting correction still has a thousand rows and a thousand columns. Saving fewer numbers describes the training method, not every cost of running it."
};
