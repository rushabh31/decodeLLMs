export default {
  heading:"How far back can the stronger clue still win?",
  text:"The older clue starts at 4 and the current clue at 2. Charge the older clue half a point for each step back. Move it four steps back. Which clue wins then?",
  figure:{
    label:'Distance in tokens',min:1,max:8,step:1,value:4,h:235,
    alt:"Older attention leads until the adjusted logits tie at distance four, then the near key leads.",
    note:"We compare just two clues to see how distance matters. A model can compare many more.",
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
  after:"Four steps cost 4 × 0.5 = 2 points, so 4 falls to 2. Now the scores tie. The rule called softmax turns scores into shares totaling 100%. Here each gets half."
};
