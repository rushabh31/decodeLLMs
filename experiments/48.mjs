export default {
  heading:'Try grading an answer-checked rationale',
  text:'The target answer to 27 + 36 is 63. Inspect three invented traces. One has the right answer with faulty working. Predict which traces pass a filter that sees only the final number.\nInspect both cards in each trace. The first contains the ones calculation and the second the tens calculation. Compare the second trace’s stated final number against its written operations. Then look at the green or coral outcome, which follows the final answer alone.',
  figure:{
    label:'Rationale sample',min:1,max:3,step:1,value:2,h:266,
    alt:'Two addition steps appear on cards, and an answer-key gate changes its decision for different samples.',
    note:'This is STaR’s basic answer filter in miniature. A separate rationale verifier would be needed to catch a lucky ending.',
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
  after:'Answer-key supervision gives a useful cheap filter. In the second attempt its scope is visible because it cannot verify the explanation.\nThe second trace returns 63 even though its ones and tens computations do not justify that ending. The third trace visibly drops the carry and is rejected because it returns 53. A strong verification pipeline could check the sum column by column, at a cost beyond consuming the existing answer key.'
};
