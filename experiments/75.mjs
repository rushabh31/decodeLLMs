export default {
  heading:'Try locating where the decoder gets answer loss',
  text:"Reveal positions in an invented LLaVA training turn about a bicycle photo. The two image features and two question tokens give context. Two assistant tokens carry target losses of 0.4 and 1.2.\nAs you reveal positions, separate “shown to the model” from “counted in the training loss.” The image features and question occur before the answer. The score stays at zero until an assistant target appears.",
  figure:{
    label:'Positions revealed',min:1,max:6,step:1,value:3,h:235,
    alt:'Colored token boxes fill from left to right and an amber loss meter grows only for assistant targets.',
    note:'This simplified trace shows two assistant targets. Real sequences may also supervise answer boundaries.',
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
  after:"Masking image and question tokens from the loss still lets the answer depend on them. The supervised signal comes from generating the assistant response.\nThe assistant’s errors tell training what to improve. The first four positions still matter because the model can use them to predict the last two. Loss masking changes which predictions are scored without removing the evidence each prediction reads."
};
