export default {
  heading:"Place ten answers on a calibration plot",
  text:"A toy model says it is 80% sure about each of ten answers. Change how many answers are right. Seven correct means observed accuracy is 70%, though the stated confidence stays 80%. Find where both numbers agree on the diagonal. That agreement between stated confidence and observed accuracy is called calibration.",
  figure:{
    label:'Answers correct of 10',min:4,max:10,step:1,value:7,h:239,
    alt:"At a fixed confidence of 80%, the marker moves vertically as the actual fraction correct changes.",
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
    note:"These ten answers form one invented confidence bin. A reliability study measures many bins with a larger sample.",
    readout:v=>`At 80% confidence, ${v} of 10 answers were right. Accuracy is ${v*10}% and the gap is ${Math.abs(v*10-80)} percentage points.`
  },
  after:"Eight correct answers out of ten matches the stated 80% confidence. At seven correct, the gap is ten percentage points. One reply changes the result by that much in this toy group, so a real study uses many answers."
}
