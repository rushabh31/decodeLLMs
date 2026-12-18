export default {
  heading:'Try checking a confidence bin',
  text:"A toy exam model gave ten answers about which it was 80 percent confident. Adjust how many of those answers were actually right. In a reliability plot, agreement means a point sits on the diagonal.\n\nMove the count to eight and look at where the green marker meets the diagonal. The horizontal position stays fixed at 80 percent because that is the model’s stated confidence. Changing the count moves the point vertically because you are changing the fraction actually right. Try six and nine to see which side of the line corresponds to confidence that is too strong.",
  figure:{
    label:'Answers correct of 10',min:4,max:10,step:1,value:7,h:239,
    alt:'A point of fixed stated confidence moves above or below the diagonal as observed accuracy changes.',
    draw(v,g){
      const {text,circle,rect,line}=g
      const x=87+0.8*248,y=175-v*14
      return line(87,175,335,35,'#6746ce',3)+line(87,175,335,175,'#d2cce5',2)
        +line(87,175,87,35,'#d2cce5',2)+line(x,175,x,y,'#00796e',2)
        +circle(x,y,9,'#00796e')+text(211,208,'Stated confidence',22)
        +text(504,48,'Observed accuracy',22)
        +rect(408,64,193,34,'#e6ddff',6)+rect(408,64,193*v/10,34,'#6746ce',6)
        +text(500,132,v*10+'% accurate',24,'#6746ce')
        +text(500,181,v===8?'On the diagonal':v<8?'Too confident':'Too cautious',23,'#00796e')
    },
    note:'One small group can vary by chance. A calibration study uses many examples and several confidence bins.',
    readout:v=>`At 80% confidence, ${v} of 10 answers were right. Accuracy is ${v*10}% and the gap is ${Math.abs(v*10-80)} percentage points.`
  },
  after:"Eight correct answers would put this group on the diagonal. Seven correct answers put it below the diagonal even though the model gets most examples right.\n\nA single bin is easy to draw, but ten answers are a small sample. Getting seven instead of eight can simply reflect chance. A more informative calibration plot groups many responses under specific conditions and shows where the average results routinely fall above or below the confidence the model reports."
}
