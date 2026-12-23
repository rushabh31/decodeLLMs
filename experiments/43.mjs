export default {
  heading:"Can the second-ranked state survive?",
  text:"The toy grader initially likes 11, 3, 4 more than 12, 2, 4. Keep only its first choice and see what you lose. Keep two and look for a way to make the missing factor of two. A wider choice can rescue a branch that was ranked too low.",
  figure:{
    label:'States to keep',min:1,max:3,step:1,value:2,h:265,
    alt:"A larger width retains the solvable branch after the dead end ranked first.",
    note:"The ranking error is invented. The solution (9 + 3) × (4 − 2) uses all original numbers once.",
    draw(v,g){
      const names=['11, 3, 4','12, 2, 4','6, 2, 4'];
      const cols=['#ba3863','#00796e','#235cb4'];
      let svg=g.text(320,29,'Ranked by the model grader',25)+g.circle(320,59,8,'#6141c8');
      names.forEach((name,i)=>{
        const x=109+i*211, active=i<v;
        svg+=g.arrow(320,69,x,122,active?cols[i]:'#a09aaf',active?4:2)
          +g.rect(x-90,132,180,57,active?['#ffdeeb','#c8f2e6','#dceaff'][i]:'#f6f5fb',10)
          +g.text(x,169,name,24,active?cols[i]:'#61667a')+g.text(x,220,active?'Expand':'Pruned',22,active?cols[i]:'#61667a');
      });
      return svg+g.text(320,254,v===1?'The solution branch is gone.':'Twelve × (four − two) = 24',24,v===1?cols[0]:cols[1]);
    },
    readout(v){return ['Only 11, 3, 4 survives. The grader’s best state cannot reach 24.','12, 2, 4 survives and can produce 24.','All three states survive. The solution is retained, and the search has another state to expand.'][v-1];}
  },
  after:"With room for two branches, the promising 12, 2, 4 route survives even though the toy scorer ranked it second. Keeping alternatives buys time to discover which first move really works."
};
