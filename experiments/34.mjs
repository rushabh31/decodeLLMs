export default {
  heading:"Compare two judges as the writer trains",
  text:"Two reviewers score each saved version in this toy training run. The writer practices with feedback from the first reviewer. A second reviewer checks the results separately. At the start their scores rise together. Keep moving and find where the second starts to disagree.",
  figure:{
    label:'Training checkpoint',alt:"The reward used to train the model continues improving after the independent measure turns down.",note:"The plotted scores are invented. Figure 4 compares preference models trained on separate data splits.",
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
  after:"At first both grades rise. When they separate, the gain only tells you what pleased the training grader. Reading fresh answers helps decide whether they actually got more useful."
};
