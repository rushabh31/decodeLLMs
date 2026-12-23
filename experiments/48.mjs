export default {
  heading:"Which written mistakes pass the answer filter?",
  text:"Compare three versions of the 27 + 36 exercise. First read the ones and tens steps, and say which ones give a valid calculation. Then reveal which examples pass the last-number check. One reply ends in 63 without earning it through its working.",
  figure:{
    label:'Rationale sample',min:1,max:3,step:1,value:2,h:266,
    alt:"The gate checks the stated final number rather than multiplying grades over the steps.",
    note:"These authored traces illustrate the answer filter. They are not measured model outputs.",
    draw(v,g){
      const ones=['7 + 6 = 13','7 + 6 = 12','7 + 6 = 13'][v-1], tens=['2 + 3 + 1 = 6','2 + 3 = 5','2 + 3 = 5'][v-1];
      const n=[63,63,53][v-1], ok=n===63, ink=ok?'#00796e':'#ba3863';
      return g.text(320,31,'Invented rationale and answer',24)
        +g.tag(152,88,ones,v===2?'#ffdeeb':'#dceaff',v===2?'#ba3863':'#235cb4',210)+g.tag(469,88,tens,v===1?'#e6ddff':'#ffdeeb',v===1?'#6141c8':'#ba3863',240)
        +g.arrow(152,121,269,157,'#235cb4',3)+g.arrow(469,121,370,157,'#6141c8',3)
        +g.rect(203,161,234,57,ok?'#c8f2e6':'#ffdeeb',10)+g.text(320,197,'Returns '+n,26,ink)
        +g.text(320,255,ok?'Keep. Answer matches 63':'Reject. Answer differs from 63',24,ink);
    },
    readout(v){return ['Correct working and correct answer. This trace passes.','The working is faulty, but the claimed answer is 63. This trace still passes.','The trace drops the carry and returns 53, so it fails.'][v-1];}
  },
  after:"Two correct endings can hide different working. The toy filter accepts a lucky ending here, which shows why its result cannot stand in for checking each step."
};
