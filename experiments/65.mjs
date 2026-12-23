export default {
  heading:"Which candidate fixes the chart and keeps old behavior?",
  text:"Inspect four invented patches for the chart library. The first row gives two tests that fail before the empty-data fix. The second row gives three normal charts that originally work. Move through the candidates and find one that makes all five checks pass.",
  figure:{
    label:'Patch candidate',min:1,max:4,step:1,value:3,h:236,
    alt:"The two rows track issue-specific repairs and regressions in the prior behavior.",
    note:"These chart examples are made up. The real test checks for both a fix and any damage to working features.",
    draw(v,g){
      const rows=[[[0,0],[1,1,1]],[[1,0],[1,1,1]],[[1,1],[1,0,1]],[[1,1],[1,1,1]]][v-1];
      let svg=g.text(320,31,'Candidate '+v,26);
      rows.forEach((tests,i)=>{
        const y=62+i*79;
        svg+=g.text(45,y+36,i?'Previously passing':'Originally failing',23,'#202238',600,'start');
        tests.forEach((valid,j)=>{
          const x=277+j*108;
          svg+=g.rect(x,y,85,55,valid?'#c7eee3':'#ffdbdd',10)+g.text(x+42,y+38,valid?'✓':'×',30,valid?'#166956':'#a63c54');
          if(valid) svg+=g.circle(x+70,y+12,4,'#166956');
        });
      });
      return svg;
    },
    readout(v){
      return ['Candidate 1 preserves old behavior and fixes neither failing test.','Candidate 2 fixes one of the two failing tests and preserves old behavior.','Candidate 3 fixes both failing tests but breaks an existing behavior.','Candidate 4 passes all five tests and resolves this toy issue.'][v-1];
    }
  },
  after:"One edit fixes both empty charts but breaks a chart that used to work. The fourth edit passes both groups of checks."
};
