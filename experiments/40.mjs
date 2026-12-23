export default {
  heading:"Can a strong second step rescue a weak first step?",
  text:"The second calculation has a fixed grade of 0.95. Start the first grade at 0.10 and multiply the two to get 0.095 overall. The last number on the page can still be seven. Now raise the first grade and see how much the product changes.",
  figure:{
    label:'First step score (%)',alt:"The first step changes the product while the second step’s probability stays fixed.",note:"The figure uses the paper’s product-ranking idea with two invented step probabilities.",
    min:10,max:90,step:20,value:50,h:247,
    draw(v,{text,rect,flow}){
      const first=v/100,product=.95*first;
      let art=text(320,30,'How much does the first step matter?',24);
      for(const [i,[name,n,ink]] of [['Multiply',first,'#235cb4'],['Subtract',.95,'#6141c8']].entries()){
        const x=48+i*311;
        art+=text(x+112,78,name,24,ink)+rect(x,96,224,25,'#f2edf6',6)+rect(x,96,224*n,25,ink,6)+text(x+112,150,n.toFixed(2),24,ink);
      }
      return art+flow(195,159,274,195,'#235cb4')+flow(445,159,366,195,'#6141c8')+text(320,229,'Whole trace '+product.toFixed(3),25,'#00796e');
    },
    readout(v){return 'Multiply '+(v/100).toFixed(2)+' by 0.95. The entire trace scores '+(v*.0095).toFixed(3)+', even when its final answer matches.';}
  },
  after:"A low first-step rating pulls down the total even when the last number looks right. The toy product changes because the grader gets to measure the work before the ending."
};
