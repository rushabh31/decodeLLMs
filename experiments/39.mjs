export default {
  heading:'Try spending DAPO’s length buffer',
  text:"Suppose a generated math answer remains correct as it gets longer. Add tokens beyond the reported nominal limit of 16,384 and see how the optional length reward changes its score.\n\nThe first dividing shelf counts as the nominal limit of 16,384 generated tokens in the experiment. The variable part extends for 4,096 additional tokens. Predict the penalty after spending a quarter or half of that buffer. In the toy setup the correct answer still earns the same raw correctness score, so all movement in the final bar comes from length.",
  figure:{
    label:'Extra tokens',alt:'The length penalty bar grows as the answer uses more of the 4,096-token buffer.',note:'This uses the reported buffer size and Equation 13, with a toy correctness reward of one.',
    min:0,max:4096,step:1024,value:2048,h:256,
    draw(v,{text,rect,circle,line}){
      const p=v/4096;
      return text(320,31,'Total length · '+String(16384+v)+' tokens',25)+
        rect(56,68,329,30,'#235cb4',6)+rect(385,68,195,30,'#f2edf6',6)+rect(385,68,195*p,30,'#b52e62',6)+
        text(218,132,'Nominal length',23,'#235cb4')+text(483,132,'Soft buffer',23,'#b52e62')+
        text(320,174,'Extra reward −'+p.toFixed(2),25,'#b52e62')+line(78,212,560,212,'#e5ddeb',5)+circle(78+482*(1-p),212,10,'#00796e')+
        text(320,248,'Adjusted reward '+(1-p).toFixed(2),23,'#00796e');
    },
    readout(v){const p=v/4096;return 'The answer uses '+v+' extra tokens, or '+Math.round(100*p)+'% of the buffer. The penalty is '+p.toFixed(2)+' and the adjusted reward is '+(1-p).toFixed(2)+'.';}
  },
  after:"Length changes the reward without changing whether the answer passed the checker. A smooth buffer avoids treating every answer near the boundary as an abrupt failure.\n\nAt 2,048 extra tokens, half the buffer is gone and the adjustment is −0.5. Keeping the correctness reward fixed isolates that term. In a real rollout, shortening the response could also change whether the answer was written clearly enough for the checker to find it."
};
