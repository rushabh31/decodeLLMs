export default {
  heading:'Try discounting another pass through the corpus',
  text:"Use the paper’s effective-data formula with 100 million unique tokens and a fitted repetition scale rounded to 15. Move the number of epochs. Compare how many tokens are processed with how many fresh tokens the fit treats them as equivalent to.\n\nSet one epoch first. Both bars reach the same amount because every visit is to material the model has not previously processed in that run. Now move to four epochs. Count the actual visits from the upper bar and read the lower one as a fitted equivalent. The gap shows how much the fitted equation discounts past visits. The same distinct pages remain available on every pass.",
  figure:{
    label:'Epochs over the corpus',min:1,max:9,step:1,value:4,h:223,
    alt:'Bars count token visits and modeled effective data while the latter increasingly falls behind.',
    draw(v,g){
      const {rect,text}=g, d=1+15*(1-Math.exp(-(v-1)/15))
      const row=(y,label,n,color,bg)=>text(27,y+24,label,22,color,650,'start')
        +rect(211,y,323,31,bg,6)+rect(211,y,323*n/9,31,color,6)
        +text(574,y+23,Math.round(100*n)+'M',21,color)
      return text(320,30,'100M unique tokens',23)
        +row(58,'Processed',v,'#285db5','#dceaff')
        +row(114,'Effective',d,'#6746ce','#e6ddff')
        +text(320,196,`Modeled shortfall: ${Math.round(100*(v-d))}M tokens`,23,'#6746ce')
    },
    note:'Equation 5 estimates fresh-data equivalence from the fitted curve. The corpus size here is a teaching example.',
    readout(v){
      const d=1+15*(1-Math.exp(-(v-1)/15))
      return `${v} epochs process ${v*100} million tokens. The scaling fit estimates ${Math.round(100*d)} million effective tokens.`
    }
  },
  after:"The first epochs still add substantial effective data. Each later epoch adds slightly less, so the gap between the two counts grows.\n\nThe estimate that generates the purple bar was fitted to a set of training experiments. It is useful for comparing costs, but it does not watch a model’s exact memory or know which passages were redundant. If a corpus is highly repetitive even in its first pass, the meaning of “new position” can differ from “new information.”"
}
