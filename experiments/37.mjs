export default {
  heading:'Try rewarding a correct reply in easier groups',
  text:"Four toy area answers each earn one or zero. One reply is always correct. Change the total number of correct replies, then check the advantage assigned to that same successful attempt.\n\nFind the first green reply and keep following it through the states. Its checker result never changes. What changes is how many neighbors also receive one. At one success out of four, the mean is 0.25. Raise the number of successes to three and see how much less the first reply stands out.",
  figure:{
    label:'Correct replies',alt:'As other replies also succeed, the fixed correct reply gets a smaller normalized advantage.',note:'The exercise uses population standard deviation. It excludes the all-tied group because its spread is zero.',
    min:1,max:3,step:1,value:2,h:253,
    draw(v,{text,rect,tag}){
      const p=v/4,a=(1-p)/Math.sqrt(p*(1-p));
      let art=text(320,30,'First reply is always correct',25);
      for(let i=0;i<4;i++)art+=tag(101+146*i,94,i<v?'Reward 1':'Reward 0',i<v?'#c8f2e6':'#f2edf6',i<v?'#00796e':'#686982',134,46,21);
      return art+text(320,148,'Group average '+p.toFixed(2),23)+rect(72,177,496,24,'#f2edf6',6)+
        rect(72,177,248*a,24,'#6141c8',6)+text(320,232,'First reply advantage +'+a.toFixed(2),25,'#6141c8');
    },
    readout(v){const p=v/4;return 'The mean is '+p.toFixed(2)+'. Standardizing its reward of 1 gives the same correct reply advantage +'+((1-p)/Math.sqrt(p*(1-p))).toFixed(2)+'.';}
  },
  after:"A success stands out more when most sampled answers failed. The raw reward stays one at every setting, while the relative learning signal changes.\n\nWhen there are three successes, the good attempt is only 0.25 above the mean. The standardized result also accounts for the standard deviation of that group. If all four tied, the mean alone would not favor any response, and dividing by a zero spread would require a safeguard."
};
