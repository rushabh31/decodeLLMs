export default {
  heading:"What happens when a correct reply spends the length buffer?",
  text:"Start with a correct answer worth one point. Its length can pass 16,384 generated pieces of text into a 4,096-token buffer where the reward falls. At one quarter of that buffer the penalty is 0.25. At halfway, after 2,048 extra tokens, how many points does the correct answer keep?",
  figure:{
    label:'Extra tokens',alt:"The length term grows linearly in magnitude as the toy correct answer becomes overlong.",note:"Equation 13 and the reported buffer size govern the penalty. The sample’s correct answer remains fixed.",
    min:0,max:4096,step:1024,value:2048,h:256,
    draw(v,{text,rect,circle,line}){
      const p=v/4096;
      return text(320,31,'Total length · '+String(16384+v)+' tokens',25)+
        rect(56,68,416,30,'#235cb4',6)+rect(472,68,104,30,'#f2edf6',6)+rect(472,68,104*p,30,'#b52e62',6)+
        text(264,132,'Nominal length',23,'#235cb4')+text(524,132,'Buffer',23,'#b52e62')+
        text(320,174,'Extra reward '+(p===0?'0.00':'−'+p.toFixed(2)),25,'#b52e62')+line(78,212,560,212,'#e5ddeb',5)+circle(78+482*(1-p),212,10,'#00796e')+
        text(320,248,'Adjusted reward '+(1-p).toFixed(2),23,'#00796e');
    },
    readout(v){const p=v/4096;return 'The answer uses '+v+' extra tokens, or '+Math.round(100*p)+'% of the buffer. The penalty is '+p.toFixed(2)+' and the adjusted reward is '+(1-p).toFixed(2)+'.';}
  },
  after:"At the middle of the 4,096-piece buffer the penalty is half a point, so a correct reply worth one keeps half. Reaching the absolute limit is a separate event, where writing stops."
};
