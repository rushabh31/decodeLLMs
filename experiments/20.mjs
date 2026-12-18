export default {
  heading:'Try putting a new token in the rolling cache',
  text:"This toy buffer has four slots numbered zero through three. Add tokens one at a time. The current token goes in the slot given by its position modulo four, so slots start to be reused at token four.\n\nSet the newest position to three. All four slots are full without having overwritten anything. Then advance to position four. The arrow swings back to slot zero and the tile there changes from token zero to token four. Use the modulo rule as simple division with remainders. Dividing five by four leaves one, so token five belongs in slot one.",
  figure:{
    label:'Newest token position',min:0,max:9,step:1,value:5,h:218,
    alt:'The highlighted destination loops around four cache slots as recent token positions overwrite older ones.',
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
    note:'The cache stores key and value records, rather than the token strings displayed here.',
    readout:v=>v<4?`Token ${v} uses empty slot ${v%4}.`:`Token ${v} uses slot ${v%4}, replacing token ${v-4}.`
  },
  after:"At token five, the cache stores tokens two through five. It no longer needs token one’s record for this layer’s direct attention window.\n\nNotice that overwriting a cache entry is allowed only once the old entry is outside the layer’s future direct window. Older tokens can still influence representations that already included their clues. The cache stores what the next local calculation needs, while the stack of layers determines whether an earlier detail has already been relayed."
}
