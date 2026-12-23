export default {
  heading:"Separate arithmetic credit from format credit",
  text:"The toy question has answer 48. Check each draft twice. Give one point for the right count and one for following the requested form. The first and third drafts get one point for different reasons. If the count is worth more than the format, which of those two should win?",
  figure:{
    label:'Inspect a response',alt:"The selected reply gets separate correctness and format rewards, which are then added.",note:"The paper’s R1-Zero recipe includes accuracy and format rewards. The binary values here illustrate the effect of combining them.",
    min:1,max:4,step:1,value:2,h:235,
    draw(v,{text,rect,tag}){
      const rows=[[48,0],[48,1],[42,1],[42,0]];
      const [answer,format]=rows[v-1],correct=Number(answer===48);
      let art=text(320,31,'Count returned · '+answer,25);
      for(const [i,[name,n,ink]] of [['Right count',correct,'#00796e'],['Right format',format,'#235cb4']].entries()){
        const y=69+i*58;
        art+=text(26,y+22,name,23,ink,650,'start')+rect(204,y,306,27,'#eeeaf7',7)+rect(204,y,306*n,27,ink,7)+text(562,y+22,String(n),25,ink);
      }
      return art+tag(320,203,'Reward '+(correct+format)+' out of 2','#e6ddff','#6141c8',254,42,23);
    },
    readout(v){return ['Correct count without the requested format earns 1.','Correct count in the requested format earns 2.','Incorrect count in the requested format earns 1.','Incorrect count without the requested format earns 0.'][v-1];}
  },
  after:"A correct count in the wrong form ties a wrong count in the right form when each check is worth one point. Make the format check worth half a point and the correct count wins. The points teach the system which differences matter."
};
