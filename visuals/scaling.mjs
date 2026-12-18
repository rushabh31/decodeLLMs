export default [
 {
  section:1,refs:[['1',3],['23',26]],label:'Resource doublings',h:293,min:0,max:6,step:1,value:3,
  alt:'Three equal-start power curves show different loss reductions. A comparison line subtracts the same absolute amount at each doubling.',
  draw(v,g){
   const {text,circle,path,line}=g,x=i=>89+83*i,y=n=>60+370*(1-n)
   let s=''
   for(const [i,c] of ['#6141c8','#235cb4','#00796e','#66687b'].entries()){
    const a=[.076,.095,.05,0][i],val=j=>a?2**(-j*a):1-j*(1-2**(-.076))
    s+=text([92,242,394,548][i],29,['Model','Data','Compute','Log rule*'][i],22,c)
    s+=path(Array.from({length:61},(_,j)=>(j?'L':'M')+x(j/10)+' '+y(val(j/10))).join(''),c,i===3?2:4)+circle(x(v),y(val(v)),6,c)
   }
   for(const n of [1,.8,.6])s+=text(45,y(n)+7,n*100+'%',20)
   for(let i=0;i<=6;i++)s+=text(x(i),249,2**i+'×',21)
   return s+text(336,282,'Resource relative to starting amount',22)
  },
  readout:v=>'Loss remaining after '+2**v+'× growth, relative to each starting loss. Model '+(100*2**(-.076*v)).toFixed(1)+'%, data '+(100*2**(-.095*v)).toFixed(1)+'%, adjusted compute '+(100*2**(-.05*v)).toFixed(1)+'%.',
  note:'Figures 1 and 23. Table 5 powers on a common relative scale. The starred logarithmic alternative matches the first model doubling by construction, then subtracts a fixed amount each time. It illustrates the competing shape.'
 },
 {
  section:2,refs:[['5',8],['6',8]],h:271,label:'Depth and width choice',min:1,max:3,step:1,value:2,
  alt:'Three model shapes share the same approximate layer parameter count. A lookup segment shrinks when row width falls.',
  draw(v,g){
   const {text,rect,line}=g,n=[4,16,64][v-1],d=[1024,512,256][v-1]
   let s=text(320,28,n+' layers, width '+d,23)
   for(let i=0;i<16;i++)s+=rect(320-d*.23,52+i*5,d*.46,4,i%(v===1?4:v===2?2:1)?'#e6ddff':'#6141c8',1)
   return s+text(180,172,'Layers · 50.3M',22,'#4935a0')+text(458,172,'Lookups · '+(51281*d/1e6).toFixed(1)+'M',22,'#235cb4')
    +rect(58,190,251.66,35,'#6141c8',4)+rect(310,190,51281*d/2e5,35,'#235cb4',4)+line(58,231,58,186)+text(320,257,'Parameter count',21)
  },
  readout:v=>'Counting embeddings gives '+((50331648+51281*[1024,512,256][v-1])/1e6).toFixed(1)+'M parameters even though 12 × depth × width² stays constant.',
  note:'Figures 5–6. The top sketch encodes width and relative density schematically. The lower strip counts layer weights plus the token and position lookups. These are constructed shapes, without assigned test scores.'
 },
 {
  section:2,refs:[['17',24]],h:209,label:'Applications of the same stored block',min:1,max:4,step:1,value:2,
  alt:'A single stored parameter block feeds a growing chain of repeated calls.',
  draw(v,g){
   const {text,tag,line,flow}=g
   let s=tag(320,33,'One set of weights','#e6ddff','#4935a0',273)
   for(let i=0;i<v;i++){
    const x=88+i*155
    s+=line(320,61,x,112,'#6141c8')+tag(x,138,'Call '+(i+1),'#dceaff','#235cb4',116,46,22)
    if(i)s+=flow(x-92,138,x-63,138,'#235cb4')
   }
   return s+text(320,197,'Sequential applications',22)
  },
  readout:v=>'One stored block, '+v+' application'+(v===1?'':'s')+'. Its matrix work is approximately '+v+'× the one-call cost.',
  note:'Figure 17. A toy repeated block explains why recurrent Transformers looked slightly better per stored parameter but slightly worse when counted by work.'
 },
 {
  section:3,refs:[['7',9],['20',25],['21',25]],h:259,label:'Position in a 1,024-token context',min:1,max:11,step:1,value:8,
  alt:'A cursor moves across a logarithmic token axis. Qualitative LSTM and Transformer loss traces separate later in the context.',
  draw(v,g){
   const {text,line,path,circle}=g,x=i=>92+48*i,y=(i,a)=>68+12*(a?Math.min(i,6.6):i)
   let s=text(320,27,'Relative token loss · lower is better',22)+line(x(v-1),44,x(v-1),204,'#8387a1',2)
   for(let i=0;i<2;i++){
    const c=i?'#6141c8':'#235cb4'
    s+=path(Array.from({length:101},(_,j)=>(j?'L':'M')+x(j/10)+' '+y(j/10,i)).join(''),c,4)
     +circle(x(v-1),y(v-1,i),8,c,'#fff')+text(i?475:172,249,i?'LSTM':'Transformer',22,c)
   }
   for(const i of [0,2,4,6,8,10])s+=text(x(i),220,2**i,20)
   return s
  },
  readout:v=>'Token '+2**(v-1)+' has '+(2**(v-1)-1)+' preceding tokens. '+(v<=4?'A model trained on length eight could also be evaluated here.':v<=7?'This is beyond the short context.':'Past roughly 100 tokens the LSTM gains flattened in these runs.'),
  note:'Figures 7, 20 and 21. Schematic late-training comparison. Equal horizontal steps double the position. Curves illustrate the plateau and continued improvement, without inferring numerical loss values.'
 },
 {
  section:4,refs:[['8',10],['24',27]],label:'Held-out WebText2 loss in the exercise',min:2.5,max:4,step:.1,value:3.2,h:239,
  alt:'Two example evaluations move together on one scale. One retains a constant offset above the other.',
  draw(v,g){
   const {text,circle,line}=g,x=n=>85+(n-2.5)*228
   let s=text(320,30,'Loss per token · invented offset',23)
   for(let i=0;i<2;i++){
    const y=92+68*i,c=i?'#6141c8':'#235cb4'
    s+=line(85,y,541,y,'#d9d9e7',3)+circle(x(v+i*.35),y,10,c)+text(320,y-20,i?'Other collection':'WebText2',21,c)
   }
   for(let i=0;i<=4;i++)s+=text(85+i*114,210,2.5+i*.5,22)
   return s
  },
  readout:v=>'At '+v.toFixed(2)+' nats on the training distribution, the toy transfer loss is '+(v+.35).toFixed(2)+' for either depth.',
  note:'Figures 8 and 24. The 0.35-nat offset is invented. Actual offsets differed by dataset and varied slightly. Compare two depths by matching their source loss.'
 },
 {
  section:5,refs:[['4',5],['9',11]],h:274,label:'Distinct tokens in billions',min:1,max:20,step:1,value:3,
  alt:'Three fitted curves show the benefits of increasing parameter count under one billion, adjustable and unlimited token budgets.',
  draw(v,g){
   const {text,path,circle}=g,x=i=>90+84*i,y=n=>54+(3.2-n)*179
   let s=''
   for(const [k,d] of [1,0,v].entries()){
    const c=['#235cb4','#00796e','#6141c8'][k],l=i=>((6.4e13/(2.5e7*2**i))**(.076/.103)+(d?18000/d:0))**.103
    s+=text(116+k*201,27,k===0?'1B':k===1?'Unlimited':v+'B tokens',22,c)
     +path(Array.from({length:61},(_,j)=>(j?'L':'M')+x(j/10)+' '+y(l(j/10))).join(''),c,3)
     +circle(x(4),y(l(4)),7,c,'#fff')
   }
   for(const n of [2.4,2.8,3.2])s+=text(49,y(n)+6,n,20)
   for(let i=0;i<=6;i+=2)s+=text(x(i),259,25*2**i+'M',21)
   return s
  },
  readout:v=>'At 400M parameters the marked fit with '+v+'B distinct tokens gives '+((160000**(.076/.103)+18000/v)**.103).toFixed(3)+' nats per token.',
  note:'Figure 4 left and Figure 9. Horizontal position doubles model size each step. The vertical axis shows held-out nats from Table 2’s fitted relationship. Increasing the library pushes the plateau down.'
 },
 {
  section:5,refs:[['16',23]],h:271,label:'Training checkpoint',min:1,max:10,step:1,value:6,
  alt:'The training curve keeps falling. Held-out loss on a small dataset turns upward. A large-data held-out reference keeps falling slowly.',
  draw(v,g){
   const {text,path,line,circle}=g,x=i=>51+53*i
   let s=text(320,28,'Schematic loss · lower is better',23)+line(x(v),48,x(v),218,'#8d8fa3')
   for(const [k,c] of ['#6141c8','#00796e','#235cb4'].entries()){
    const y=i=>40+52*Math.log(i+1)+(k===2?5*i:k===0?-2.2*Math.max(0,i-4)**2:0)
    s+=path(Array.from({length:91},(_,j)=>(j?'L':'M')+x(1+j/10)+' '+y(1+j/10)).join(''),c,4)
     +circle(x(v),y(v),7,c,'#fff')+text(109+211*k,254,['Less text','More text','Training'][k],22,c)
   }
   return s
  },
  readout:v=>v<5?'The test curves nearly coincide.':v<7?'The small-data test loss approaches its minimum.':'The small-data test loss has turned upward even though training loss is falling.',
  note:'Figure 16. The two test curves use the same evaluation distribution and different training set sizes. Positions are illustrative. Compare the test curves with each other to estimate the data penalty.'
 },
 {
  section:6,refs:[['10',12],['18',24]],h:235,label:'Batch size relative to critical (%)',min:25,max:400,step:25,value:100,
  alt:'At a fixed loss goal, increasing the batch cuts required updates but raises the number of tokens processed.',
  draw(v,g){
    const {text,rect,line}=g
    let s=text(320,30,'Cost relative to each separate minimum',23)
    for(let i=0;i<2;i++){
      const y=86+i*73,m=1+(i?v/100:100/v)
      s+=text(82,y+7,i?'Tokens':'Updates',22)+rect(160,y-17,350,34,'#edecf5',3)+rect(160,y-17,70*m,34,i?'#235cb4':'#6141c8',4)+text(570,y+7,m.toFixed(2)+'×',22)
    }
    return s+line(230,52,230,189,'#202238')+text(230,220,'1×',21)
  },
  readout:v=>'At '+(v/100).toFixed(2)+'× critical batch, use '+(1+100/v).toFixed(2)+'× minimum steps and '+(1+v/100).toFixed(2)+'× minimum tokens.',
  note:'Figures 10 and 18. The fixed-target batch scans motivate Equation 5.1. The critical size itself rises as the target loss falls.'
 },
 {
  section:7,refs:[['2',4],['4',5],['19',24]],h:261,label:'Model size in millions of parameters',min:100,max:900,step:50,value:400,
  alt:'A fitted learning curve crosses a fixed target of 3.1 nats. Larger models reach this target in fewer adjusted updates.',
  draw(v,g){
    const {text,path,circle,line}=g,x=t=>80+t*21,y=n=>69+(3.7-n)*107,b=(6.5e7/v)**.077,t=2.1/(3.1-b)**(1/.76)
    let s=text(320,28,'Held-out loss in nats',23)+line(80,y(3.1),584,y(3.1),'#00796e',3)
    for(let n of [2.5,3.1,3.7])s+=text(48,y(n)+7,n,20)
    for(let i of [0,6,12,18,24])s+=text(x(i),218,i+'k',21)
    return s+path(Array.from({length:221},(_,j)=>(j?'L':'M')+x(2+j/10)+' '+y(b+(2.1/(2+j/10))**.76)).join(''),'#6141c8',4)+circle(x(t),y(3.1),10,'#00796e','#fff')+text(320,244,'Adjusted updates',20)
  },
  readout:v=>'Table 3 predicts roughly '+Math.round(2100/(3.1-(6.5e7/v)**.077)**(1/.76)).toLocaleString('en-US')+' minimum serial updates to reach 3.1 nats.',
  note:'Figures 2, 4 right and 19. Read the crossing with the horizontal target. This is the fitted post-warmup relation. Each larger update can cost more work.'
 },
 {
  section:7,refs:[['22',26]],label:'Schedule shape',min:1,max:3,step:1,value:2,h:231,
  alt:'Three schematic schedules share warmup and a peak. The decay changes how long the learning rate stays high.',
  draw(v,g){
    const {text,line,path}=g
    const s=t=>t<.1?t*10:v===1?(1-t)/.9:v===2?(1+Math.cos(Math.PI*(t-.1)/.9))/2:((1-t)/.9)**3
    return text(320,28,['Linear decay','Cosine decay','Fast decay'][v-1],24)
      +line(65,49,65,183)+line(65,183,585,183)
      +path(Array.from({length:101},(_,i)=>(i?'L':'M')+(65+i*5.2)+' '+(183-123*s(i/100))).join(''),'#6141c8',4)
      +text(102,217,'Start',21)+text(545,217,'Finish',21)
  },
  readout:v=>['The rate falls by equal amounts per step.','The decline is gentle near either endpoint.','Little update size remains late in this schedule.'][v-1],
  note:'Figure 22. Relative learning rate against training progress. Normalized examples use stylized warmup and decay to zero. The figure’s 3M comparison kept a nonzero endpoint.'
 },
 {
  section:8,refs:[['11',14],['12',15]],label:'Size relative to the efficient model (%)',min:60,max:220,step:10,value:100,h:261,
  alt:'An estimated work curve has a shallow minimum at the efficient size. A larger model takes fewer serial updates at the same target loss.',
  draw(v,g){
    const {text,path,circle,line}=g,x=r=>87+(r-.6)*307,a=.076/.76,steps=r=>(1+(1-r**(-.076))/a)**(-1/.76),y=m=>56+(2-m)*83
    let s=text(204,27,'Relative compute',22,'#6141c8')+text(453,27,'Relative steps',22,'#00796e')+line(87,y(1),580,y(1),'#9b9cb3')
    for(let k of [0,1]){
      const c=k?'#00796e':'#6141c8',f=r=>y((k?1:r)*steps(r))
      s+=path(Array.from({length:161},(_,i)=>(i?'L':'M')+x(.6+i/100)+' '+f(.6+i/100)).join(''),c,3)
        +circle(x(v/100),f(v/100),8,c,'#fff')
    }
    for(const n of [.5,1,1.5,2])s+=text(48,y(n)+7,n+'×',20)
    for(const n of [.6,1,1.6,2.2])s+=text(x(n),218,n+'×',21)
    return s+text(320,247,'Model size',20)
  },
  readout:v=>{
   const r=v/100,s=(1+10*(1-r**(-.076)))**(-1/.76)
   return 'For the same target, estimated work is '+(s*r).toFixed(2)+'× and serial updates are '+s.toFixed(2)+'× the efficient model’s.'
  },
  note:'Figures 11–12. Equations B.16–17 describe a fixed-loss slice of the size and work tradeoff. Early training can depart from this fit.'
 },
 {
  section:8,refs:[['13',15]],label:'Compute doublings',min:0,max:8,step:1,value:5,h:209,
  alt:'Loss falls with compute in both fits. The fixed-batch fit is slightly steeper after normalizing both to the same initial loss.',
  draw(v,g){
    const {text,rect}=g
    let s=text(320,31,'Fraction of each starting loss',24)
    for(let i=0;i<2;i++){
      const y=86+76*i,r=2**(-v*(i?.05:.057))
      s+=text(95,y+6,i?'Adjusted':'Fixed batch',22)+rect(184,y-17,325,34,'#eee8ff',4)+rect(184,y-17,325*r,34,i?'#00796e':'#6141c8',4)+text(567,y+7,(r*100).toFixed(1)+'%',21)
    }
    return s
  },
  readout:v=>'At '+2**v+'× work, the adjusted fit retains '+(100*2**(-v*.05)).toFixed(1)+'% of its starting loss.',
  note:'Figure 13. These ratios use exponents only. Adjustment changes the definition of cost and the baseline. This view cannot compare absolute losses between runs.'
 },
 {
  section:8,refs:[['3',4],['14',16]],label:'Tenfold increases in adjusted work',min:0,max:9,step:1,value:1,h:272,
  alt:'A logarithmic scale splits a larger budget into changes in model size, batch size and serial steps.',
  draw(v,g){
    const {text,rect,line}=g
    let s=text(320,27,'Growth factors on a log scale',23)
    for(const [i,p] of [.73,.24,.03].entries()){
      const y=69+i*54
      s+=text(91,y+7,['Parameters','Batch','Steps'][i],22)+rect(169,y-12,p*v*61,24,['#6141c8','#235cb4','#00796e'][i],4)
    }
    s+=line(169,49,169,202)
    for(const i of [0,1,2,3,4,5,6,7])s+=text(169+61*i,235,'10'+['⁰','¹','²','³','⁴','⁵','⁶','⁷'][i],19)
    return s
  },
  readout:v=>'Model size grows '+(10**(.73*v)).toPrecision(3)+'×, batch '+(10**(.24*v)).toPrecision(3)+'× and serial steps '+(10**(.03*v)).toPrecision(3)+'×.',
  note:'Figures 3 and 14. Table 6 exponents extended to the billionfold thought experiment. Each tick multiplies the factor by ten. Large settings extrapolate far beyond the observations.'
 },
 {
  section:9,refs:[['15',17]],label:'Tenfold budget increases since the toy starting point',min:0,max:6,step:1,value:4,h:254,
  alt:'A fast-falling compute prediction crosses a slower-falling data limit. The crossing signals mutually incompatible extrapolations.',
  draw(v,g){
    const {text,line,path,circle}=g,x=i=>83+81*i,y=n=>56+(3-n)*102
    let s=text(187,27,'Compute prediction',22,'#6141c8')+text(473,27,'Data limit',22,'#00796e')+line(x(v),46,x(v),204,'#9596a3',2)
    for(let i=0;i<2;i++){
      const c=i?'#00796e':'#6141c8',f=t=>y((i?2.45:3)*10**(-t*(i?.03:.05)))
      s+=path(Array.from({length:61},(_,j)=>(j?'L':'M')+x(j/10)+' '+f(j/10)).join(''),c,4)+circle(x(v),f(v),8,c,'#fff')
    }
    for(let i=0;i<=6;i++)s+=text(x(i),235,i,21)
    for(const n of [2,2.5,3])s+=text(49,y(n)+6,n,20)
    return s
  },
  readout:v=>'Toy compute prediction '+(3*10**(-.05*v)).toFixed(2)+' nats, data limit '+(2.45*10**(-.03*v)).toFixed(2)+'. '+(v>=5?'Both extrapolations cannot hold here.':'The predictions are still compatible.'),
  note:'Figure 15. We chose starting losses of 3 and 2.45 nats to make the crossing easy to inspect. Only the approximate slopes come from §6.3. This is not a forecast.'
 },
  {
    section:8,refs:[],h:297,label:'Parameters in millions at a fixed work budget',min:50,max:250,step:10,value:100,
    alt:'A fixed amount of training work is shared between parameter count and updates. The estimated loss floor falls as the unfinished training penalty grows.',
    draw(v,g){
      const {text,rect,line,circle,path}=g
      const x=n=>107+(n-50)*2.35,base=n=>(6.5e7/n)**.077,extra=n=>(2100*n/1e6)**.76
      const y=t=>185-(t-2.6)*223
      let s=text(194,30,'Size limit',22,'#235cb4')+text(452,30,'With finite training',22,'#4935a0')
      for(const n of [2.6,2.9,3.2])s+=line(107,y(n),585,y(n),'#d7d8e7',2)+text(64,y(n)+7,n,21)
      for(let i=0;i<2;i++){
        const c=i?'#6141c8':'#235cb4',f=n=>y(base(n)+i*extra(n))
        s+=path(Array.from({length:101},(_,j)=>(j?'L':'M')+x(50+2*j)+' '+f(50+2*j)).join(''),c,4)
      }
      const top=y(base(v)+extra(v)),bottom=y(base(v))
      s+=line(x(v),top,x(v),bottom,'#00796e',5)+circle(x(v),top,8,'#6141c8')+circle(x(v),bottom,8,'#235cb4')
      for(const n of [50,100,150,200,250])s+=text(x(n),222,n+'M',21)
      return s+rect(70,240,500,49,'#d8f5eb',8)+text(320,272,Math.round(1e6/v).toLocaleString('en-US')+' adjusted updates',23,'#00695d')
    },
    readout(v){
      const b=(6.5e7/v)**.077,e=(2100*v/1e6)**.76
      return 'Size limit '+b.toFixed(3)+' + unfinished training '+e.toFixed(3)+' ≈ '+(b+e).toFixed(3)+' nats per token. '+(v>100?'The training gap has grown since 100M.':'The vertical gap is the cost of stopping before convergence.')
    },
    note:'A simplified Table 3 exercise. Hold batch and its adjustment factor fixed. Doubling 100M parameters to 200M halves adjusted steps from 10,000 to 5,000. This illustration assumes abundant data and omits changes to the critical batch.'
  }
]
