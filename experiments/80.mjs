export default {
  heading:'Try giving a distant match room to win',
  text:"In this toy ALiBi head, a nearby key has raw score 2 and bias zero. An older key has raw score 4 and loses 0.5 for each step back. Increase the distance and compare their two-way softmax weights.\nAt each position, read the new score for the older key before looking at the percentage bars. The near key stays fixed at two. When the two scores are equal, the two-way attention split is even.",
  figure:{
    label:'Distance in tokens',min:1,max:8,step:1,value:4,h:235,
    alt:'Two attention weight bars trade length as the older key receives a larger distance penalty.',
    note:'Real attention compares every allowed key. Two candidates make the effect of the fixed bias easy to isolate.',
    draw(v,g){
      const old=4-.5*v, w=1/(1+Math.exp(2-old));
      let svg=g.text(320,34,'Older key: 4 − 0.5 × '+v+' = '+old.toFixed(1),25);
      [['Near',1-w,'#aa91e4'],['Older',w,'#60b9ab']].forEach(([name,p,c],i)=>{
        const y=69+i*74;
        svg+=g.text(133,y+34,name,24,'#202238',600,'end')+g.rect(152,y,365,48,'#efedf7',9)
          +g.rect(152,y,365*p,48,c,9)+g.text(562,y+34,Math.round(p*100)+'%',24);
      });
      return svg;
    },
    readout(v){
      const score=4-.5*v,w=100/(1+Math.exp(2-score));
      return 'At distance '+v+', the older key has biased score '+score.toFixed(1)+' and '+w.toFixed(1)+'% attention. '+(score===2?'Both keys get equal weight.':score>2?'The older key still leads.':'The near key now leads.');
    }
  },
  after:"At distance four, the two scores tie. Greater distance tilts the comparison toward the near key, while the stronger raw match can win at shorter distances.\nMoving past the tie at four steps lowers the older score again and gives more weight to the near key. In a longer passage, weights are computed across every visible key, so the values would also depend on the other contenders."
};
