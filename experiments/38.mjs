export default {
  heading:"How does a stronger old model shrink the update margin?",
  text:"Hold the current chances at 20% for the saved reply and 10% for the rival. The old model gives the rival 10%, so its current chance equals the old one. Move the old chance for the saved guide from 5% to 20%. The same current chance starts at four times its old chance and ends equal to it. The margin shown below takes the logarithm of each ratio and subtracts the rival’s result. A ratio of 1 has a logarithm of zero, so the margin shrinks to zero when both ratios become 1.",
  figure:{
    label:'Old target chance (%)',alt:"The margin shrinks as the frozen model raises its probability of the saved reply.",note:"The toy probabilities describe complete sequences and use unit loss scaling.",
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
  after:"When both current chances are exactly equal to their old chances, neither reply has gained on the other. The lead returns to zero even though the current saved reply still has twice the chance of the current rival."
};
