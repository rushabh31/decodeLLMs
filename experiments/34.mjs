export default {
  heading:'Try reading the reward with a second judge',
  text:"Move between toy training checkpoints. One preference model gives the reward used to train the assistant. The other is trained on a separate set of human comparisons.\n\nSet the plot to an early checkpoint and see whether the two lines move together. At that stage, improving the score of the training judge also appears to improve the second judge’s rating. Now slide to the last checkpoint. The relevant observation is the growing gap, not that a particular toy score is inherently good or bad.",
  figure:{
    label:'Training checkpoint',alt:'The training score keeps rising while the held-out score peaks and then falls.',note:'Invented scores illustrate divergence. The paper measures actual train and test preference models in Figure 4.',
    min:1,max:5,step:1,value:3,h:252,
    draw(v,{text,line,path,circle}){
      const a=[174,143,115,85,59],b=[175,148,127,128,144],x=83+117*(v-1);
      const curve=ys=>ys.map((y,i)=>(i?'L':'M')+(83+117*i)+' '+y).join(' ');
      return text(320,29,'Two judges score the same replies',25)+line(63,185,579,185,'#d7cfeb',2)+
        path(curve(a),'#6141c8',4)+path(curve(b),'#00796e',4)+line(x,51,x,185,'#b52e62',2)+
        circle(x,a[v-1],8,'#6141c8')+circle(x,b[v-1],7,'#00796e')+
        text(183,230,'Training judge',23,'#6141c8')+text(464,230,'Held-out judge',23,'#00796e');
    },
    readout(v){const a=[.41,.56,.70,.85,.98],b=[.40,.54,.64,.63,.55];return 'Checkpoint '+v+' earns '+a[v-1].toFixed(2)+' from the training judge and '+b[v-1].toFixed(2)+' from the held-out judge.';}
  },
  after:"At the final checkpoint, the training scorer sees improvement while the held-out scorer sees a drop from its peak. Human evaluation is still needed to check whether behavior really got better.\n\nIf people also prefer the earlier checkpoint on new conversations, that gives a reason to reconsider the later update. If they prefer the later checkpoint, the second scorer might have missed some real change. Its disagreement is a prompt to test, not a final verdict."
};
