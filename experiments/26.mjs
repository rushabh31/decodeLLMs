export default {
  heading:"Can the student become too sure of noon?",
  text:"The toy teacher gives ‘noon’ 70 of 100 chances and ‘nine’ the other 30. Move the student’s noon chance. Its nine chance changes to keep the two totaling 100. Try 60%, 70%, and 80%. The cross-entropy score measures how closely the student matches the teacher, with lower better.",
  figure:{
    label:'Student noon (%)',alt:"The student moves probability between two answers and reaches the lowest loss when it matches the teacher.",note:"This experiment uses two tokens only so the probabilities sum to one. The teacher targets stay fixed.",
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
  after:"The score is lowest when both chances match the teacher’s 70/30 split. Going past 70% makes ‘noon’ too certain and gives ‘nine’ less room than the teacher did."
};
