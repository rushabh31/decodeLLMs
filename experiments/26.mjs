export default {
  heading:'Try matching the tutor’s probabilities',
  text:"For “The library opens at,” our toy teacher assigns 70% to “noon” and 30% to “nine.” Change the student’s noon probability and watch its training loss.\n\nThe teacher’s two bars end at 70 and 30. Slide the student’s noon bar up and its nine bar necessarily shortens, because these two choices share the whole toy distribution. Predict whether the loss will still improve after crossing 70. Giving more confidence to the teacher’s favorite answer can hurt once the student has taken too much mass away from the other answer.",
  figure:{
    label:'Student noon (%)',alt:'The two student bars change and the cross-entropy falls to its minimum at the teacher distribution.',note:'Two-token toy distribution. The teacher fixes the target probabilities throughout.',
    min:30,max:90,step:10,value:60,h:265,
    draw(v,{text,rect,line,circle}){
      const p=v/100,loss=-.7*Math.log(p)-.3*Math.log(1-p);
      let art=text(320,31,'Teacher targets shown by ticks',25);
      for(const [i,[name,n,target,ink]] of [['Noon',p,.7,'#235cb4'],['Nine',1-p,.3,'#00796e']].entries()){
        const y=62+i*61;
        art+=text(39,y+23,name,24,ink,650,'start')+rect(150,y,358,27,'#f2edf6',7)+rect(150,y,358*n,27,ink,7)+line(150+358*target,y-5,150+358*target,y+32,'#b52e62',3)+text(563,y+23,Math.round(100*n)+'%',23);
      }
      const x=99+1000*(loss-.60);
      return art+text(320,187,'Loss '+loss.toFixed(3),24,'#6141c8')+line(99,218,560,218,'#ded7ef',5)+circle(x,218,10,'#6141c8')+text(104,250,'Lower',22)+text(549,250,'Higher',22);
    },
    readout(v){const p=v/100;return 'The student assigns '+v+'% to noon and '+(100-v)+'% to nine. Loss is '+(-.7*Math.log(p)-.3*Math.log(1-p)).toFixed(3)+'.';}
  },
  after:"Matching the teacher at 70% minimizes the loss. Even then the loss is positive, because the training target intentionally leaves room for both continuations.\n\nWhen the student matches the teacher, the loss still charges for assigning probabilities less than one to outcomes the teacher considers possible. Its minimum is the value we compare across settings. A teacher that assigned all its weight to one word would have a different minimum."
};
