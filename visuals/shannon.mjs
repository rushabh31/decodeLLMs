export default [
  {
    section: 1, refs: [['3',8],['4',8],['5',9]],
    label: 'Source rule', min: 1, max: 5, step: 1, value: 2, h: 285,
    alt: 'Switch between independent letters, three preceding-letter states and a source that emits whole words.',
    draw(v,g) {
      const {text,rect,tag,arrow}=g
      const data=[
        ['Independent letters',[['A',.4],['B',.1],['C',.2],['D',.2],['E',.1]]],
        ['Previous letter A',[['A',0],['B',.8],['C',.2]]],
        ['Previous letter B',[['A',.5],['B',.5],['C',0]]],
        ['Previous letter C',[['A',.5],['B',.4],['C',.1]]],
        ['Independent words',[['A',.1],['BEBE',.16],['CABED',.11],['DEED',.15],['12 others',.48]]]
      ][v-1]
      return tag(148,114,data[0],'#e6ddff','#4935a0',252,51,22)+arrow(278,114,318,114)
        +data[1].map(([word,p],i)=>{
          const y=40+i*44
          return text(330,y+10,word,21,'#202238',650,'start')+rect(449,y-9,p*150,24,'#c8f2e6',4)
            +text(452+p*150,y+10,Math.round(p*100)+'%',21,'#00796e',650,'start')
        }).join('')
        +text(320,271,'The source draws from the displayed distribution',21)
    },
    readout(v) {return ['Letter probabilities stay the same after every draw.','After A, B has probability 80%.','After B, A and B each have probability 50%.','After C, A has probability 50%, B 40%, and C 10%.','The source chooses a whole word, emits its letters, then a space.'][v-1]},
    note: 'Figures 3–5 redrawn as probability strips. Settings two to four visit different states of Figure 4. Figure 5 assigns the branch probabilities of whole words, whose remaining twelve choices are grouped here.'
  },
  {
    section: 1, refs: [['6',10],['7',11]],
    label: 'Chance of taking the two-outcome branch (%)', min: 5,max:95,step:5,value:50,h:262,
    alt:'A two-stage choice splits probability between one direct outcome and two sub-outcomes. An entropy curve updates with the first split.',
    draw(v,g) {
      const {text,path,line,circle}=g
      const p=v/100
      const h=q=>q===0||q===1?0:-q*Math.log2(q)-(1-q)*Math.log2(1-q)
      const x=q=>417+174*q, y=q=>191-128*h(q)
      const pts=Array.from({length:41},(_,i)=>[x(i/40),y(i/40)])
      return text(106,33,'First choice',22)+text(241,33,'Outcome',22)
        +path('M44 126L130 70H245M44 126L130 155L245 132M130 155L245 192','#6746ce',3)
        +text(91,72,(100-v)+'%',21,'#6746ce')+text(89,165,v+'%',21,'#6746ce')
        +text(164,132,'⅔',21,'#6746ce')+text(165,199,'⅓',21,'#6746ce')
        +text(292,76,(100-v)+'%',22)
        +text(292,139,(v*2/3).toFixed(1)+'%',22)
        +text(292,199,(v/3).toFixed(1)+'%',22)
        +text(504,33,'First choice entropy',22)
        +line(417,62,417,191)+line(417,191,591,191)+path(pts.map(([a,b],i)=>(i?'L':'M')+a+' '+b).join(' '),'#00796e',3)
        +circle(x(p),y(p),7,'#00796e','#fff',2)
        +text(417,222,'0%',21)+text(504,222,'50%',21)+text(591,222,'100%',21)
    },
    readout(v) {
      const p=v/100, h=q=>-q*Math.log2(q)-(1-q)*Math.log2(1-q)
      return 'First choice entropy '+h(p).toFixed(2)+' bits. Add '+(p*h(2/3)).toFixed(2)+' bits for the weighted second choice.'
    },
    note:'At 50%, the branch chances match Figure 6. Figure 7 is the binary entropy of the first choice. Only the second branch pays for the additional choice.'
  },
  {
    section:2, refs:[['2',4]], label:'Previous symbol was a space',min:0,max:1,step:1,value:1,h:230,
    alt:'The legal next symbols in a noiseless telegraph depend on whether the last symbol was a space.',
    draw(v,g) {
      const {text,tag,path,flow}=g
      return text(320,35,'Legal next signals',25)
        +tag(153,111,'After a space','#dceaff','#285db5',213,51,23)
        +tag(488,111,'After dot or dash','#e6ddff','#4935a0',245,51,23)
        +(v?flow(268,111,355,111,'#00796e',4):path('M607 111C629 38 353 42 365 92','#00796e',4))
        +(v?'':flow(365,145,268,145,'#00796e',4))
        +text(320,191,v?'Dot or dash only':'Dot, dash, letter space, or word space',24,'#00796e')
    },
    readout(v) {return v?'A space must be followed by dot or dash.':'Dot or dash stays in this state. A space switches to the other state.'},
    note:'Figure 2 redrawn. When symbols are constrained, count legal strings of a given duration rather than all imaginable strings.'
  },
  {
    section:3, refs:[['1',2],['8',21]], label:'Turn on the correction link',min:0,max:1,step:1,value:1,h:257,
    alt:'A source and receiver carry a message with an illustrative error. An observer with access to both sends a correction.',
    draw(v,g) {
      const {text,tag,line,flow}=g
      return tag(102,163,'Sent 110','#e6ddff','#4935a0',157,47,23)
        +flow(187,163,241,163)
        +tag(321,163,'Got 100','#ffdeeb','#b52e62',155,47,23)
        +flow(406,163,451,163)
        +tag(534,163,v?'Use 110':'Use 100',v?'#c8f2e6':'#ffdeeb',v?'#00796e':'#b52e62',154,47,23)
        +tag(321,47,'Observer','#dceaff','#285db5',168,46,23)
        +line(119,134,246,63,'#285db5',2)+line(321,134,321,73,'#285db5',2)
        +(v?flow(410,50,520,133,'#00796e',3):'')
        +text(320,227,v?'Side message says “flip the middle bit.”':'Noise changed the middle bit.',23)
    },
    readout(v) {return v?'The observer compares both strings, identifies the middle flip and corrects 100 to 110.':'The receiver only has 100 and cannot tell which bit changed.'},
    note:'A toy trace of the general channel in Figure 1 and the correction channel in Figure 8. Shannon measures the average extra information the side link must carry over long messages.'
  },
  {
    section:3, refs:[['9',22],['10',23]], label:'Input rate (bits per use)',min:0,max:1.8,step:.1,value:1.3,h:257,
    alt:'A rate and residual uncertainty chart marks the impossibility boundary. A fan illustrates multiple plausible causes for one received sequence.',
    draw(v,g) {
      const {text,path,line,circle}=g
      const X=x=>61+137*x,Y=y=>183-115*y,rem=Math.max(0,v-1)
      return text(35,28,'Uncertainty left',22,'#202238',650,'start')
        +path('M61 183H198L307.6 91V52H61Z','none',0,'#e6ddff')
        +line(61,52,61,183)+line(61,183,308,183)+path('M61 183H198L307.6 91','#6746ce',3)
        +circle(X(v),Y(rem),8,'#6746ce','#fff',2)
        +text(198,213,'Capacity = 1',21)+text(183,245,'Input rate',21)
        +text(395,35,'Inputs',22)+text(557,35,'Output',22)
        +[0,1,2,3,4].map(i=>{
          const y=66+34*i,on=i===2||rem>=Math.abs(2-i)*.35
          return line(404,y,548,134,on?'#6746ce':'#dceaff',on?3:2)+circle(396,y,7,on?'#6746ce':'#dceaff')
        }).join('')
        +circle(557,134,12,'#c8f2e6','#00796e',2)
        +text(474,213,'Plausible causes',22,'#6746ce')
    },
    readout(v) {return 'At rate '+v.toFixed(1)+', at least '+Math.max(0,v-1).toFixed(1)+' bits per use remain uncertain in this example.'},
    note:'Figure 9 is redrawn for a capacity of one. Figure 10 motivates the possibility of several messages for one output. The dots in the fan are schematic, not a count implied by this short example.'
  },
  {
    section:3, refs:[['11',25],['12',27]], label:'Channel example',min:1,max:4,step:1,value:1,h:271,
    alt:'Four transition matrices compare Shannon’s three-symbol asymmetric example and the three symmetric patterns in Figure 12.',
    draw(v,g) {
      const {text,rect}=g
      const a=[.5,.5,0,0],b=[[1/3,1/3,1/6,1/6],[1/6,1/6,1/3,1/3]],c=[.5,1/3,1/6]
      const rot=(r,i)=>r.map((_,j)=>r[(j-i+r.length)%r.length])
      const m=v===1?[[1,0,0],[0,.8,.2],[0,.2,.8]]:v===2?a.map((_,i)=>rot(a,i)):v===3?b:c.map((_,i)=>rot(c,i))
      const fmt=p=>p===1/3?'⅓':p===1/6?'⅙':p===.5?'½':String(p)
      return text(331,31,'Received symbol',23)+text(28,63,'Sent',22,'#202238',650,'start')
        +m.map((row,i)=>text(72,100+i*43,i+1,22)
          +row.map((p,j)=>rect(126+j*104,75+i*43,95,36,p?'#c8f2e6':'#f2f0f7',4)
            +text(173+j*104,101+i*43,fmt(p),22,p?'#00796e':'#686982')).join('')).join('')
        +m[0].map((_,j)=>text(173+j*104,63,j+1,22)).join('')
        +text(320,264,['Symbol 1 is immune to noise','Choose inputs 1 and 3 to avoid overlap','Two inputs and four outputs','Three outputs with equal row entropies'][v-1],21)
    },
    readout(v) {return ['With cross-over 0.20, the noiseless symbol optimally gets more input weight than either noisy symbol.','Pattern 12a carries one bit per use. Inputs 1 and 3 have disjoint outputs.','Pattern 12b carries about 0.082 bits per use. Its two input distributions overlap heavily.','Pattern 12c carries about 0.13 bits per use.'][v-1]},
    note:'Figure 11 uses an illustrative cross-over probability of 0.20. Figure 12’s patterns reproduce the probability structure up to relabeling of outputs. For the symmetric cases, capacity equals log₂ of the output count minus a row’s entropy.'
  },
  {
    section:5, refs:[], label:'Samples per cycle of the illustrated wave',min:2,max:10,step:1,value:4,h:227,
    alt:'Sampling points are scheduled more densely across an illustrative analog wave.',
    draw(v,g) {
      const {text,path,circle,line}=g
      const y=x=>108-61*Math.sin(x*Math.PI*4)
      const pts=Array.from({length:81},(_,i)=>[55+530*i/80,y(i/80)])
      return text(320,27,'Two cycles of a continuous signal',23)+line(55,108,586,108)
        +path(pts.map(([x,a],i)=>(i?'L':'M')+x+' '+a).join(' '),'#285db5',4)
        +Array.from({length:2*v+1},(_,i)=>circle(55+530*i/(2*v),y(i/(2*v)),7,'#00796e','#fff',2)).join('')
        +text(320,209,(2*v+1)+' dots including both endpoints',23,'#00796e')
    },
    readout(v) {return v===2?'These dots land on zero crossings. This edge case shows why sampling at the limit needs care.':v+' samples per cycle are shown, with the last endpoint included.'},
    note:'Teaching exercise using a sine wave. Sampling at a band edge needs the conditions of the sampling theorem. The example illustrates signal samples, not reconstruction software.'
  },
  {
    section:6,refs:[],label:'Signal power ÷ noise power',min:0,max:15,step:1,value:3,h:244,
    alt:'A capacity curve climbs with signal power relative to noise, with diminishing gains.',
    draw(v,g) {
      const {text,line,circle,path}=g
      const x=n=>95+33*n,y=n=>198-34*Math.log2(1+n)
      return text(94,30,'Capacity, bits per second',23,'#202238',650,'start')
        +line(95,56,95,198)+line(95,198,590,198)
        +[0,6000,12000].map(n=>text(83,205-34*n/3000,n,21,'#202238',600,'end')).join('')
        +[0,5,10,15].map(n=>text(x(n),230,n,22)).join('')
        +path(Array.from({length:61},(_,i)=>(i?'L':'M')+x(i/4)+' '+y(i/4)).join(' '),'#00796e',4)
        +circle(x(v),y(v),9,'#6746ce','#fff',2)
    },
    readout(v) {return 'A 3,000 Hz channel has capacity '+Math.round(3000*Math.log2(1+v))+' bits per second at this power ratio.'},
    note:'Teaching graph of Theorem 17 for white Gaussian noise and a fixed 3,000 Hz bandwidth.'
  },
  {
    section:7,refs:[],label:'Allowed mean squared error',min:1,max:16,step:1,value:4,h:221,
    alt:'A source’s minimum rate drops as the allowed mean squared error increases.',
    draw(v,g) {
      const {text,line,circle,path}=g
      const x=n=>105+31*n,y=n=>163-112*Math.log2(16/n)/4
      return text(265,28,'Rate ÷ bandwidth',22,'#202238',650,'start')
        +line(x(1),51,x(1),164)+line(x(1),164,x(16),164)
        +path(Array.from({length:61},(_,i)=>(i?'L':'M')+x(1+i/4)+' '+y(1+i/4)).join(' '),'#285db5',4)
        +circle(x(v),y(v),8,'#6746ce','#fff',2)
        +[1,4,8,12,16].map(n=>text(x(n),198,n,21)).join('')
        +[0,2,4].map(n=>text(124,170-n*112/4,n,21,'#202238',600,'end')).join('')
    },
    readout(v) {return 'The minimum rate is '+Math.log2(16/v).toFixed(2)+' times the bandwidth.'},
    note:'Teaching graph for a white Gaussian source of power 16 under squared error, from Theorem 22.'
  },
  {
    section:1,refs:[],label:'Reports encoded in this eight-report sample',min:1,max:8,step:1,value:8,h:332,
    alt:'Each column is a weather report. A common two-bit code always transmits two tiles. The prefix code transmits one, two or three according to the weather.',
    draw(v,g){
      const {text,rect,line}=g,codes=['0','0','0','0','10','10','110','111']
      const x=i=>56+75*i
      let s=text(320,27,'Fixed code · '+2*v+' bits sent',23,'#235cb4')
      for(let i=0;i<8;i++){
        const on=i<v,fixed=['00','00','00','00','01','01','10','11'][i]
        for(let j=0;j<2;j++)s+=rect(x(i)-28,43+30*j,56,27,on?'#dceaff':'#efeff5',4)+text(x(i),64+30*j,on?fixed[j]:'·',20,'#235cb4')
        s+=text(x(i),138,['Clear','Clear','Clear','Clear','Cloud','Cloud','Rain','Snow'][i],20,on?'#202238':'#74778b')
        for(let j=0;j<codes[i].length;j++)s+=rect(x(i)-28,159+33*j,56,30,on?'#e6ddff':'#efeff5',4)+text(x(i),182+33*j,on?codes[i][j]:'·',21,'#4935a0')
      }
      const n=codes.slice(0,v).join('').length
      return s+line(19,273,x(v-1)+34,273,'#6141c8',3)
        +text(320,310,'Prefix code · '+n+' bits sent',23,'#4935a0')
    },
    readout(v){
      const n=[1,2,3,4,6,8,11,14][v-1]
      return 'After '+v+' reports the prefix code costs '+n+' ÷ '+v+' = '+(n/v).toFixed(2)+' bits per report on average. The fixed code costs 2.'
    },
    note:'Read each column downward. The eight reports are arranged to match the opening probabilities exactly, with “Cloud” standing for cloudy. This demonstration encodes reports individually before considering a code for a whole block.'
  }
]
