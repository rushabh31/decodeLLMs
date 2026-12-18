// Companion illustrations for the December 2017 arXiv edition.
// Each draw and readout ships independently to the browser.
export default [
  {
    section: 2, refs: [['2',4]],
    alt: 'Two curves compare the weight of the first key with and without scaling. The unscaled curve flattens much earlier.',
    h: 308, label: 'First dot product, with the other fixed at 0',
    min: 0, max: 16, step: 0.5, value: 8,
    draw: (v,g) => {
      const {text,path,line,circle}=g
      const x=t=>96+t*30, y=(t,d)=>238-180*(2/(1+Math.exp(-t/d))-1)
      const purple='#6141c8',teal='#00796e'
      const graph=(d,ink)=>path(Array.from({length:161},(_,i)=>(i?'L':'M')+x(i/10)+' '+y(i/10,d).toFixed(2)).join(' '),ink,4)
        +circle(x(v),y(v,d),8,ink,'#fff',3)
      const key=(left,d,name,ink)=>circle(left,22,6,ink)
        +text(left+15,30,name+'  '+(100/(1+Math.exp(-v/d))).toFixed(2)+'%',23,ink,600,'start')
      return key(53,1,'Raw',purple)+key(330,8,'Divided by 8',teal)
        +[100,75,50].map(p=>{
          const pos=58+(100-p)*3.6
          return line(96,pos,576,pos,'#dcdce9',2)+text(80,pos+7,p+'%',21,'#555571',600,'end')
        }).join('')
        +line(x(v),50,x(v),238,'#868ba4',2)
        +graph(1,purple)+graph(8,teal)
        +[0,4,8,12,16].map(t=>text(x(t),265,t,22)).join('')
        +text(335,299,'First dot product',22)
    },
    readout: v=>{
      const p=d=>(100/(1+Math.exp(-v/d))).toFixed(3)
      return 'First key with no scaling, '+p(1)+'%. After dividing by 8, '+p(8)+'%. '+(v===0?'Both keys tie.':'The second key keeps more weight after scaling.')
    },
    note:'Figure 2, left. This two-key exercise isolates the scaling step before softmax. Compare 8 and 9 on each curve. Rounded values near 100% can conceal tiny changes.'
  },
  {
    section: 3, refs: [['1',3]],
    alt: 'An encoder and a decoder meet through cross-attention. A companion grid highlights the keys available to one query as the route changes.',
    h: 386, label: 'Attention route', min: 1, max: 3, step: 1, value: 3,
    draw: (v,g)=>{
      const {text,tag,path,line,flow,rect}=g
      const purple='#6141c8',blue='#285db5',teal='#00796e',dim='#85849b'
      const c=[dim,blue,purple,teal][v]
      const active=i=>v===i?c:dim
      const part=(x,y,s,i,w=144)=>tag(x,y,s,i===v?c:'#f1effa',i===v?'#fff':'#4d5069',w,43,21)
      const skip=(x,y,dx)=>path('M'+x+' '+(y+25)+'h'+dx+'v-50h'+(-dx),'#9b9cb4',2)
      const n=v===1?6:4,m=v===2?4:6,sel=v===1?2:1
      return text(94,31,'Encoder',23,blue)+text(292,31,'Decoder',23,purple)
        +text(94,67,'× 6',22)+text(292,67,'× 6',22)
        +line(94,175,94,222,dim,3)+line(292,75,292,314,dim,3)
        +path('M94 113V97H189V198H212',active(3),3)
        +flow(188,198,213,198,active(3))
        +part(94,136,'Feed-forward',0)+part(94,253,'Self',1)
        +skip(94,136,-82)+skip(94,253,-82)
        +part(292,106,'Feed-forward',0)+part(292,198,'Cross',3)+part(292,278,'Masked self',2)
        +skip(292,106,82)+skip(292,198,82)+skip(292,278,82)
        +flow(94,319,94,281,active(1))+flow(292,329,292,303,active(2))
        +flow(94,222,94,161,active(1))
        +text(94,354,'Source',23,blue)+text(292,354,'Prefix',23,purple)
        +text(509,55,'Keys',22,c)
        +Array.from({length:n},(_,i)=>Array.from({length:m},(_,j)=>{
          const x=510+(j-(m-1)/2)*35, y=99+i*35,ok=v!==2||j<=i
          return rect(x-15,y-15,30,30,ok?(sel===i?c:'#e0e1f0'):'#f6f6fa',6)
            +(!ok?path('M'+(x-5)+' '+(y-5)+'l10 10m0-10l-10 10','#9193a9',2.2):'')
        }).join('')).join('')
        +text(509,320,'Query '+(sel+1),22,c)
        +text(509,353,(v===2?2:6)+' keys visible',21)
    },
    readout: v=>[
      'Encoder self-attention. English row 3, “make”, can read all six English keys.',
      'Masked self-attention. The second decoder row sees the start marker and “Neue”. Crosses mark future inputs.',
      'Cross-attention. The second German query can use all six English keys, including “difficult”.'
    ][v-1],
    note:'Figure 1, redrawn around the three routes. Read upward. Shortcuts wrap each operation. The grid uses our six English and four decoder inputs. The embedding, normalization and output steps are omitted here.'
  },
  {
    section: 3, refs: [['2',4]],
    alt:'Eight parallel attention heads feed eight adjoining 64-number strips. A highlighted strip enters a shared output projection.',
    h: 296, label: 'Head to follow', min: 1, max: 8, step: 1, value: 3,
    draw:(v,g)=>{
      const {text,rect,path,flow,circle}=g
      const x=i=>75+70*i, start=x(v-1)
      return text(320,26,'Same input rows',23)
        +path('M320 37V47H75M320 47H565','#ababcc',2)
        +Array.from({length:8},(_,i)=>{
          const on=i===v-1,left=x(i),ink=on?'#6141c8':'#b5abd8'
          return path('M'+left+' 47V65',ink,3)
            +rect(left-26,65,52,48,on?'#6141c8':'#eeeafa',9)
            +text(left,97,i+1,24,on?'#fff':'#545573')
            +path('M'+left+' 113V141',ink,3)
            +rect(left-34,141,68,30,on?'#6141c8':'#cdc3f7',4)
        }).join('')
        +flow(start,115,start,138,'#6141c8',3)
        +path('M41 179Q41 191 320 191Q599 191 599 179','#9697b8',2.5)
        +flow(320,191,320,233,'#00796e',3)
        +text(289,220,'Mix all 512 entries',22,'#00796e',600,'end')
        +rect(41,242,558,46,'#c8f2e6',9)+text(320,273,'One output row with 512 entries',23,'#006d63')
    },
    readout:v=>'Head '+v+' contributes entries '+((v-1)*64+1)+' through '+v*64+' before the output projection. After mixing, any output entry can use this head.',
    note:'Figure 2, right. Track one query through eight heads. Each uses its own query, key and value projections. The strips show coordinate counts, with no claim that a real head has one fixed job.'
  },
  {
    section:4, refs:[],
    alt:'A two-entry row expands into three intermediate signals. ReLU cuts off negative signals before a projection and a shortcut sum.',
    h:315, label:'First input coordinate',min:0,max:4,step:0.5,value:2,
    draw:(v,g)=>{
      const {text,line,rect,circle,path}=g
      const raw=[v+1,1-v,2*v], relu=raw.map(n=>Math.max(0,n))
      const proj=[relu[0]-relu[1],relu[2]-relu[0]]
      const out=[v+proj[0],1+proj[1]]
      const bars=(x,y,n,ink)=>{
        const end=x+n*22
        return line(x-78,y,x+179,y,'#e6e6f0',2)
          +rect(Math.min(x,end),y-11,Math.abs(n*22),22,n<0?'#bc3463':ink,6)
          +line(x,y-17,x,y+17,'#44465e',2)
          +circle(end,y,4,n<0?'#bc3463':ink)
          +text(x+183,y+7,n,21,n<0?'#b12f61':ink,600,'start')
      }
      return text(160,27,'After expansion',23,'#285db5')+text(471,27,'After ReLU',23,'#00796e')
        +raw.map((r,j)=>bars(87,67+j*48,r,'#285db5')+bars(407,67+j*48,relu[j],'#00796e')).join('')
        +path('M160 191V203H480V191','#9598b1',2)
        +text(320,237,'Project to two entries, then add the input',22)
        +rect(51,255,538,54,'#eee8ff',11)
        +text(320,291,'['+proj.join(', ')+']   +   ['+v+', 1]   =   ['+out.join(', ')+']',26,'#4935a0')
    },
    readout:v=>{
      const a=Math.max(0,1-v)
      return 'The second signal, '+(1-v)+', becomes '+a+'. After the shortcut, the row is ['+(2*v+1-a)+', '+v+'] before normalization.'
    },
    note:'Worked example for Equation 2. The black tick is zero. Move the first input past 1 to see the middle signal switch off. The two panels use the same scale.'
  },
  {
    section:7,refs:[],
    alt:'Two loss curves use the same three-word predictions. The smoothed loss reaches its minimum at 90% confidence, then increases while the single-answer loss keeps falling.',
    h:324,label:'Probability given to “das” (%)',min:50,max:99,step:1,value:90,
    draw:(v,g)=>{
      const {text,circle,path,line,rect}=g
      const x=p=>87+(p-50)*10
      const cost=(p,s)=>-(1-s)*Math.log(p/100)-s*Math.log((100-p)/200)
      const y=(p,s)=>263-210*cost(p,s)/.8
      const curve=(s,ink)=>path(Array.from({length:197},(_,i)=>{
        const p=50+i/4
        return (i?'L':'M')+x(p)+' '+y(p,s).toFixed(2)
      }).join(''),ink,4)+circle(x(v),y(v,s),8,ink,'#fff',2)
      return text(80,29,'Loss',22)
        +text(276,29,'Single answer',22,'#6141c8')
        +text(480,29,'Smoothed',22,'#00796e')
        +rect(x(90),53,x(99)-x(90),210,'#f3f1fb',2)
        +[0,.4,.8].map(c=>line(87,263-c*262.5,577,263-c*262.5,'#d5d5e5',2)
          +text(68,270-c*262.5,c,21,'#555571',600,'end')).join('')
        +line(x(v),53,x(v),263,'#87899e',2)
        +curve(0,'#6141c8')+curve(.1,'#00796e')
        +[50,60,70,80,90,99].map(p=>text(x(p),294,p+'%',21)).join('')
    },
    readout:v=>{
      const l=-Math.log(v/100),s=.9*l-.1*Math.log((100-v)/200)
      return 'Single answer loss '+l.toFixed(3)+'. Smoothed loss '+s.toFixed(3)+'. Each alternative gets '+(100-v)/2+'%.'
    },
    note:'Toy vocabulary, following §5.4. Both curves use the same prediction. The shaded region starts at the 90% target for “das”. Compare the two losses at 90% and 99%.'
  },
  {
    section:9, refs:[],
    alt:'A scatterplot places six English-to-German translation systems by training work and BLEU. A vertical budget cutoff highlights affordable systems.',
    label:'Training budget, in units of 10¹⁸ operations', min:3, max:80, step:1, value:23, h:352,
    draw:(v,g)=>{
      const {text,circle,line,rect}=g
      const x=w=>98+6.2*w, y=b=>276-(b-24)*45
      const rows=[[3.3,27.3,'Base'],[9.6,25.16,'ConvS2S'],[20,26.03,'MoE'],[23,28.4,'Big'],[23,24.6,'GNMT + RL'],[77,26.36,'ConvS2S ensemble']]
      const best=rows.filter(([work])=>work<=v).sort((a,b)=>b[1]-a[1])[0]
      return text(81,27,'BLEU',22)
        +rect(98,45,x(v)-98,231,'#edfaf6',1)
        +[24,25,26,27,28,29].map(b=>line(98,y(b),594,y(b),'#d5d5e5',1.6)+text(79,y(b)+7,b,21,'#555571',600,'end')).join('')
        +[0,20,40,60,80].map(w=>text(x(w),303,w,21)).join('')
        +text(340,342,'Training work (× 10¹⁸ operations)',23)
        +line(x(v),42,x(v),276,'#00796e',3)
        +rows.map((row,i)=>{
          const [w,b,name]=row,ink=best===row?'#00796e':w<=v?'#6141c8':'#61667a'
          return circle(x(w),y(b),best===row?10:7,w<=v?ink:'#fff',ink,3)
            +text(x(w)+(i===5?-16:17),y(b)+7,name,21,ink,600,i===5?'end':'start').replace('<text ','<text stroke="#faf9ff" stroke-width="6" paint-order="stroke" ')
        }).join('')
    },
    readout:v=>{
      const count=[3.3,9.6,20,23,23,77].filter(work=>work<=v).length
      if(!count)return 'Even the base Transformer exceeds this budget.'
      const best=v<23?'Transformer base leads at 27.3 BLEU.':'Transformer big leads at 28.4 BLEU.'
      return count+' of 6 systems fit the budget. '+best
    },
    note:'Selected systems on the German test in Table 2. Move the line to admit more training work. The larger dot marks the highest score within budget. The paper estimated training cost and did not hold every other factor fixed.'
  },
  {
    section:10,refs:[],
    alt:'The same strip of 512 coordinates splits into different numbers of heads. The highlighted dot shows the corresponding measured development score.',
    h:320,label:'Head setting, from 1 to 32 heads',min:1,max:5,step:1,value:3,
    draw:(v,g)=>{
      const {text,rect,line,circle}=g
      const counts=[1,4,8,16,32],scores=[24.9,25.5,25.8,25.8,25.4],n=counts[v-1]
      const x=i=>146+107*i, y=b=>261-(b-24.8)*121
      return text(320,28,n+(n===1?' head':' heads')+' × '+512/n+' coordinates = 512',24,'#4935a0')
        +Array.from({length:n},(_,i)=>rect(50+540*i/n,47,540/n-2,35,i%2?'#9782ed':'#6141c8',4)).join('')
        +text(49,119,'BLEU',21)
        +[24.8,25.3,25.8].map(b=>text(91,y(b)+7,b,21,'#555571',600,'end')
          +line(102,y(b),604,y(b),'#dcdce7',2)).join('')
        +line(x(v-1),y(scores[v-1]),x(v-1),270,'#00796e',3)
        +scores.map((b,i)=>circle(x(i),y(b),v===i+1?10:7,v===i+1?'#00796e':'#fff',v===i+1?'#00796e':'#6141c8',3)
          +text(x(i),299,counts[i],23,v===i+1?'#00796e':'#202238')).join('')
        +text(44,299,'Heads',21)
    },
    readout:v=>{
      const n=[1,4,8,16,32][v-1]
      return n+(n===1?' head of width ':' heads of width ')+512/n+' scored '+[24.9,25.5,25.8,25.8,25.4][v-1]+' BLEU. '+(v===3||v===4?'Eight and sixteen tied in these runs.':'The best tested score was 25.8.')
    },
    note:'Table 3(A), including the base setting. The five positions are five experiments. Each time the head count changes, the width available to each head changes too.'
  },
  {
    section:11,refs:[],
    alt:'A bracketed sentence appears piece by piece. The stack below records which phrases still need a closing bracket.',
    label:'Symbols written by the decoder',min:0,max:9,step:1,value:4,h:313,
    draw:(v,g)=>{
      const {text,rect,line,path,tag}=g
      const symbols=['(S','(NP','New','laws',')','(VP','matter',')',')']
      const widths=[49,72,73,75,32,70,94,32,32]
      const stack=[]
      let x=36
      const sequence=symbols.map((s,i)=>{
        const w=widths[i],show=i<v
        const ink=i===0||i===8?'#6141c8':i<5?'#285db5':'#00796e'
        if(show&&s.startsWith('(')) stack.push([s.slice(1),ink])
        else if(show&&s===')')stack.pop()
        const token=rect(x,58,w,43,show?ink:'#efeff6',7)
          +text(x+w/2,87,show?s:'·',21,show?'#fff':'#8c8da2')
          +(i===v-1?line(x+2,110,x+w-2,110,'#202238',3):'')
        x+=w+4
        return token
      }).join('')
      return text(320,30,'Decoder output',24)+sequence
        +text(166,157,'Open phrases',23)
        +path('M53 175V296H279V175','#82849e',3)
        +stack.map(([name,ink],i)=>tag(166,267-i*54,name,ink,'#fff',198,44,23)).join('')
        +text(459,157,'Next action',23)
        +text(459,223,['Open sentence','Open noun phrase','Write “New”','Write “laws”','Close noun phrase','Open verb phrase','Write “matter”','Close verb phrase','Close sentence','Finished'][v],23,'#4935a0')
        +text(459,267,stack.length+' still open',22,'#555571')
    },
    readout:v=>[
      'Start with no open phrases.','S opens the sentence.','NP opens a noun phrase inside the sentence.',
      '“New” belongs to the open noun phrase.','“Laws” completes the words in that phrase.',
      'Close NP first. S is still open.','VP opens a verb phrase inside the sentence.',
      '“Matter” belongs to the verb phrase.','Close VP. The sentence still needs a final bracket.',
      'Every opening bracket has a matching close. The full tree is complete.'
    ][v],
    note:'A toy serialization of the tree in §6.3’s task. Each opening bracket and its label count as one symbol. The stack is a reading aid. The paper does not add a stack to the Transformer.'
  },
  {
    section:12,refs:[['3',13]],
    alt:'Curved links from “making” reach “more” and “difficult” only when the teaching window includes the distant words.',
    label:'Words to the right directly available to “making”',min:1,max:7,step:1,value:7,h:268,
    draw:(v,g)=>{
      const {text,path,rect,circle,line}=g
      const words=['making','the','registration','or','voting','process','more','difficult']
      const widths=[87,42,118,30,69,83,61,82]
      let x=20
      const xs=widths.map(w=>{const t=x+w/2;x+=w+4;return t})
      const stop=xs[v]+widths[v]/2
      const arc=(i,h,color)=>{
        const y=i===7?161:162
        const active=i<=v
        return path('M'+xs[0]+' '+y+' C'+xs[0]+' '+h+' '+xs[i]+' '+h+' '+xs[i]+' '+y,active?color:'#d1d3e1',active?6:2)
          +(active?circle(xs[i],y,6,color):path('M'+(xs[i]-6)+' 154l12 12m0-12l-12 12','#8688a3',2))
      }
      return text(320,26,'One query across a long phrase',23)
        +arc(7,12,'#6141c8')+arc(6,69,'#00796e')
        +words.map((w,i)=>rect(xs[i]-widths[i]/2,173,widths[i],43,i===0?'#6141c8':i>v?'#f4f4f8':i>5?'#c8f2e6':'#eee8ff',5)
          +text(xs[i],202,w,21,i===0?'#fff':i<=v?'#202238':'#686982')).join('')
        +line(20,225,stop,225,'#6141c8',3)
        +text(320,257,(v<6?'No direct links to the ending':v===6?'“More” is now in reach':'Both words are in reach'),22,'#4935a0')
    },
    readout:v=>v<6?'The hypothetical window ends at “'+['','the','registration','or','voting','process'][v]+'”. Reaching either clue would need more layers.':v===6?'“More” is available, but “difficult” is one position too far.':'“Making” can reach both “more” and “difficult” in one layer.',
    note:'Figure 3 shows long links from “making” in encoder layer five. The shrinking local window is our counterfactual experiment. The authors used full attention. Lines show selected links without reporting numerical weights.'
  },
  {
    section:12,refs:[['4',14]],
    alt:'The query “its” points to “Law” on the left and “application” on the right. A second row mixes two invented value coordinates.',
    label:'Toy share on “Law” (%)',min:0,max:100,step:5,value:75,h:298,
    draw:(v,g)=>{
      const {text,tag,path,circle,rect}=g
      const p=v/100
      const link=(x,ink,s)=>s===0?'':path('M320 118Q'+(x+320)/2+' 36 '+x+' 118',ink,1+8*s)+circle(x,118,5,ink)
      return text(320,25,'Whose application?',24)
        +link(96,'#285db5',p)+link(532,'#00796e',1-p)
        +text(194,58,v+'%',23,'#285db5')
        +text(448,58,100-v+'%',23,'#00796e')
        +tag(96,149,'Law','#dceaff','#285db5',126,46,24)
        +text(208,154,'…',22)+tag(320,149,'its','#6141c8','#fff',87,46,24)
        +tag(532,149,'application','#c8f2e6','#00796e',171,46,23)
        +text(96,205,'Value 2',22,'#285db5')
        +text(532,205,'Value 6',22,'#00796e')
        +rect(87,226,466,60,'#f2efff',12)
        +text(320,265,(2*p).toFixed(2)+'  +  '+(6*(1-p)).toFixed(2)+'  =  '+(6-4*p).toFixed(2),26,'#4935a0')
    },
    readout:v=>'“Law” contributes '+(2*v/100).toFixed(2)+' and “application” contributes '+(6*(1-v/100)).toFixed(2)+'. Together they give '+(6-4*v/100).toFixed(2)+' in this coordinate.',
    note:'Figure 4 isolates the “its” query for heads 5 and 6. This exercise combines the two salient targets in a fictional single head. The shares and values are invented. A strong link alone cannot establish what the model inferred.'
  },
  {
    section:12,refs:[['5',15]],
    alt:'Two attention heads read the same phrase. One groups “this is what” separately from “we are”, while another sends all five queries toward “missing”.',
    label:'Query word in “this is what we are”',min:1,max:5,step:1,value:3,h:337,
    draw:(v,g)=>{
      const {text,rect,path,circle}=g
      const words=['this','is','what','we','are','missing']
      const x=i=>70+96*i
      const row=(y,ink,name,targets)=>{
        const destination=targets[v-1]
        const arc=(i,on)=>{
          const start=x(i),end=x(targets[i])
          const d=start===end?'M'+(start-14)+' '+(y-24)+'c-25-55 53-55 28 0':
            'M'+start+' '+(y-24)+'Q'+((start+end)/2)+' '+(y-104)+' '+end+' '+(y-24)
          return path(d,on?ink:'#cfd1de',on?5:2)
            +(on?circle(start===end?end+14:end,y-24,6,ink):'')
        }
        return text(18,y-72,name,22,ink,600,'start')
          +targets.map((_,i)=>i===v-1?'':arc(i,false)).join('')
          +arc(v-1,true)
          +words.map((word,i)=>rect(x(i)-46,y-17,92,41,i===v-1?ink:'#fff',7,i===destination?ink:'#e6e6ef',i===destination?3:1)
            +text(x(i),y+11,word,21,i===v-1?'#fff':'#202238')
            +(i===destination?path('M'+(x(i)-21)+' '+(y+33)+'h42',ink,4):'')).join('')
      }
      return row(102,'#b52e62','First head',[2,2,2,5,5])
        +row(250,'#00796e','Second head',[5,5,5,5,5])
        +text(320,325,'Filled = query     Underlined = selected key',21,'#555571')
    },
    readout:v=>{
      const q=['this','is','what','we','are'][v-1]
      return 'From “'+q+'”, '+(v<=3?'one prominent link goes to “what” in the first head and “missing” in the second.':'both heads have a prominent link to “missing”.')
    },
    note:'Figure 5 compares two other heads in layer five. These are selected visible connections in the same six-word excerpt, redrawn without exact weights. Agreement on one query need not extend to the next.'
  },
  {
    section:3, refs:[], label:'Projection and output entry',min:1,max:6,step:1,value:1,h:353,
    alt:'One input row is multiplied by three small matrices. Highlighting a column identifies the two products that fill one output entry.',
    draw(v,g){
      const {text,rect,line,flow}=g
      const k=Math.floor((v-1)/2),j=(v-1)%2
      const matrices=[[[0,2],[1,-1]],[[1,0],[0,1]],[[2,-1],[0,.5]]]
      const m=matrices[k],a=m[0][j],b=m[1][j]
      const name=['Query','Key','Value'],ink=['#4935a0','#235cb4','#00796e']
      let s=text(101,32,'Input',23)+text(322,32,name[k]+' matrix',22,ink[k])+text(540,32,name[k]+' row',22,ink[k])
      for(const i of [0,1]){
        s+=rect(32+70*i,92,64,51,'#e6ddff',6)+text(64+70*i,126,i+1,24)
        for(const r of [0,1]){
          const x=251+73*i,y=60+62*r
          s+=rect(x,y,67,54,i===j?ink[k]:'#eeedf5',6)
            +text(x+33,y+36,m[r][i],24,i===j?'white':'#555571')
        }
        const answer=m[0][i]+2*m[1][i]
        s+=rect(470+71*i,92,64,51,i===j?ink[k]:'#eeedf5',6)
          +text(502+i*71,126,answer,24,i===j?'white':'#555571')
      }
      s+=text(211,125,'×',28)+flow(409,117,453,117,ink[k])
        +line(30,202,610,202,'#dcdaec',2)
        +text(320,241,'Column '+(j+1)+' makes entry '+(j+1),23,ink[k])
        +rect(57,263,526,66,'#f1effa',9)
      const show=n=>n<0?'(−'+Math.abs(n)+')':n
      return s+text(320,305,'1 × '+show(a)+'  +  2 × '+show(b)+'  =  '+(a+2*b),26,ink[k])
    },
    readout(v){
      const k=Math.floor((v-1)/2),j=(v-1)%2
      return ['Query','Key','Value'][k]+' entry '+(j+1)+' is '+[2,0,1,2,2,0][v-1]+'. The input stays [1, 2] while the selected column changes.'
    },
    note:'A separate two-entry illustration of the learned projections in §3.2.2. In the base model each input has 512 entries and each projection has 64 output columns.'
  }
]
