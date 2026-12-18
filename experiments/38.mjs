export default {
  heading:'Try matching a stronger opponent',
  text:"A toy student model assigns 0.20 probability to a saved ebook answer and 0.10 to a rival. Increase the frozen opponent’s probability of the saved answer from 5% toward 20%.\n\nHold both current probabilities fixed and move the old model’s demonstration probability. At 5%, the new model’s 20% represents a fourfold increase. At 20%, it represents no increase at all. The rival’s probability is still 10% under both models. Those two relative changes are what the margin compares.",
  figure:{
    label:'Old target chance (%)',alt:'As the old model gives the demonstration more probability, the log-ratio margin decreases even though the current model stays fixed.',note:'Toy sequence probabilities with unit loss scaling. The rival stays at 10% in both models.',
    min:5,max:20,step:5,value:10,h:256,
    draw(v,{text,rect,line}){
      const margin=Math.log(20/v);
      let art=text(320,28,'Same current writer, stronger rival',24);
      for(const [i,[label,n,ink]] of [['Current',20,'#6141c8'],['Old model',v,'#235cb4']].entries()){
        const y=63+i*53;
        art+=text(25,y+23,label,23,ink,650,'start')+rect(163,y,360,27,'#f2edf6',6)+rect(163,y,18*n,27,ink,6)+text(590,y+23,n+'%',23,ink);
      }
      return art+text(320,186,'Margin '+margin.toFixed(2),25,'#00796e')+line(82,218,558,218,'#ded7ed',5)+rect(82,211,310*margin,14,'#00796e',5);
    },
    readout(v){const m=Math.log(20/v);return 'The target’s ratio is '+(20/v).toFixed(2)+' and the rival’s ratio is 1. The margin is '+m.toFixed(2)+' and loss is '+Math.log1p(Math.exp(-m)).toFixed(2)+'.';}
  },
  after:"SPIN evaluates how the new policy changed relative to the old one. A higher starting probability makes the same current target probability less of an improvement.\n\nAt the setting where the old and new demonstration probabilities match, the old-to-new change is the same for both replies. That produces a zero margin even though the current model gives the demonstration twice the rival’s probability in absolute terms."
};
