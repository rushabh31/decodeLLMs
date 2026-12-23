export default {
  heading:"When does a greeting outrank an older plan?",
  text:"Add three scores for a saved plan. How closely it matches the question contributes 0.7. Importance adds 0.4. The bonus for being recent starts at 1.0, so the total is 0.7 + 0.4 + 1.0 = 2.1. The bonus falls by 0.2 each step. Compare the sum with a greeting worth 1.4. When does the plan lose its lead?",
  figure:{
    label:'Time steps passed',min:0,max:5,step:1,value:2,h:232,
    alt:"Only the plan’s recency changes, so its total can fall below the greeting’s.",
    note:"Here a memory loses the same number of points each step. The other clues keep their scores.",
    draw(v,g){
      const scores=[2.1-.2*v,1.4];
      let svg=g.text(320,32,'Query: where do we meet?',25);
      ['Meeting plan','New greeting'].forEach((s,i)=>{
        const y=68+i*76;
        svg+=g.text(183,y+31,s,22,'#202238',600,'end')+g.rect(201,y,327,44,'#efecf6',8)
          +g.rect(201,y,139*scores[i],44,i?'#51ab9d':'#8369d9',8)
          +g.text(570,y+31,scores[i].toFixed(1),24);
      });
      return svg;
    },
    readout(v){
      const a=2.1-.2*v;
      return 'At step '+v+', the meeting scores '+a.toFixed(1)+' and the greeting scores 1.4. '+(a>1.4?'The meeting ranks first.':'The greeting ranks first.');
    }
  },
  after:"After three steps the old plan scores 1.5, just ahead of 1.4. One step later it scores 1.3. The greeting now wins even though the old note still exists."
};
