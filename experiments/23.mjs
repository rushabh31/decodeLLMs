export default {
  heading:"Give the extra predictor the next observed word",
  text:"Slide through ‘the red train leaves this evening.’ At ‘red,’ the main model tries to predict ‘train.’ A second part is shown the actual word ‘train’ and tries to predict what follows it, ‘leaves.’ Move forward once. Which two words become the new targets?",
  figure:{
    label:'Current token position',min:1,max:4,step:1,value:2,h:241,
    alt:"The main and auxiliary target positions both move with the chosen prefix.",
    draw(v,g){
      const {text,tag,arrow}=g
      const words=['the','red','train','leaves','this','evening'],x=i=>68+101*i
      return text(320,32,'Training sequence',24)
        +words.map((word,i)=>{
          const fill=i===v-1?'#dceaff':i===v?'#e6ddff':i===v+1?'#c8f2e6':'#f2f0f7'
          return tag(x(i),87,word,fill,'#202238',92,49,22)
        }).join('')
        +arrow(x(v-1),132,x(v),132,'#6746ce',3)+arrow(x(v),163,x(v+1),163,'#00796e',3)
        +text(178,210,'Purple: next token',22,'#6746ce')+text(477,210,'Teal: extra target',22,'#00796e')
    },
    readout(v){
      const words=['the','red','train','leaves','this','evening']
      return `From ${words[v-1]}, the main target is ${words[v]}. Given that observed token, the extra target is ${words[v+1]}.`
    },
    note:"Only the auxiliary module receives the observed next token during training."
  },
  after:"The main arrow guesses the very next word. The extra arrow first gets that word from the book and then guesses a word farther ahead. The printed sentence supplies the answers for both exercises."
}
