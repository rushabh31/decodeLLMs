export default {
  id:'illustrated', title:'The Illustrated Transformer', authors:'Jay Alammar', year:2018,
  source:'https://jalammar.github.io/illustrated-transformer/',
  intro:"Follow Alammar’s explanation of how one English sentence becomes Spanish. We will keep coming back to the same draft while we take apart how the program reads the source.",
  sections:[
    {
      heading:"Which words can the decoder read after writing “Rosa”?",
      text:"The English sentence has four words. The **encoder** is the part that makes a row of numbers for each word, including clues it gathered from the rest of the source. The **decoder** receives those rows and predicts the next Spanish word using its own draft. Pause after “Rosa.” The English “missed,” “her” and “train” can all inform the choice. Once the draft adds “perdió,” the next turn can also read that new word.",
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
        readout:v=>'All four English words are available. The Spanish draft continues with '+['“Rosa”.','“perdió”.','“su”.','“tren”.','the end marker.'][v],
        note:"Invented translation following the essay’s high-level route. Word positions need not align between languages."
      }
    },
    {
      heading:"What goes into the first row for “her”?",
      text:"First look up a starter row for “her.” That learned row of numbers is its **embedding**. A second row describes its place in the sentence with numbers from repeating waves called sine and cosine. To see the addition, put a word at the first position, numbered zero, and use [0, 1] from the two waves. Add it to a tiny starter row [1, 0] to give [1, 1]. Move the word to a different slot and the position numbers change.\nThis exercise treats a whole word as one **token**, a piece the program reads. A real vocabulary can break some words into smaller pieces.",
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
        note:"Two invented coordinates after the essay’s position illustration. The dot’s height represents sine and its horizontal offset represents cosine."
      },
      after:"Only the first stage looks up the words to get their starting rows. Every later stage takes the rows its predecessor already changed."
    },
    {
      heading:"How does “her” choose how much to read?",
      text:"In one attention calculation, use learned rules to make small rows of numbers. The **query** for “her” describes what clue we are looking for. The **key** for each word describes what clue it might offer. Compare each key with the query by multiplying corresponding coordinates and adding. The sum is the **dot product**. Divide by the square root of the number of entries in the row, then raise a number called e, about 2.72, to the new score. Suppose the resulting positive amounts are 2, 1, 1 and 1. Softmax divides each by their total. Rosa gets 2/5 = 40% and each other position gets 20%.\nRaise Rosa’s positive weight to 4. Its share becomes 4/7, while the other three each fall to 1/7 even though their own weights are unchanged.",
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
        note:"Invented post-exponential attention weights. The corresponding scaled scores are ln(weight) for Rosa and zero for the other words."
      },
      aside:{title:'Where did the scaling enter?',formula:'score = (query · key) / √(key width)',body:"The head illustrated in the essay uses 64 key entries. The scaling divides its dot product by √64 = 8. It keeps one score from taking nearly the whole probability mass too early.",ref:'Self-Attention in Detail'}
    },
    {
      heading:"How much information does a 40% share carry?",
      text:"Put the shares back at 40%, 20%, 20% and 20%. Rosa’s **value** [3, 0] contributes [1.2, 0] to the sum. The other values are [0, 1] for “missed,” [1, 1] for “her” and [0, 2] for “train.” The first output coordinate adds to 1.4 and the second to 0.8. Drop Rosa’s first value to zero without changing its share. The first result falls to 0.2 and the second stays at 0.8.",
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
        note:"Invented value rows. Both coordinate bars use the same scale. The colored parts add in source-word order."
      },
      after:"Other heads can make different mixtures. The model joins and projects the mixtures, and a residual route carries the old row to the layer’s addition."
    },
    {
      heading:"Where do scores for Spanish tokens come from?",
      text:"After “Rosa perdió,” the decoder can ask for clues from the English encoder’s updated rows. Asking across the two parts is called **cross-attention**. The resulting decoder row is projected to a score for each vocabulary item. A raw score is also called a **logit**. For “su” with raw score 1 and two alternatives at 0, softmax gives e/(e + 1 + 1) ≈ 58%. Set its logit to zero and all three tie.\nThe vocabulary softmax distributes probability over possible output tokens. The earlier softmax distributed shares over source positions. If “su” is chosen, it becomes another item in the prefix before the next prediction.",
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
        note:"Invented three-candidate scoring example for the essay’s final linear and softmax stage."
      },
      after:"Our example can continue to “tren,” then an end marker. One toy sentence explains the computation, while translation quality requires a held-out dataset and scoring procedure."
    }
  ],
  takeaway:"The encoder mixes clues across the whole source sentence. The decoder uses those clues and the words it has already written to choose what comes next.",
  check:{question:"At equal 25% attention share, does [3, 0] for Rosa carry the same information as [0, 2] for “train”? Can the highest-scoring Spanish word identify which input was most influential?",answer:"Rosa contributes [0.75, 0] and train adds [0, 0.5]. Equal shares can deliver different coordinates. Other heads, residuals and later layers transform the result before the vocabulary output, so that ranking alone cannot establish the causal effect of either word."}
}
