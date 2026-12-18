export default {
  heading:'Try giving evidence support a higher weight',
  text:'Two made-up ferry replies start with generation scores 0.70 and 0.40. The ordinary-schedule draft has support 0.10 and the holiday-schedule draft has support 0.90. Hold relevance and utility equal. Raise the weight on support until the selected branch flips.\nThe ordinary timetable starts with a 0.30 advantage in generation score. The holiday timetable has an advantage of 0.80 in support score. At each step, multiply that support advantage by the selected weight and compare it with the original gap. Inspect the taller bar before checking the selected answer.',
  figure:{
    label:'Support weight × 0.2',min:0,max:5,step:1,value:2,h:257,
    alt:'The holiday answer’s combined score overtakes the ordinary answer as the support weight grows.',
    note:'The sliders illustrate the weighted support term in the decoding score. The values are teaching numbers rather than learned probabilities.',
    draw(v,g){
      const w=v*.2, scores=[.7+w*.1,.4+w*.9], base=[.7,.4], names=['Normal day','Holiday'], color=['#235cb4','#6141c8'];
      let svg=g.text(320,30,'Generation score plus weighted support',24);
      scores.forEach((s,i)=>{
        const y=63+i*69;
        svg+=g.text(152,y+27,names[i],22,color[i],600,'end')
          +g.rect(166,y,270*base[i],40,'#dceaff',6)+g.rect(166+270*base[i],y,270*(s-base[i]),40,color[i],5)
          +g.text(538,y+27,s.toFixed(2),25,color[i]);
      });
      return svg+g.text(320,242,scores[0]>scores[1]?'Choose the normal schedule draft':'Choose the holiday schedule draft',23,'#00796e');
    },
    readout(v){const w=v*.2,a=.7+w*.1,b=.4+w*.9;return 'Weight '+w.toFixed(1)+' gives scores '+a.toFixed(2)+' and '+b.toFixed(2)+'. The '+(a>b?'normal-day':'holiday')+' candidate wins.';}
  },
  after:'At weight 0.4, the holiday reply scores 0.76 and the ordinary one scores 0.74. The change comes from decoding priorities over the same two candidates.\nAt a weight of zero, the score ignores the support ratings and picks the more probable draft. Crossing to the holiday branch changes selection without regenerating either sentence or modifying learned weights. It also shows why a poor support rating can matter more as its weight rises.'
};
