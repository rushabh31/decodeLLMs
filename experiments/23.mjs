export default {
  heading:'Try giving a token two training targets',
  text:"The toy sequence reads “the red train leaves this evening”. Choose a position from one through four. The main model predicts its next token, and the extra module uses that observed token before predicting the token after it.\n\nSet the position to “red” and follow the purple arrow first. It reaches “train,” the base model’s next target. Then look where the teal arrow starts. The extra predictor can use the actually observed “train” to reach “leaves.” Move one position to the right and both targets advance, preserving their different roles.",
  figure:{
    label:'Current token position',min:1,max:4,step:1,value:2,h:241,
    alt:'Two connected arrows move along the sequence to show the main prediction and then the additional prediction.',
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
    note:'The observed next token enters the extra module during training. It cannot enter the main model’s earlier prediction as a future token.'
  },
  after:"The main target for “red” is “train”. The auxiliary loss also asks for “leaves”, conditional on the observed “train”. This adds supervision without changing what the ordinary decoder can see.\n\nThe green arrow does not give the base model tomorrow’s word before it makes a prediction. Each training objective gets the context appropriate to its target. Since the original training passage already contains both tokens, the extra loss can supply practice without needing an extra labeled task for the model."
}
