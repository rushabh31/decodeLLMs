export default {
  heading:'Try scoring a theater answer two ways',
  text:"This invented problem has six rows of eight seats. Inspect four sampled responses. Give one point for a correct count and one for putting the reasoning in the required section.\n\nStart at the response with the requested format. The bars separate **what answer it gave** from **how it presented the answer**. Before moving on, predict what happens if the count stays correct but the format changes. Then compare it with a reply that uses the right format and gives 42. The toy points make it easy to see how either condition can change the total by one.",
  figure:{
    label:'Inspect a response',alt:'Two displayed rewards add to the total for the selected answer.',note:'The real R1-Zero report combines accuracy and format rewards. The binary scale here is for the exercise.',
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
  after:"The first and third responses tie for different reasons. The reward formula determines what the training group can distinguish.\n\nIf you changed the format term to half a point, those two replies would stop tying. The checker could now deliver a clearer preference for the correct answer. The paper’s weighting is part of its training design, and different weights could teach a different balance."
};
