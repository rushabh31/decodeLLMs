export default {
  heading:'Try rewarding the highest useful result',
  text:'With one relevant passage, move its rank across the first five positions. The toy reward discounts later passages by the logarithm of one plus the rank. This isolates the rank discount in MTEB’s retrieval metric.\nRank one is best. At rank one, the discount is one divided by log base two of two, so the reward is one. At rank three the denominator is log base two of four, which is two. Check that the bar settles at one-half before moving on to rank five.',
  figure:{
    label:'Relevant passage rank',min:1,max:5,step:1,value:3,h:245,
    alt:'A relevant result moves along a five-position list and its ranking reward shrinks.',
    note:'This simplified normalized discounted gain uses one binary relevant passage and a perfect score of one at rank one.',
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
  after:'Finding the same document can earn different credit if the ranking makes a reader scroll farther. Pairwise textual similarity does not measure this cost.\nThe result still exists in the list at every setting. What changes is how hard it is for a reader to reach it. In real retrieval evaluations several passages may each get credit, so returning the first one quickly and finding the rest are distinct parts of the score.'
};
