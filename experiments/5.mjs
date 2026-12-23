export default {
  heading:"How many targets can the same ferry notice supply?",
  text:"Visit the same ferry notice four times. The upper row always hides “ferry.” The lower row shows four possible fresh draws. A word may be drawn again in real training. In this toy schedule more words are tested, because the lower row happens to draw a new position each time.",
  figure:{
    label:'Visits to the notice',min:1,max:4,step:1,value:2,h:216,
    alt:"The fixed row keeps one chosen word as visits increase. The illustrative new draws accumulate different targets in the second row.",
    draw(v,g){
      const {text,rect}=g, words=['ferry','leaves','north','pier']
      const row=(y,dynamic)=>words.map((word,i)=>{
        const on=dynamic?i<v:i===0
        return rect(169+i*112,y,99,39,on?'#e6ddff':'#f2f0f7',6)+text(219+i*112,y+26,word,22,on?'#6746ce':'#61667a')
      }).join('')
      return text(24,71,'Fixed',24,'#202238',650,'start')+row(42,false)
        +text(24,133,'Resampled',21,'#202238',650,'start')+row(104,true)
        +text(320,188,`Different targets seen: 1 fixed · ${v} resampled`,22)
    },
    note:"This particular draw order is invented. A resampled position can recur in actual training.",
    readout:v=>`After ${v} visits, fixed masking has used one unique target and the illustrated resampled sequence has used ${v}.`
  },
  after:"At visit four, the fixed example has tested one word and the fresh-draw example has tested four. If the next draw picks ‘north’ again, the count stays at four. A fresh draw creates the chance of a new exercise."
}
