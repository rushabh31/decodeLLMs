export default {
  heading:'Try writing a span-corruption target',
  text:"In the invented line below, the final blank always hides “platform five.” Change how many words beginning at “morning” belong to the first blank. Treat each displayed word and each sentinel marker as one token.\n\nMove the first blank from one word to three. Watch which words move from the original row into the target row. The second gap stays fixed, and the recovered words always follow the sentinel that identifies their gap. This lets you check target length without needing to know how a real tokenizer would split “platform.”",
  figure:{
    label:'First blank length',min:1,max:3,step:1,value:2,h:229,
    alt:'A mask widens over the first phrase and its missing words appear alongside sentinels in the target row.',
    draw(v,g){
      const {text,rect,tag}=g
      const words=['morning','train','arrives','at','platform','five']
      const x=[69,172,272,363,461,558]
      return text(29,30,'Original',22,'#202238',650,'start')
        +words.map((w,i)=>tag(x[i],66,w,i<v?'#e6ddff':i>3?'#c8f2e6':'#f2f0f7','#202238',92,36,20)).join('')
        +rect(18,41,110+(v-1)*101,51,'none',7,'#6746ce',3)
        +text(29,127,'Target',22,'#202238',650,'start')
        +text(320,164,'A '+words.slice(0,v).join(' ')+' B platform five C',22,'#6746ce')
        +text(320,208,`${v+5} target tokens including three sentinels`,21)
    },
    readout:v=>`The first sentinel introduces ${v} missing ${v===1?'word':'words'}. The target contains ${v+5} tokens.`,
    note:'A and B mark missing spans. C marks the end of the target.'
  },
  after:"Each blank keeps the same identifier even when its length changes. The decoder can predict the missing content without repeating the visible words.\n\nAt length one, the target contains one word from the first span, two from the second and three sentinels. At length three, it has two additional words but still three sentinels. Changing span length and changing the number of spans therefore affect the target differently. That distinction matters when the authors try to save training work without removing the supervision from the missing words."
}
