export default {
  heading:'Try carrying a gate code past filler',
  text:"Start our toy state at 7 for gate B7. Each filler token contributes zero. Compare a fixed update that keeps 80% of the old state with one that recognizes filler and keeps 98%.\n\nBefore increasing the filler count, notice that the two updates begin with the same gate state and get the same zero input. Only the retained fraction changes. Each additional filler token multiplies whatever state is left, so the two bars should pull steadily apart as you continue.",
  figure:{
    label:'Filler tokens read',alt:'The fixed-update bar shrinks faster than the selective-update bar as more filler tokens pass.',note:'Toy scalar retentions illustrate the selective recurrence. The paper’s learned state has many entries.',
    min:0,max:8,step:2,value:4,h:236,
    draw(v,{text,rect}){
      let art=text(320,29,'Stored gate feature began at 7',26);
      for(const [i,[label,retention,ink]] of [['Keep 80%',.8,'#235cb4'],['Keep 98%',.98,'#00796e']].entries()){
        const n=7*retention**v,y=64+i*67;
        art+=text(28,y+23,label,23,ink,650,'start')+rect(173,y,361,28,'#f2edf7',7)+rect(173,y,361*n/7,28,ink,7)+text(590,y+23,n.toFixed(2),24,ink);
      }
      return art+text(320,213,v+' filler '+(v===1?'token':'tokens')+' seen',24);
    },
    readout(v){return 'After '+v+' filler tokens, fixed retention leaves '+(7*.8**v).toFixed(2)+' and selective retention leaves '+(7*.98**v).toFixed(2)+'.';}
  },
  after:"Near-one retention preserves the clue through filler. If the announcement names a new gate, the learned update can change direction and write new information.\n\nAt four tokens, the 80% rule retains 0.8 multiplied by itself four times, about 41% of the original gate feature. The 98% rule retains about 92%. When a genuine new gate arrives, higher retention may be a disadvantage. The model needs a way to make enough room for the corrected information."
};
