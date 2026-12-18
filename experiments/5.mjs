export default {
  heading:'Try changing which word gets masked',
  text:"Visit the same invented ferry notice four times. One schedule always masks the same word. A second schedule uses the four displayed masks, a possible outcome of dynamic masking. Compare how many different training targets the schedules offer.\n\nStart at one visit and compare the two rows before moving right. On the first visit both schedules can teach the same target. By the third, the reshuffled example has visited three different positions, while the fixed example keeps practicing its original one. The count records distinct targets. The visit control records how often the example was processed.",
  figure:{
    label:'Visits to the notice',min:1,max:4,step:1,value:2,h:216,
    alt:'The fixed schedule highlights the same target repeatedly while the resampled schedule accumulates different target words.',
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
    note:'The resampled order is chosen for illustration. Random masks can repeat targets as well.',
    readout:v=>`After ${v} visits, fixed masking has used one unique target and the illustrated resampled sequence has used ${v}.`
  },
  after:"Changing the mask gives the learner other questions about the same text. It does not add new source documents.\n\nA fourth visit with a resampled mask can return to an old position. The diagram uses one possible draw order in which it finds a new target each time. Even when a position repeats, a differently masked neighbor can supply a new kind of context, making the practice question less repetitive than the count alone suggests."
}
