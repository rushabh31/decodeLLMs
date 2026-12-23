export default {
  heading:"Which words get marked in the reply?",
  text:"Reveal two picture clues, then the question “Where bike?” These four items are given to the writer. We score the answer “By window.” Loss is a penalty for failing to predict the expected word. Which words add to it?",
  figure:{
    label:'Positions revealed',min:1,max:6,step:1,value:3,h:235,
    alt:"The first four positions are context. The running supervised loss increases as the two assistant targets appear.",
    note:"Here we mark only “By” and “window”. In the study, the model also learned when to end its reply.",
    draw(v,g){
      const tokens=['Image A','Image B','Where','bike?','By','window'];
      const values=[0,0,0,0,.4,1.2];
      let svg=g.text(320,32,'Ordered training input',26);
      tokens.forEach((s,i)=>{
        const x=64+i*102, known=i<v, target=i>=4;
        svg+=g.tag(x,86,known?s:'…',known?(target?'#ffe5ac':'#e0d4fc'):'#efedf5','#4935a0',94,53,20);
        if(known&&target) svg+=g.arrow(x,115,x,139,'#ad6218',3);
      });
      const total=values.slice(0,v).reduce((a,b)=>a+b,0);
      return svg+g.rect(41,153,558,47,'#f2edf6',9)+g.rect(41,153,340*total,47,'#f4bd63',9)
        +g.text(320,185,'Loss sum: '+total.toFixed(1),24);
    },
    readout(v){
      const sum=v<=4?0:v===5?.4:1.6;
      return 'Visible positions '+v+' of 6. Assistant loss sum '+sum.toFixed(1)+'. '+(v<=4?'Those tokens supply context only.':v===5?'The first assistant target contributes 0.4.':'Both assistant targets contribute.');
    }
  },
  after:"The first four pieces are given clues, so the writer earns no penalty for them. “By” adds 0.4 and “window” adds 1.2. That makes 1.6 for the two answer words."
};
