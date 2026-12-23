export default {
  heading:"When does a new expert enter the selected pair?",
  text:"The toy selector gives A score 4, B score 2 and D score 0. Raise C from 1 to 2 to 3. B wins the tie at 2. At 3, C joins A. Compare how much each winning specialist contributes before and after the switch.",
  figure:{
    label:'Expert C routing score',min:0,max:5,step:1,value:3,h:238,
    alt:"C first replaces B, then changes the weight order within its pair with A.",
    draw(v,g){
      const {text,rect}=g
      const scores=[4,2,v,0], ranked=scores.map((score,i)=>({score,i})).sort((a,b)=>b.score-a.score||a.i-b.i).slice(0,2)
      const sum=ranked.reduce((s,r)=>s+Math.exp(r.score),0)
      return text(27,33,'Expert',22,'#202238',650,'start')+text(270,33,'Router score',22)+text(541,33,'Mix share',22)
        +scores.map((n,i)=>{
          const y=53+41*i,on=ranked.some(r=>r.i===i),color=on?'#6746ce':'#aba4be'
          return text(68,y+21,'ABCD'[i],23,color)+rect(160,y,228,28,'#f2edff',5)
            +rect(160,y,n*45.6,28,color,5)+text(425,y+21,n,22,color)
            +text(541,y+21,on?Math.round(100*Math.exp(n)/sum)+'%':'Skipped',22,on?'#00796e':'#61667a')
        }).join('')
    },
    note:"The real layer has eight experts. Ties in this smaller example favor the earlier letter.",
    readout(v){
      const chosen=v>2?'C':'B', score=Math.max(2,v),pct=100/(1+Math.exp(score-4))
      return `With C at ${v}, experts A and ${chosen} run. Their shares are ${pct.toFixed(1)}% and ${(100-pct).toFixed(1)}%.`
    }
  },
  after:"C can improve its score while B still holds the slot. Once C overtakes B, the two specialists in the mix change. Then their shares can keep changing even if the pair stays fixed."
}
