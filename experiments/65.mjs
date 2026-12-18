export default {
  heading:'Try checking a patch for two kinds of failure',
  text:"Move between four invented patch candidates for a temperature converter. There are two tests for the reported bug and three tests that worked before. A candidate resolves the issue only when it passes both groups.\nBefore moving to the next candidate, decide what its green cells actually establish. In the first row they establish a fix for the reported examples. In the second row they establish that selected old behavior still passes its tests.",
  figure:{
    label:'Patch candidate',min:1,max:4,step:1,value:3,h:236,
    alt:'Two rows of test cells switch between a green tick and a red cross for each patch.',
    note:'SWE-bench holds regression tests alongside issue-specific tests when judging a submitted change.',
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
  after:"Candidate 3 illustrates why the reported bug alone is an incomplete check. Candidate 4 passes every test in the evaluation, with behavior outside those tests still unmeasured.\nCompare patches two and three. One leaves part of the bug and the other adds a regression. Those are different reasons to try another edit. The last candidate meets both sets of conditions, even though the diagram does not disclose how its code was written."
};
