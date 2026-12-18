export default {
  heading:'Try raising the maximum after a tile',
  text:"The first toy tile has two scores of zero and values of 2 and 6. Add a final key with value 10 and the selected score. Watch how the earlier weights shrink on the new scale.\n\nBefore moving the slider, work out the initial saved numerator and denominator. Values 2 and 6 at equal weight give 8 over 2. Now imagine that the new score is ln 2, the number whose exponential equals two. Ask how to express all three weights if we measure them relative to that new largest weight.",
  figure:{
    label:'New score in ln 2s',alt:'The old weights lose mass as the new score raises the maximum. All three weights still enter the sum.',note:'The scale shift leaves the exact softmax output unchanged compared with normalizing all three scores together.',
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
  after:"Reduce both saved totals together when the maximum rises. The forward pass can finish the calculation without reopening the older tiles.\n\nOnly the representation of the old contributions has changed at this point. Their ratio remains 4. When you add in the new value of 10, the output shifts toward it because it brings more mass than either old key did on its own."
};
