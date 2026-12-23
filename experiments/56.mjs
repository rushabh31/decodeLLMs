export default {
  heading:"How much does moving one relevant result cost?",
  text:"Move one useful passage down the result list. The toy score gives full credit at rank one and then divides one by a growing number. That number is log₂(1 + rank), which asks what power of two gives one plus the rank. At rank three, 1 + 3 is 4, or two squared. The passage now gives half credit.",
  figure:{
    label:'Relevant passage rank',min:1,max:5,step:1,value:3,h:245,
    alt:"The gain bar falls as the relevant result moves down the list.",
    note:"One binary relevant item means the ideal discounted gain is one in this toy normalization.",
    draw(v,g){
      const reward=1/Math.log2(v+1);
      let svg=g.text(320,27,'Same relevant passage, different rank',24);
      for(let i=1;i<=5;i++){
        const x=98+(i-1)*111, active=i===v;
        svg+=g.rect(x-43,49,86,65,active?'#c8f2e6':'#f6f5fb',9)
          +g.text(x,91,String(i),25,active?'#00796e':'#61667a');
      }
      return svg+g.rect(49,145,405,43,'#f6f5fb',7)+g.rect(49,145,405*reward,43,'#6141c8',7)
        +g.text(523,175,reward.toFixed(3),26,'#6141c8')+g.text(320,228,'Ranking reward',23);
    },
    readout(v){return 'At rank '+v+', the reward is 1 ÷ log₂('+String(v+1)+') = '+(1/Math.log2(v+1)).toFixed(3)+'.';}
  },
  after:"At rank one the useful passage gets full credit. At rank three it gets one half. A result can still be found after a few extra links, and a ranking score can give that later placement less credit."
};
