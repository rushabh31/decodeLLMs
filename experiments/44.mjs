export default {
  heading:'Try counting answers after each new attempt',
  text:'The apple problem has five invented sampled answers in this order, 13, 15, 15, 21, 15. Reveal the samples one at a time. The first rationale sounds confident and still ends at the wrong number.\nRead the colored bar for each ending as a count. At the first setting the bar for 13 leads because one answer has appeared. Before revealing the third answer, inspect what the second answer has done to that lead. The equality at two samples is a tied vote, not a preference for the answer that arrived first.',
  figure:{
    label:'Samples revealed',min:1,max:5,step:1,value:3,h:265,
    alt:'Individual answer chips arrive in order and add length to their answer group’s tally bar.',
    note:'The correct value is 15. A tie leaves several candidates and requires a separate tie-breaking choice.',
    draw(v,g){
      const stream=[13,15,15,21,15].slice(0,v), values=[13,15,21], colors=['#235cb4','#00796e','#6141c8'];
      let svg=g.text(320,28,'Sampled final answers',24);
      for(let i=0;i<5;i++){
        const x=113+i*104, a=stream[i];
        svg+=g.rect(x-37,43,74,40,a===undefined?'#f6f5fb':'#e6ddff',7)+g.text(x,71,a??'·',23);
      }
      values.forEach((n,i)=>{
        const y=110+i*47,k=stream.filter(a=>a===n).length;
        svg+=g.text(135,y+25,String(n),24,colors[i],600,'end')+g.rect(148,y,306,34,'#f6f5fb',6)
          +g.rect(148,y,102*k,34,colors[i],6)+g.text(495,y+25,k+' vote'+(k===1?'':'s'),22,colors[i],600,'start');
      });
      return svg;
    },
    readout(v){return ['13 leads with one vote.','13 and 15 are tied with one vote each.','15 leads with two of three votes.','15 still leads with two votes. 13 and 21 have one each.','15 wins with three votes out of five.'][v-1];}
  },
  after:'Voting joins explanations with the same ending. The lead becomes correct in this example because those samples support the actual answer.\nAt four samples, 15 has two votes and still leads, though it has only half the total. At five it has an outright majority. A procedure that insists on a majority would respond differently from a procedure that always picks the largest group.'
};
