export default {
  heading:'Try spending the same training compute different ways',
  text:"Use an invented pretraining budget and the common approximation that compute is proportional to parameter count times tokens processed. Set the number of billions of parameters. The token budget changes so their product stays fixed.\n\nPut the control at ten billion parameters. The rectangle is shorter and wider than at twenty billion. Its height stands for the model size and its width stands for training tokens it can afford. The area stays fixed in the toy formula. Try five billion and the widest rectangle to see what a much smaller model buys in extra practice.",
  figure:{
    label:'Parameters (billions)',min:5,max:20,step:5,value:10,h:225,
    alt:'A rectangle becomes taller and narrower at fixed area, showing the trade between parameters and training tokens.',
    draw(v,g){
      const {text,line,rect}=g,w=1500/v,h=v*6
      return text(320,28,'Fixed area represents fixed compute',23)
        +line(139,170,482,170,'#d2cce5',2)+line(139,170,139,44,'#d2cce5',2)
        +rect(140,170-h,w,h,'#e6ddff',4,'#6746ce',2)
        +text(67,121,v+'B',24,'#6746ce')+text(67,151,'weights',20)
        +text(353,207,(2000/v)+'B training tokens',23,'#285db5')
    },
    note:'The rectangle compares training cost only. At inference, model size remains a cost even though the training tokens are no longer being processed.',
    readout:v=>`At ${v} billion parameters, the illustrative budget allows ${2000/v} billion training tokens.`
  },
  after:"Halving model size lets the same budget process twice the text in this approximation. LLaMA explored training smaller models for longer because size affects every later inference.\n\nThe fixed-area comparison does not tell you which choice will reach the right accuracy. It explains why training to a fixed arithmetic budget and choosing a model for cheap repeated answers are different decisions. To make the archive’s decision, check both the quality it needs and what each candidate costs over the number of expected questions."
}
