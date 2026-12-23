export default {
  heading:"When does the correct apple count take the lead?",
  text:"Reveal the toy replies in order, 13, 15, 15, 21, and 15. At two answers there is a tie. At three, which number leads? In this simple selection rule, a neatly written explanation receives one vote like any other.",
  figure:{
    label:'Samples revealed',min:1,max:5,step:1,value:3,h:265,
    alt:"The bars count arrivals by extracted answer, with a tie when both leaders have equal votes.",
    note:"The correct answer is 15. No tie-breaking rule is applied to the toy sequence.",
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
  after:"Fifteen pulls ahead at three tries and gets three votes out of five. The vote does not read the calculations. If several attempts share a wrong last number, they can make it win."
};
