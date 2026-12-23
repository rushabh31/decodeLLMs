export default {
  heading:"What fraction of another pass does the fit credit?",
  text:"The toy collection contains 100 million text pieces in fixed positions. Four complete passes count 400 million visits, even though the same positions repeat. The paper fits an equation by choosing numbers that match measurements from several training runs. Its lower bar translates repeats into an effective amount, the amount of fresh data that its equation says would give a similar result. Repeated visits count for less than the first.",
  figure:{
    label:'Epochs over the corpus',min:1,max:9,step:1,value:4,h:223,
    alt:"Processed tokens rise by 100 million per epoch while the effective amount grows by smaller increments.",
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
    note:"The fitted equivalent is shown in millions of tokens. The corpus size and rounded scale define this teaching calculation.",
    readout(v){
      const d=1+15*(1-Math.exp(-(v-1)/15))
      return `${v} ${v===1?"epoch processes":"epochs process"} ${v*100} million tokens. The scaling fit estimates ${Math.round(100*d)} million effective tokens.`
    }
  },
  after:"Four visits through the collection give 400 million read positions. The paper’s fitted equation gives those visits about 372 million positions’ worth of fresh reading. The difference grows because the equation gives less credit to later rereads."
}
