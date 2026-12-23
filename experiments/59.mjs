export default {
  heading:"How can irrelevant notes lower one score while the answer stays right?",
  text:"Keep the supported answer “nine” and its evidence. Add two unrelated sentences to the retrieved context. Now one line out of three is relevant, while nothing has changed about the factual support for nine.",
  figure:{
    label:'Unrelated notes',min:0,max:4,step:1,value:2,h:252,
    alt:"The context relevance bar falls as irrelevant notes join the fixed hours sentence.",
    note:"The experiment assumes only the ramp timing is relevant and the reply contains a single supported claim.",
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
  after:"“Nine” still has proof. The search made the writer read extra material, so only the score for finding focused information drops."
};
