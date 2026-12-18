export default {
  heading:'Try adding clutter to a useful retrieved note',
  text:'The note “Ramp opens at nine” stays in the retrieved context. Add up to four unrelated notes. Assume only the opening time is useful and the answer repeats it exactly. Which quality score moves?\nStart with zero unrelated notes. The hours sentence alone is useful and supports the answer. Add two unrelated notes and count one useful sentence out of three. The ratio changes even though the assistant still gives the same supported time.',
  figure:{
    label:'Unrelated notes',min:0,max:4,step:1,value:2,h:252,
    alt:'A single useful note stays fixed while additional irrelevant notes lower the context relevance fraction.',
    note:'The toy treats each note as one sentence. Real context relevance depends on the evaluator’s sentence selection.',
    draw(v,g){
      let svg=g.text(320,29,'Retrieved context sent to the answer model',24);
      for(let i=0;i<=4;i++){
        const x=66+i*121, active=i<=v;
        svg+=g.rect(x-49,56,98,55,i===0?'#c8f2e6':active?'#ffdeeb':'#f6f5fb',8)
          +g.text(x,91,i===0?'Hours':active?['','River','Sale','Roof','Bus'][i]:'·',22,i===0?'#00796e':active?'#ba3863':'#61667a');
      }
      return svg+g.rect(66,139,508,37,'#f6f5fb',6)+g.rect(66,139,508/(v+1),37,'#00796e',6)
        +g.text(320,211,'Context relevance = 1 ÷ '+(v+1),25,'#00796e')
        +g.text(320,242,'Answer remains supported',22);
    },
    readout(v){return 'One useful note of '+(v+1)+' retrieved gives context relevance '+(1/(v+1)).toFixed(2)+'. The answer’s faithfulness stays 1.00.';}
  },
  after:'A relevant and faithful answer can coexist with an unfocused retriever. The separate scores tell you which part of this toy pipeline moved.\nRemoving junk is helpful when it makes the context smaller and easier to read. A high focus score does not tell you whether the search found every piece of information a complicated question needs. If the user also asks which entrance has the ramp, you still have to retrieve the entrance detail.'
};
