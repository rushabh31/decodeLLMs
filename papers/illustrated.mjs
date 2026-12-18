export default {
  id:'illustrated', title:'The Illustrated Transformer', authors:'Jay Alammar', year:2018,
  source:'https://jalammar.github.io/illustrated-transformer/',
  intro:'In “Rosa missed her train,” whose train was it? This reading companion to Jay Alammar’s essay follows one word, **her**, from an English sentence to the Spanish translation “Rosa perdió su tren.”',
  sections:[
    {
      heading:'Read once, then write a word at a time',
      text:"Alammar opens the translator to reveal two jobs. An **encoder** gives each input word a description that takes its neighbors into account. A **decoder** uses those descriptions and the translation so far to choose what to write next.\nAdvance the translation. How much English is available when the decoder has written only “Rosa”?\n\nAfter “Rosa”, the decoder can already use the encoded descriptions of “missed”, “her” and “train”. Its Spanish prefix contains just the first word. Once it writes “perdió”, it can use that new word on the next pass. Follow the source row and the growing target row separately. They are two different inputs to the next decision.",
      figure:{
        h:252,label:'Spanish words already written',min:0,max:4,step:1,value:2,
        alt:'All four English words stay visible while Spanish words appear one by one, followed by a stop decision.',
        draw(v,g){
          const {text,tag,flow,line}=g
          let a=text(320,29,'English available to the encoder',23)
          for(let i=0;i<4;i++){
            const x=92+i*152
            a+=tag(x,72,['Rosa','missed','her','train'][i],'#dceaff','#235cb4',140,49,24)
              +line(x,101,x,113,'#686982')+line(92,113,548,113,'#686982')+flow(x,114,x,139,'#686982')
              +tag(x,168,i<v?['Rosa','perdió','su','tren'][i]:i===v?'?':'·',i<v?'#c8f2e6':i===v?'#6141c8':'#efedf5',i===v?'#fff':'#202238',140,49,24)
            if(i===v)a+=line(x-51,201,x+51,201,'#6141c8',4)
          }
          return a+text(320,236,v===4?'Next decision · end the sentence':'Next decision · word '+(v+1),23,'#4935a0')
        },
        readout:v=>'The decoder can consult all four source words. Our example continues with '+['“Rosa”.','“perdió”.','“su”.','“tren”.','the end marker.'][v],
        note:'A High-Level Look. These rows show reading and writing order. The arrows represent access to the source as a whole. Word positions need not line up across languages.'
      }
    },
    {
      heading:'Give “her” an address',
      text:"Each word starts with a learned list of numbers called an **embedding**. It says which token we looked up. A second list says where it occurs. Add them entry by entry.\nTry moving the same word to another position. What stays constant? The real model can divide words into smaller tokens. We use one word per token and just two numbers to keep the addition visible.\n\nAt position zero, the two-number position signal is [0, 1] because sin(0) = 0 and cos(0) = 1. Adding that to the toy embedding [1, 0] gives [1, 1]. Moving the word changes only the position signal in this step. A later layer receives the combined numbers and can learn to use both cues.",
      figure:{
        h:247,label:'Position of “her”, starting at zero',min:0,max:3,step:1,value:2,
        alt:'The same two embedding numbers receive different sine and cosine offsets as the word changes position.',
        draw(v,g){
          const {text,rect,circle,line}=g
          const a=Math.sin(v),b=Math.cos(v)
          let s=''
          for(let i=0;i<4;i++)s+=rect(32+i*146,14,136,44,v===i?'#6141c8':'#efedf5',8)+text(100+i*146,44,v===i?'her':i,23,v===i?'#fff':'#555571')
          return s+circle(126,151,66,'#f0edff')+line(60,151,192,151)+line(126,85,126,217)
            +line(126,151,126+b*66,151-a*66,'#6141c8',4)+circle(126+b*66,151-a*66,8,'#6141c8')
            +text(417,107,'Token     [1.00,  0.00]',24,'#235cb4')
            +text(417,157,'Add     ['+a.toFixed(2)+',  '+b.toFixed(2)+']',24,'#4935a0')
            +line(241,176,593,176)+text(417,211,'Input     ['+(1+a).toFixed(2)+',  '+b.toFixed(2)+']',24,'#00796e')
        },
        readout:v=>'Position '+v+' changes the offsets. The token still supplies [1, 0]. The first sum is '+(1+Math.sin(v)).toFixed(2)+'.',
        note:'Representing The Order of The Sequence Using Positional Encoding. The dot’s height above the center gives sine and its horizontal displacement gives cosine, in units of one radius. We invented the embedding.'
      },
      after:'Only the bottom of the stack does this lookup. Higher layers receive the descriptions computed below them.'
    },
    {
      heading:'Which word gets a larger share?',
      text:"Now hold “her” in its original slot. **Self-attention** lets that position gather information from the other words. A learned projection turns its description into a query. Another turns every word’s description into a key. Compare the query with each key by multiplying corresponding entries and adding the products.\nAfter scaling these scores, the model applies **softmax**. It exponentiates each score to get a positive weight, then divides each by the total. Suppose the four positive weights are 2, 1, 1 and 1. How much of the available attention goes to Rosa?\n\nWith positive weights 2, 1, 1 and 1, the total is 5. Rosa takes 2/5 = 0.4 and the others get 1/5 = 0.2 apiece. If Rosa’s weight rises to 4, the new total is 7. Its share rises to 4/7 and the other three shrink, even though their own raw scores never changed.",
      figure:{
        h:256,label:'Positive weight for Rosa before normalization',min:1,max:9,step:1,value:2,
        alt:'Four links from “her” thicken in proportion to the normalized weights. Increasing the weight on Rosa reduces the other three shares.',
        draw(v,g){
          const {tag,flow,text,rect}=g
          let a=tag(320,34,'Query from “her”','#e6ddff','#4935a0',239,46,24)
          for(let i=0;i<4;i++){
            const x=92+152*i,p=(i===0?v:1)/(3+v)
            a+=flow(320,65,x,140,i?'#686982':'#6141c8',2+9*p)+tag(x,176,['Rosa','missed','her','train'][i],'#dceaff','#235cb4',138,47,23)
              +text(x,233,(100*p).toFixed(1)+'%',24)
          }
          return a
        },
        readout:v=>'Rosa gets '+v+' of '+(v+3)+' parts, or '+(100*v/(v+3)).toFixed(1)+'%. Each other word gets '+(100/(v+3)).toFixed(1)+'%.',
        note:'Self-Attention in Detail. Our scaled scores are ln(weight), 0, 0 and 0. The weight control starts after exponentiation. These are invented matches.'
      },
      aside:{title:'Where did the scaling enter?',formula:'score = (query · key) / √(key width)',body:'The essay follows a head with 64 key entries. Divide by 8 before exponentiating. Without scaling, many products can accumulate into a score that makes almost every competing share tiny.',ref:'Self-Attention in Detail'}
    },
    {
      heading:'Read the message that travels down each link',
      text:"A third projection supplies a **value**, the message available at each position. Multiply each message by its share and add. Start again with Rosa receiving 40% and every other word 20%.\nOur four messages are [3, 0], [0, 1], [1, 1] and [0, 2]. Rosa supplies [1.2, 0]. Try removing that contribution without changing her share.\n\nCompute the second coordinate separately. Rosa contributes zero there, while “missed” and “her” each supply 0.2 and “train” supplies 0.4. Their total is 0.8. Set Rosa’s first value to zero and the first coordinate falls from 1.4 to 0.2. The second stays the same. The link specifies how much of a message to take, and its content determines which coordinates are affected.",
      figure:{
        h:253,label:'First value coordinate at Rosa',min:0,max:5,step:.5,value:3,
        alt:'A stacked bar shows Rosa’s adjustable contribution to coordinate one. The other three contributions stay fixed.',
        draw(v,g){
          const {text,rect,line}=g
          let s=text(320,32,'One head’s output at “her”',24)
          const colors=['#6141c8','#235cb4','#00796e','#bc395f']
          for(let j=0;j<2;j++){
            const y=83+76*j
            let x=144
            s+=text(76,y+7,'Entry '+(j+1),22)
            for(const [i,w] of (j?[0,.2,.2,.4]:[v*.4,0,.2,0]).entries()){
              if(w)s+=rect(x,y-19,170*w,38,colors[i],2)
              x+=170*w
            }
            s+=line(144,y-24,144,y+24)+text(568,y+8,((x-144)/170).toFixed(2),23)
          }
          return s+['Rosa','missed','her','train'].map((w,i)=>text(96+i*150,230,w,23,colors[i])).join('')
        },
        readout:v=>'Rosa supplies ['+(.4*v).toFixed(2)+', 0]. The sum is ['+(.4*v+.2).toFixed(2)+', 0.80]. Her attention share stays 40%.',
        note:'Self-Attention in Detail. Both bars start at zero and use the same scale. Each colored segment follows the word order in the key.'
      },
      after:'At the starting value we get [1.4, 0.8]. Other heads can collect different clues. Their outputs are joined side by side and mixed into a new description. A shortcut preserves a route from the old description too.'
    },
    {
      heading:'Turn the description into a Spanish word',
      text:"The decoder has written “Rosa perdió”. Its next query can now draw on the encoded sentence, including our updated description of “her”. The decoder produces one score for each possible next token. A second softmax turns these scores into probabilities.\nThis time the choices are Spanish tokens. Suppose “su” has score 1 while two alternatives have score 0. Would simply taking the largest probability choose “su”?\n\nThe raw vocabulary scores are often called **logits**. Here the positive weights are e¹ ≈ 2.72, e⁰ = 1 and e⁰ = 1, so “su” gets about 2.72 out of 4.72. If its score were zero too, the candidates would tie at one third each. This softmax distributes guesses across the vocabulary. The earlier one distributed messages across source positions.",
      figure:{
        h:239,label:'Vocabulary score for “su”',min:-2,max:3,step:.5,value:1,
        alt:'Three Spanish candidates compete after “Rosa perdió”. Their probabilities always sum to one.',
        draw(v,g){
          const {text,rect}=g
          let s=text(320,32,'Rosa perdió …',27)
          for(const [i,n] of [Math.exp(v),1,1].entries()){
            const p=n/(Math.exp(v)+2), y=78+62*i
            s+=text(70,y+8,['su','un','el'][i],25)+rect(126,y-18,375,36,'#efedf5',5)+rect(126,y-18,p*375,36,i?'#235cb4':'#6141c8',5)+text(559,y+8,(100*p).toFixed(1)+'%',23)
          }
          return s
        },
        readout:v=>'“Su” receives '+(100*Math.exp(v)/(Math.exp(v)+2)).toFixed(1)+'%. '+(v>0?'It leads.':v===0?'All three tie.':'The other two tie for first.'),
        note:'The Final Linear and Softmax Layer. Three invented candidates make the comparison legible. A trained translator scores its full vocabulary.'
      },
      after:'At score 1, “su” wins with about 58%. Feed it back to predict “tren”, then a stop symbol. We have traced one possible translation. A correct output on one familiar sentence cannot measure how well a translator handles unfamiliar ones.'
    }
  ],
  takeaway:'Attention chooses how to combine information from positions, while the final vocabulary distribution lets the decoder choose what to write.',
  check:{question:'Suppose Rosa and “train” get the same attention share. Must they contribute the same message? Does the Spanish word with the largest probability reveal which one mattered more?',answer:"No to both. At a quarter each, [3, 0] contributes [0.75, 0] and [0, 2] contributes [0, 0.5]. Multiple heads, shortcuts and later layers transform these messages before the vocabulary decision. Its winner cannot tell us how much each source word mattered.\n\nTry setting the share of both words to zero while holding the others fixed in a toy sum. You lose 0.75 from the first coordinate and 0.50 from the second. Which loss changes the next word depends on the model’s remaining computations."}
}
