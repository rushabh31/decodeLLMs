export default {
  heading:"Write the reconstruction as the first gap grows",
  text:"“Morning train arrives at platform five” has two gaps. The second always hides “platform five.” The first hides one, two or three words. Count the hidden words after A and B in the answer, then add the three markers, including C at the end.",
  figure:{
    label:'First blank length',min:1,max:3,step:1,value:2,h:229,
    alt:"Expanding the first removed span puts more words behind A, with the second span and the closing sentinel unchanged.",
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
    note:"A and B identify the first and second spans in this toy row. C closes the final span."
  },
  after:"A first gap of one word uses six slots in the answer. A first gap of three words uses eight. The number of markers stays at three. Adding a whole new gap would also need another marker."
}
