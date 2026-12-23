export default {
  heading:"Which slot does the next token reuse?",
  text:"Fill the four reusable places with records for text positions 0 through 3. At position 4 the pointer wraps back to slot 0. At 5 it wraps to slot 1. Divide a position by four and use the leftover number as the slot.",
  figure:{
    label:'Newest token position',min:0,max:9,step:1,value:5,h:218,
    alt:"As tokens arrive, the highlighted slot wraps to the start once all four positions have been used.",
    draw(v,g){
      const {text,rect,arrow}=g
      const slot=v%4
      return text(320,30,'Four cached key and value records',23)
        +[0,1,2,3].map(i=>{
          const x=50+i*145, stored=v-((v-i+4)%4),on=i===slot
          return text(x+56,70,'Slot '+i,21)
            +rect(x,85,112,57,stored<0?'#f2f0f7':on?'#c8f2e6':'#e6ddff',8,on?'#00796e':'none',3)
            +text(x+56,121,stored<0?'Empty':'Token '+stored,22,on?'#00796e':'#6746ce')
        }).join('')
        +arrow(106+145*slot,179,106+145*slot,149,'#00796e',3)
        +text(320,207,`${v} mod 4 = slot ${slot}`,23,'#00796e')
    },
    note:"Each drawn token stands for the key and value cache records at a layer.",
    readout:v=>v<4?`Token ${v} uses empty slot ${v%4}.`:`Token ${v} uses slot ${v%4}, replacing token ${v-4}.`
  },
  after:"At position five the cache still holds positions two through five. The original record for position zero is gone, but a later word can still carry information picked up from position zero."
}
