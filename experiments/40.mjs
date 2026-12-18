export default {
  heading:'Try rescuing one weak step',
  text:"The toy sticker solution first multiplies the packs and then subtracts five. Keep the second step’s estimated correctness at 0.95 and vary the first step’s score.\n\nFirst hold the subtraction score steady and slide the multiplication rating down. The final written number can stay seven at all settings. Predict what the product should be when the first score is 10% and the second is 95%. Then compare that case with the value when both steps have strong ratings.",
  figure:{
    label:'First step score (%)',alt:'One weak step lowers the product even though the second score stays high.',note:'The illustrated PRM score multiplies the two step probabilities, following the paper’s main ranking rule.',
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
  after:"The weak step can dominate the ranking. A final-answer checker might give the same score to two traces that this grader orders very differently.\n\nAt a first-step score of 0.10, the product is 0.095. Even a very strong second step contributes little to the whole-trace ranking if the work begins on a bad foundation. The dial stands for the grader’s estimate, not an instruction to change a correct multiplication."
};
