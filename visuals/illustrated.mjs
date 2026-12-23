// Original teaching diagrams for an unnumbered web essay.
export default [
  {
    section:1,refs:[],h:287,label:'Operation in one encoder',min:1,max:2,step:1,value:1,
    alt:'The query from “her” receives messages from four positions in attention. The feed-forward operation processes four positions independently.',
    draw(v,g){
      const {text,tag,flow}=g
      let s=text(320,31,v===1?'Who can send information to “her”?':'Apply one function to each row',24)
      for(let i=0;i<4;i++){
        const x=95+i*150
        s+=tag(x,76,['Rosa','missed','her','train'][i],'#dceaff','#235cb4',135,46,24)
          +flow(x,106,v===1?395:x,185,i===2?'#6141c8':'#686982',3)
          +tag(x,221,'Row '+(i+1),i===2?'#6141c8':'#efedf5',i===2?'#fff':'#555571',132,46,23)
      }
      return s+text(320,276,v===1?'One of four queries shown':'No new links between rows',22)
    },
    readout:v=>v===1?'The third row can read every source row.':'The third row uses only its own updated description.',
    note:"Now We’re Encoding! The toy follows a token first into shared attention and then into an independent per-token transformation."
  },
  {
    section:2,refs:[],h:309,label:'Query row in the source sentence',min:1,max:4,step:1,value:3,
    alt:'A four-by-four matrix of invented attention percentages. A highlighted row follows the chosen query.',
    draw(v,g){
      const {text,rect}=g,words=['Rosa','missed','her','train']
      const rows=[[55,20,15,10],[25,20,5,50],[40,20,20,20],[10,30,20,40]]
      let s=text(80,31,'Query',22)
      for(let i=0;i<4;i++){
        const y=48+60*i
        s+=text(207+i*119,31,words[i],22,'#235cb4')
        if(i===v-1)s+=rect(13,y-3,611,56,'#eee8ff',8,'#6141c8')
        s+=text(81,y+33,words[i],22,i===v-1?'#4935a0':'#555571')
        rows[i].forEach((p,j)=>{
          const x=155+j*119
          s+=rect(x,y+2,104,46,'#fff',5)+rect(x,y+41,104*p/100,7,'#00796e',2)+text(x+52,y+30,p+'%',21)
        })
      }
      return s
    },
    readout:v=>['Rosa gives herself 55%.','“Missed” gives half its attention to “train”.','“Her” gives 40% to Rosa and 20% to each remaining word.','“Train” gives 40% to itself.'][v-1]+' The row totals 100%.',
    note:"Toy attention matrix after softmax. Move the query from “her” to Rosa and track who receives each weighted value. Every row normalizes over its own keys."
  },
  {
    section:3,refs:[],h:271,label:'Head to inspect at “her”',min:1,max:2,step:1,value:1,
    alt:'Two hypothetical heads give larger shares to different source words. Their output strips remain side by side.',
    draw(v,g){
      const {text,rect,tag}=g
      let s=text(320,28,'Share of attention from “her”',23)
      const row=v===1?[40,20,20,20]:[5,20,15,60]
      row.forEach((p,i)=>{
        const x=96+i*149
        s+=rect(x-40,143-p*1.25,80,p*1.25,v===1?'#6141c8':'#00796e',4)
          +text(x,133-p*1.25,p+'%',22)+text(x,173,['Rosa','missed','her','train'][i],22)
      })
      return s+tag(177,225,'Head 1 output',v===1?'#6141c8':'#eee8ff',v===1?'#fff':'#4935a0',271)+tag(463,225,'Head 2 output',v===2?'#00796e':'#d9f8f0',v===2?'#fff':'#00796e',271)
    },
    readout:v=>v===1?'Head 1 emphasizes Rosa at 40%. Its output occupies the first strip.':'Head 2 emphasizes “train” at 60%. The first strip remains available.',
    note:"The Beast With Many Heads. The two shown outputs are illustrative and concatenate before a learned projection, as the base model does with eight."
  },
  {
    section:4,refs:[],h:300,label:'Channel arrangement',min:1,max:2,step:1,value:1,
    alt:'An eight-column position map switches between grouped sine and cosine channels and interleaved pairs.',
    draw(v,g){
      const {text,rect}=g
      let s=text(320,29,v===1?'Grouped channels':'Interleaved pairs',24)
      for(let i=0;i<8;i++){
        const k=v===1?i%4:Math.floor(i/2),sin=v===1?i<4:i%2===0,x=88+i*66
        s+=text(x+30,65,(sin?'S':'C')+k,22)
        for(let j=0;j<8;j++){
          const a=(sin?Math.sin:Math.cos)(j/Math.pow(10,k))
          s+='<g opacity="'+(0.06+.94*Math.abs(a))+'">'+rect(x,78+j*23,60,20,a<0?'#ba3863':'#235cb4',3)+'</g>'
          if(!i)s+=text(48,95+j*23,j,19)
        }
      }
      return s+text(320,290,'S = sine     C = cosine     Rows = positions',22)
    },
    readout:v=>v===1?'S0 and C0 occupy columns 1 and 5.':'S0 and C0 occupy columns 1 and 2. Their values have stayed the same.',
    note:"The essay’s two position layouts. Both contain the same eight channels in this drawing. Blue marks positive values and pink marks negative ones."
  },
  {
    section:5,refs:[],h:242,label:'Update to the middle entry',min:-2,max:4,step:1,value:3,
    alt:'Three bars show the residual sum. A horizontal line marks their mean, which moves when only one input changes.',
    draw(v,g){
      const {text,line,rect}=g
      const y=n=>183-24*n,m=2+v/3
      let s=line(44,183,506,183)
      for(const [i,n] of [1,2+v,3].entries()){
        const x=70+i*153
        s+=rect(x,y(n),94,n*24,i===1?'#6141c8':'#235cb4',4)+text(x+47,219,n,24)
      }
      return s+line(40,y(m),504,y(m),'#00796e',5)+text(558,y(m)-6,'Mean',22,'#00796e')+text(558,y(m)+21,m.toFixed(2),22,'#00796e')
    },
    readout:v=>'The sum is [1, '+(2+v)+', 3]. Centering subtracts '+(2+v/3).toFixed(2)+' from all three entries.',
    note:"Toy residual sum from The Residuals, before normalization. The middle entry moves directly, and the new mean affects how all entries are normalized."
  },
  {
    section:6,refs:[],h:289,label:'Target position to predict',min:1,max:5,step:1,value:3,
    alt:'The complete source stays available. The visible shifted Spanish inputs stop at the row making the prediction.',
    draw(v,g){
      const {text,tag,line}=g
      let s=text(320,28,'Cross-attention sees the whole source',23)
      for(let i=0;i<4;i++)s+=tag(95+i*150,70,['Rosa','missed','her','train'][i],'#dceaff','#235cb4',141,46,23)
      s+=text(320,132,'Masked self-attention sees this prefix',22)
      for(let i=0;i<5;i++)s+=tag(76+i*122,177,i<v?['Start','Rosa','perdió','su','tren'][i]:'×',i<v?'#e6ddff':'#efedf5',i<v?'#4935a0':'#61667a',112,48,23)
      return s+line(21,213,21+122*v-13,213,'#6141c8',4)+text(320,261,'Predict  '+['Rosa','perdió','su','tren','End'][v-1],25,'#00796e')
    },
    readout:v=>'Position '+v+' reads '+v+' shifted inputs and predicts '+['“Rosa”.','“perdió”.','“su”.','“tren”.','the end marker.'][v-1],
    note:"The Decoder Side. The mask hides future input tokens from each prediction, with the reference answer shown beneath the mask for this walkthrough."
  },
  {
    section:7,refs:[],h:260,label:'Probability of the correct token (%)',min:5,max:95,step:5,value:50,
    alt:'A dot follows the negative logarithm curve. Losing probability close to zero is especially costly.',
    draw(v,g){
      const {text,path,circle,line}=g
      const x=p=>77+5.3*p,y=p=>201+52*Math.log(p/100)
      let s=text(321,27,'One-hot loss in nats',23)
      for(let i=0;i<=3;i++)s+=line(78,201-i*52,588,201-i*52,'#d9dbe8',2)+text(54,208-i*52,i,21)
      for(const p of [5,25,50,75,95])s+=text(x(p),240,p+'%',21)
      return s+path(Array.from({length:91},(_,i)=>(i?'L':'M')+x(i+5)+' '+y(i+5)).join(''),'#6141c8',4)
        +line(x(v),201,x(v),y(v),'#00796e',3)+circle(x(v),y(v),9,'#00796e','#fff')
    },
    readout:v=>'Loss '+(-Math.log(v/100)).toFixed(3)+' nats. The gradient for the correct token’s logit is '+(v/100-1).toFixed(2)+'.',
    note:"The Loss Function. Observe how the same increase in probability cuts more log loss when the correct token starts from a low probability."
  },
  {
    section:8,refs:[],h:246,label:'Chance of “tren” after “su” (%)',min:10,max:100,step:5,value:50,
    alt:'A two-branch search tree compares “su tren” with “el tren”. The first branch starts stronger but can finish weaker.',
    draw(v,g){
      const {text,flow,tag,rect}=g
      let s=tag(83,124,'perdió','#e6ddff','#4935a0',133)
      for(let i=0;i<2;i++){
        const y=64+i*122,p=i?.36:.006*v,c=i?'#235cb4':'#6141c8'
        s+=flow(152,124,206,y,c)+text(272,y-15,i?'el · 40%':'su · 60%',21,c)
          +text(272,y+18,'tren · '+(i?90:v)+'%',21)+rect(358,y-15,p*305,30,c,4)+text(586,y+8,(100*p).toFixed(0)+'%',23,c)
      }
      return s
    },
    readout:v=>'“Su tren” scores '+(.006*v).toFixed(2)+' against 0.36 for “el tren”. '+(v>60?'“Su tren” leads.':v===60?'The paths tie.':'“El tren” leads.'),
    note:"Invented branch probabilities for the beam search discussion. Compare the two equal-length products while the early preference stays fixed."
  },
  {
    section:3,refs:[],h:311,label:'First coordinate from the second head',min:0,max:2,step:.2,value:.4,
    alt:'Two heads each contribute two entries. Connecting lines show how a projection subtracts the first entries and adds the second entries.',
    draw(v,g){
      const {text,tag,path,circle}=g
      let s=text(150,28,'Head 1 · “her”',23,'#4935a0')+text(490,28,'Head 2 · “her”',23,'#235cb4')
      const x=[77,223,417,563],values=[1.4,.8,v,2]
      for(let i=0;i<4;i++){
        const c=i<2?'#4935a0':'#235cb4',to=i%2===0?161:479
        const w=3+values[i]*3
        s+=tag(x[i],77,values[i].toFixed(1),i<2?'#e6ddff':'#dceaff',c,122,52,25)
          +path('M'+x[i]+' 111C'+x[i]+' 159 '+to+' 164 '+to+' 198','#fff',w+6)
          +path('M'+x[i]+' 111C'+x[i]+' 159 '+to+' 164 '+to+' 198',c,w)
          +circle(to,199,6,c)
      }
      return s+tag(161,236,'1.4 − '+v.toFixed(1)+' = '+(1.4-v).toFixed(1),'#c8f2e6','#006b60',276,52,23)
        +tag(479,236,'0.8 + 2.0 = 2.8','#c8f2e6','#006b60',276,52,23)
        +text(320,297,'One projected row',23)
    },
    readout(v){
      return 'The joined row [1.4, 0.8, '+v.toFixed(1)+', 2] becomes ['+(1.4-v).toFixed(1)+', 2.8]. '+(v===1.4?'The first entries cancel.':'Only the first output changes in this example.')
    },
    note:'Our two-head exercise for The Beast With Many Heads. Line thickness follows the input magnitude. The first row comes from the walkthrough. The second row and projection are invented.'
  }
]
