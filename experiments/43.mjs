export default {
  heading:'Try keeping a second arithmetic branch',
  text:'At one layer of an invented Game of 24 search, the grader ranks three remaining-number states. It puts the dead end 11, 3, 4 ahead of the solvable state 12, 2, 4. Set how many states survive. Can the winning branch reach the next layer?\nThe left path has already used 9 and 2 to make 11. The middle path used 9 and 3 to make 12. Before moving the control, ask which state offers two easy factors of 24. Each position changes how many ranked states get another turn while preserving the grader’s original ordering.',
  figure:{
    label:'States to keep',min:1,max:3,step:1,value:2,h:265,
    alt:'A beam width control retains ranked arithmetic states and reveals the winning branch at width two.',
    note:'The ranking is an invented heuristic error. The expression (9 + 3) × (4 − 2) is a verified solution using the four original numbers.',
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
  after:'At width one the mistake is permanent in this search. Width two spends another expansion to preserve the useful alternative.\nAt width three the third state gets time too. That setting keeps more possibilities alive, and each surviving state can generate its own new candidates. On this particular layer, moving from width two to three adds work without being necessary to preserve the displayed solution.'
};
