export default [
  {
    section:1,refs:[['1',2]],label:'Number of corrections applied',min:0,max:2,step:1,value:1,h:244,
    alt:'Two trees send the same delivery down different branches and add their leaf scores to the current estimate.',
    draw(v,g) {
      const {text,circle,path,line,tag}=g
      return text(320,34,'Both trees score the same delivery',23)
        +[0,1].map(i=>{
          const x=176+286*i,ink=v>i?'#6746ce':'#8b859a',color=v>i?'#e6ddff':'#f3f1f7'
          return circle(x,75,18,color,ink,2)
            +path('M'+x+' 94L'+(x-55)+' 131M'+x+' 94L'+(x+55)+' 131',ink,3)
            +tag(x-56,155,i?'−1':'+3',color,ink,81,40,22)
            +tag(x+56,155,'0','#f3f1f7','#686982',81,40,22)
            +text(x,64,i?'Quiet?':'Bridge?',22,ink,650,'end')
        }).join('')
        +text(320,225,['20 minutes','20 + 3 = 23 minutes','20 + 3 − 1 = 22 minutes'][v],25,'#00796e')
    },
    readout(v) {return ['Initial estimate 20 minutes.','The bridge tree adds three minutes, for 23.','The quiet-time tree takes off one minute, for 22.'][v]},
    note:'Figure 1 adapted with toy delivery times. The leaf scores add rather than vote. Derivatives of the loss tell the next tree how to correct the current total.'
  },
  {
    section:2,refs:[['2',3]],label:'Regularization strength λ',min:0,max:6,step:1,value:1,h:238,
    alt:'Each leaf displays its aggregated slopes and curvatures. Increasing regularization shrinks the fitted scores and changes split gain.',
    draw(v,g) {
      const {text,tag,path}=g
      const score=(G,H)=>(-G/(H+v)).toFixed(2)
      const gain=.5*(196/(3+v)+36/(2+v)-64/(5+v))
      return text(320,33,'G and H add within each leaf',23)
        +tag(320,72,'Parent (−8, 5)','#e6ddff','#4935a0',217,43,23)
        +path('M320 96V108L165 127','#00796e',2+14/(3+v))
        +path('M320 108L475 127','#285db5',2+6/(2+v))
        +tag(165,150,'Left (−14, 3)','#c8f2e6','#00796e',194,44,22)
        +tag(475,150,'Right (6, 2)','#dceaff','#285db5',195,44,22)
        +text(165,195,'Score '+score(-14,3),22,'#00796e')
        +text(475,195,'Score '+score(6,2),22,'#285db5')
        +text(320,227,'Gain before leaf charge: '+gain.toFixed(2),22,'#6746ce')
    },
    readout(v) {const gain=.5*(196/(3+v)+36/(2+v)-64/(5+v));return 'At λ '+v+', the left score is '+(14/(3+v)).toFixed(2)+', the right score '+(-6/(2+v)).toFixed(2)+', and gain '+gain.toFixed(2)+' before the leaf charge.'},
    note:'Figure 2 redrawn using the bridge-example gradient totals. This node routes the missing example left. The score is −G divided by H plus λ.'
  },
  {
    section:3,refs:[],label:'Shrinkage (tenths)',min:1,max:10,step:1,value:1,h:216,
    alt:'A tree fits a correction of 3.50 minutes. The learning rate controls how much of that correction enters the ensemble.',
    draw(v,g) {
      const {text,rect,line}=g
      const n=v*.35
      return text(24,52,'Fitted leaf score',23,'#202238',650,'start')
        +rect(266,27,291,37,'#e6ddff',5)+text(573,53,'3.50',21,'#6746ce',650,'start')
        +text(24,121,'Added today',23,'#202238',650,'start')
        +rect(266,97,291,37,'#eaf5f2',5)+rect(266,97,29.1*v,37,'#00796e',5)
        +text(574,122,n.toFixed(2),21,'#00796e',650,'start')
        +line(24,160,613,160,'#e6ddff',2)
        +text(320,198,'20 minutes becomes '+(20+n).toFixed(2)+' minutes',23)
    },
    readout(v) {return 'At shrinkage '+(v/10).toFixed(1)+', the fitted correction of 3.50 adds '+(v*.35).toFixed(2)+' minutes.'},
    note:'A toy calculation from Section 2.3. Shrinkage is applied after fitting the leaf scores.'
  },
  {
    section:4,refs:[['3',4]],label:'Show a split proposal strategy',min:1,max:4,step:1,value:1,h:272,
    alt:'The selected curve is highlighted among four test AUC curves for exact and approximate split proposals on Higgs data.',
    draw(v,g) {
      const {text,line,path,circle}=g
      const rows=[
        ['Exact greedy',[.759,.787,.799,.807,.812,.815,.817,.819,.821,.822], '#285db5'],
        ['Global ε 0.30',[.753,.769,.779,.785,.789,.792,.795,.797,.798,.799], '#b52e62'],
        ['Local ε 0.30',[.758,.784,.796,.804,.808,.812,.815,.818,.819,.821], '#00796e'],
        ['Global ε 0.05',[.761,.787,.799,.807,.811,.814,.817,.819,.821,.822], '#6746ce']
      ]
      const y=n=>210-(n-.75)*1640
      return text(42,27,'Higgs test AUC',22,'#202238',650,'start')
        +text(612,27,rows[v-1][0],22,rows[v-1][2],650,'end')
        +line(89,54,89,210)+line(89,210,593,210)
        +[.75,.79,.83].map(n=>text(77,y(n)+7,n.toFixed(2),21,'#202238',600,'end')).join('')
        +rows.map(([_,a,c],i)=>path(a.map((n,j)=>(j?'L':'M')+(89+j*56)+' '+y(n)).join(' '),i===v-1?c:'#d8d4e7',i===v-1?4:2)).join('')
        +rows[v-1][1].map((n,j)=>circle(89+j*56,y(n),5,rows[v-1][2])).join('')
        +text(86,242,'0',21)+text(594,242,'90',21)+text(353,261,'Boosting iterations',22)
    },
    readout(v) {return ['Exact greedy gives the reference curve.','A coarse global sketch trails the other strategies.','A coarse local sketch stays near exact by updating candidates in smaller nodes.','With more candidate cutoffs, the global strategy also stays near exact.'][v-1]},
    note:'Figure 3 redrawn from approximate plot readings. Smaller ε keeps more cutoffs. Global chooses once per tree and local recalculates after splits.'
  },
  {
    section:5,refs:[['4',4],['5',5]],label:'Inspect the sparsity-aware approach',min:1,max:4,step:1,value:2,h:242,
    alt:'Trace three examples through the original missing-value tree, or compare the reported speed of the sparse and basic scans.',
    draw(v,g) {
      const {text,tag,path,rect}=g
      if(v===4) return text(320,35,'Allstate-10K sparse input',23)
        +text(32,94,'Basic scan',22,'#202238',650,'start')+rect(223,70,329,36,'#ffdeeb',5)
        +text(32,155,'Sparse scan',22,'#202238',650,'start')+rect(223,129,7,36,'#00796e',2)
        +text(320,218,'More than 50× faster in this experiment',23,'#00796e')
      return tag(320,36,'Age below 20?','#e6ddff','#4935a0',224,45,23)
        +path('M320 60V72L190 104','#6746ce',v<3?5:2)
        +path('M320 72L520 173','#285db5',v===3?5:2)
        +tag(190,128,'Male?','#dceaff','#285db5',143,39,22)
        +path('M190 151V162L98 178','#6746ce',v===1?5:2)
        +path('M190 162L297 178','#285db5',v===2?5:2)
        +[98,297,520].map((x,i)=>tag(x,204,'Leaf '+(i+1),v===i+1?'#c8f2e6':'#f3f1f7',v===i+1?'#00796e':'#686982',116,45,22)).join('')
    },
    readout(v) {return ['X1 has missing age, takes the learned default to the left, and follows the male branch.','X2 has age 15 and a missing second feature, so it follows that split’s learned default.','X3 has age 25, so it reaches the right leaf without consulting the second feature.','On sparse Allstate-10K, the report gives a speedup of more than 50 times over the basic scan.'][v-1]},
    note:'Figure 4’s default directions and Figure 5’s reported speed relationship. The speed bars are schematic, since runtime varied with thread count.'
  },
  {
    section:5,refs:[['6',5],['8',6]],label:'Sorted rows scanned',min:1,max:4,step:1,value:2,h:256,
    alt:'Feature values are scanned in sorted order while their gradient statistics are retrieved by original row index.',
    draw(v,g) {
      const {text,rect,line,circle}=g
      const order=[2,4,1,3],vals=[1,3,5,8],old=[5,1,8,3],x=i=>132+119*i
      return text(24,32,'Original row order',22,'#202238',650,'start')
        +old.map((n,i)=>rect(x(i)-30,45,60,41,'#dceaff',6)+text(x(i),74,n,23,'#285db5')).join('')
        +order.map((row,i)=>line(x(row-1),89,x(i),146,i<v?'#6746ce':'#e6ddff',i<v?3:2)).join('')
        +vals.map((n,i)=>rect(x(i)-30,148,60,41,i<v?'#e6ddff':'#f3f1f7',6)+text(x(i),177,n,23,i<v?'#6746ce':'#686982')
          +circle(x(i),203,6,i<v?'#00796e':'#dceaff')).join('')
        +text(24,241,'Sorted values with links back to their gradients',22,'#202238',650,'start')
    },
    readout(v) {return 'The sorted scan has visited original rows '+[2,4,1,3].slice(0,v).join(', ')+'. The gradient arrays can still be stored in original row order.'},
    note:'Figures 6 and 8 redrawn with the illustrated values 5, 1, 8, 3. Sorted feature reads and original-row gradient reads follow different orders. That mismatch motivates prefetching.'
  },
  {
    section:5,refs:[['7',6],['9',6]],label:'Cache and block comparison',min:1,max:3,step:1,value:1,h:246,
    alt:'Compare how caching changes the benefit from prefetching, and how block sizes trade off locality and parallel work.',
    draw(v,g) {
      const {text,line,path}=g
      if(v===3) {
        return text(320,30,'Approximate search: choose a block size',23)
          +line(88,70,88,195)+line(88,195,572,195)
          +path('M88 77Q185 204 309 167T572 77','#00796e',4)
          +text(107,228,'Too small',22)+text(320,228,'Balanced',22)+text(552,228,'Too large',22)
      }
      const basic=v===1?[76,103,129,156,169]:[77,109,134,159,178]
      const cache=v===1?[108,133,160,179,189]:[80,110,136,162,180]
      const graph=a=>a.map((y,i)=>(i?'L':'M')+(110+i*111)+' '+y).join(' ')
      return text(24,34,v===1?'10 million examples':'1 million examples',24,'#202238',650,'start')
        +text(359,35,'Basic',22,'#b52e62')+text(520,35,'Cache-aware',22,'#00796e')
        +line(109,61,109,194)+line(109,194,554,194)
        +path(graph(basic),'#b52e62',4)+path(graph(cache),'#00796e',4)
        +text(325,227,'More threads →',23)
    },
    readout(v) {return ['On larger data, cache-aware prefetching lowers runtime noticeably.','At one million examples, the methods have similar running times in those tests.','Tiny blocks give each thread too little work. Very large blocks can increase cache misses.'][v-1]},
    note:'Qualitative redrawing of Figures 7 and 9, without measured time values. Block-size tradeoffs are schematic. The original plots compare separate settings over thread counts.'
  },
  {
    section:6,refs:[['10',8]],label:'Thread-count setting',min:0,max:4,step:1,value:4,h:252,
    alt:'Approximate Yahoo ranking runtimes for XGBoost and pGBRT decline as the number of threads increases.',
    draw(v,g) {
      const {text,line,path,circle}=g
      const x=i=>106+i*113,y=t=>205-24*Math.log2(t/.5)
      const rows=[['XGBoost',[12,6.4,3.4,1.4,.75],'#6746ce'],['pGBRT',[27,14,9,4.2,3.1],'#00796e']]
      return text(22,32,'Seconds per tree · log scale',22,'#202238',650,'start')
        +text(390,32,'XGBoost',21,'#6746ce')+text(545,32,'pGBRT',21,'#00796e')
        +line(106,60,106,205)+line(106,205,558,205)
        +[.5,2,8,32].map(t=>text(95,y(t)+6,t,20,'#202238',600,'end')).join('')
        +rows.map(([_,a,ink])=>path(a.map((t,i)=>(i?'L':'M')+x(i)+' '+y(t)).join(' '),ink,3)
          +circle(x(v),y(a[v]),8,ink,'#fff',2)).join('')
        +[1,2,4,8,16].map((n,i)=>text(x(i),239,n,21)).join('')
    },
    readout(v) {return 'At '+[1,2,4,8,16][v]+' thread(s), XGBoost’s runtime marker is below pGBRT in this ranking benchmark.'},
    note:'Approximate readings of Figure 10’s Yahoo LTRC scaling curves. The slider selects an actual thread count shown as a tick.'
  },
  {
    section:6,refs:[['11',9],['12',9],['13',10]],label:'Large-data scaling experiment',min:1,max:3,step:1,value:1,h:264,
    alt:'Switch between storage improvements, distributed benchmark capacity and a scaling curve for the full click-log dataset.',
    draw(v,g) {
      const {text,rect,line,path,circle}=g
      if(v===3) {
        const times=[1700,830,360,150],x=i=>113+147*i,y=t=>207-40*Math.log2(t/128)
        return text(320,32,'Full dataset: 1.7 billion examples',23)
          +text(22,62,'Seconds per iteration',21,'#202238',650,'start')
          +line(111,67,111,209)+line(111,209,556,209)
          +path(times.map((t,i)=>(i?'L':'M')+x(i)+' '+y(t)).join(' '),'#285db5',4)
          +times.map((t,i)=>circle(x(i),y(t),7,'#285db5')+text(x(i),242,[4,8,16,32][i]+' nodes',21)).join('')
      }
      const rows=v===1?[['Basic scan',.2],['Compression',.8],['Plus disk sharding',1.7]]:[['Spark · subset',.4],['H2O · subset',.4],['XGBoost · full data',1.7]]
      return text(320,33,v===1?'Out-of-core storage experiments':'Distributed systems compared',23)
        +rows.map(([name,n],i)=>{
          const y=58+i*48
          return text(27,y+25,name,22,'#202238',650,'start')+rect(264,y,n*181,34,i===2?'#c8f2e6':'#dceaff',5)
            +((i===2 || (v===1&&i===0))?text(Math.min(578,274+n*181),y+25,i===2?'1.7B':'≈200M',21,i===2?'#00796e':'#285db5'):'')
        }).join('')
        +text(320,234,v===1?'More of the click logs can be processed':'Run on 32 machines with data at several sizes',22,'#202238')
    },
    readout(v) {return ['Basic processing handled roughly 200 million examples. Compression and two disks enabled the full 1.7 billion.','In the authors’ distributed setup, Spark and H2O reached only subsets. XGBoost switched to disk when needed and reached the full dataset.','The full dataset ran on four machines or more. The paper reports faster iteration as nodes and aggregate file cache increased.'][v-1]},
    note:'Figures 11–13 retold. Subset bars are schematic. Figure 13’s scaling curve uses approximate visual readings on a logarithmic time scale. This is a historical benchmark on the authors’ hardware.'
  },
  {section:4,refs:[],label:'Weight of the reading at 3',min:1,max:8,step:1,value:5,h:210,
   alt:'Changing the cover at reading three makes its block absorb more of the cumulative weight, moving the halfway marker into a different reading.',
   note:'A toy weighted median for four ordered readings. The displayed widths are proportional to Hessian weight, as in the paper’s weighted rank. Real candidate generation approximates weighted ranks across far larger data.',
   readout:v=>`Total cover ${3+v}, halfway ${(3+v)/2}. First cumulative block reaching halfway: reading ${v===1?2:3}.`,
   draw:(v,g)=>{
     const {text,rect,line}=g
     const weights=[1,1,v,1], median=v===1?2:3
     let x=56
     const blocks=weights.map((n,i)=>{
       const w=528*n/(3+v), left=x
       x+=w
       return rect(left+2,74,w-4,62,i+1===median?'#c8f2e6':'#e6ddff',4)+text(left+w/2,100,`x=${i+1}`,20)+text(left+w/2,125,`h=${n}`,18)
     }).join('')
     return text(56,35,'0',20)+text(320,35,'Half the cover',22,'#00796e')+text(584,35,String(3+v),20)
       +blocks+line(320,43,320,147,'#00796e',2.5)
       +text(320,184,`Weighted median: reading ${median}`,23,'#00796e')
   }},
]
