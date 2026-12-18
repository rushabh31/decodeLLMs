export default {
  heading:'Try changing the second expert chosen',
  text:"Use an invented four-expert layer with top-two routing. Scores for A, B and D stay at 4, 2 and 0. Move C’s score. Check which two experts run and how the weight assigned to each changes.\n\nStart with C’s score at one. A and B are the only rows that have a mix share. Move to two, where C ties B, then to three, where it overtakes B and enters the pair. Finally, raise it above A to watch the same pair remain selected while the heavier share switches to the other expert.",
  figure:{
    label:'Expert C routing score',min:0,max:5,step:1,value:3,h:238,
    alt:'The bar for one expert moves past the others, changing the two selected experts and their normalized weights.',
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
    note:'This teaching layer has four experts, whereas Mixtral has eight. Tied scores here are resolved alphabetically.',
    readout(v){
      const chosen=v>2?'C':'B', score=Math.max(2,v),pct=100/(1+Math.exp(score-4))
      return `With C at ${v}, experts A and ${chosen} run. Their shares are ${pct.toFixed(1)}% and ${(100-pct).toFixed(1)}%.`
    }
  },
  after:"C takes the second slot when its score exceeds two. Changing C’s score can also change the blend even when the selected pair stays fixed.\n\nThere are two separate changes to watch. Crossing the boundary into the winning pair causes one expert to start and another to stop. Adjusting the scores while the winners stay the same shifts the percentages between those two outputs. This lets a sparse model make a discrete routing choice and still blend the selected feature vectors smoothly within a fixed pair."
}
