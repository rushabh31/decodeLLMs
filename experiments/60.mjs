export default {
  heading:"When does the holiday timetable win?",
  text:"Now judge both replies against the holiday page alone. The writer favors the ordinary time by 0.70 to 0.40. The evidence favors the holiday time by 0.90 to 0.10. A weight tells us how much of each evidence score to add. Try 0.4, the second increment.",
  figure:{
    label:'Support weight × 0.2',min:0,max:5,step:1,value:2,h:257,
    alt:"A stronger support contribution eventually makes the holiday reply overtake the more likely ordinary reply.",
    note:"These scores are invented. Only the importance of supporting evidence changes.",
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
  after:"At 0.4 the ordinary time earns 0.70 + 0.04 = 0.74. The holiday time earns 0.40 + 0.36 = 0.76. Giving more credit for evidence changes which reply wins."
};
