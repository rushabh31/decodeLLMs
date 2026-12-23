export default {
  heading:"Adjust the maximum without rereading earlier scores",
  text:"Start with values 2 and 6, with one vote each. Their weighted sum is 8 and their total weight is 2. Move the control to make the next value, 10, more important. A score increase of ln 2 (about 0.693) makes its original weight twice as big. The drawing can divide every weight by two and get the same average, so it shows one for the new value and half each for the old ones.",
  figure:{
    label:'New score in ln 2s',alt:"Raising the maximum rescales earlier weights while keeping the incoming largest weight at one.",note:"The reference shift preserves the same answer as normalizing all three scores in a single step.",
    min:0,max:3,step:1,value:1,h:253,
    draw(v,{text,rect}){
      const old=2**(-v);
      let art=text(320,29,'Weights relative to current maximum',25);
      for(const [i,[label,n,ink]] of [['Value 2',old,'#235cb4'],['Value 6',old,'#235cb4'],['Value 10',1,'#6141c8']].entries()){
        const y=52+51*i;
        art+=text(24,y+22,label,23,ink,650,'start')+rect(158,y,375,25,'#f2edf6',5)+rect(158,y,n*375,25,ink,5)+text(591,y+22,n.toFixed(3),22,ink);
      }
      return art+text(320,234,'Final mix '+((8*old+10)/(2*old+1)).toFixed(2),25,'#00796e');
    },
    readout(v){const a=2**(-v);return 'Old weights become '+a.toFixed(3)+' each while the new weight is 1. Divide '+(8*a+10).toFixed(2)+' by '+(2*a+1).toFixed(2)+'.';}
  },
  after:"When 10 gets twice the weight of each earlier value, you can divide everybody’s weight by two. The first block then brings sum 4 and weight 1, and the new value brings 10 and weight 1. The result is 14 ÷ 2 = 7."
};
