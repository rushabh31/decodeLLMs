export default {
  heading:"How much more text fits the same training budget?",
  text:"The toy budget is the product of model size and number of text pieces processed. On the drawing that product is the area of a rectangle. Compare a model with 10 billion learned settings to one with 20 billion. The rectangle gets taller. How much must its width, the number of text visits, shrink to keep the same area?",
  figure:{
    label:'Parameters (billions)',min:5,max:20,step:5,value:10,h:225,
    alt:"As the parameter budget grows, the rectangle gets taller and narrower at the same approximate training cost.",
    draw(v,g){
      const {text,line,rect}=g,w=1500/v,h=v*6
      return text(320,28,'Fixed area represents fixed compute',23)
        +line(139,170,482,170,'#d2cce5',2)+line(139,170,139,44,'#d2cce5',2)
        +rect(140,170-h,w,h,'#e6ddff',4,'#6746ce',2)
        +text(67,121,v+'B',24,'#6746ce')+text(67,151,'weights',20)
        +text(353,207,Number((2000/v).toFixed(2))+'B training tokens',23,'#285db5')
    },
    note:"The area is a toy training compute proxy. Serving costs and quality need separate measurements.",
    readout:v=>`At ${v} billion parameters, the illustrative budget allows ${Number((2000/v).toFixed(2))} billion training tokens.`
  },
  after:"Doubling the number of learned settings halves the number of text visits at the same toy training budget. Test both versions on real questions before choosing which trade to make."
}
