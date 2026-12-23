const compare = (section,refs,label,items,note) => ({
 section,refs,label,min:1,max:items.length,step:1,value:1,h:231,
 alt:'Select a controlled comparison to see the part of the experiment that changes.',
 draw: new Function('v','g',`
   const rows=${JSON.stringify(items)}, {text,line,circle,rect}=g, n=rows.length, x=i=>77+486*i/(n-1)
   return text(320,34,rows[v-1][0],23,'#6746ce')
    +line(77,100,563,100,'#d9d3ec',3)
    +rows.map(([_, description, tag],i)=>rect(x(i)-34,71,68,58,i===v-1?'#e6ddff':'#f2f0f7',7)
      +circle(x(i),100,i===v-1?10:6,i===v-1?'#6746ce':'#8e87a2')
      +text(x(i),156,tag,21,i===v-1?'#6746ce':'#555571')).join('')
    +text(320,202,rows[v-1][1],21)
 `),
 readout: new Function('v',`return (${JSON.stringify(items)})[v-1][3]`),note
})

export default [
 {section:1,refs:[['1',2]],label:'Sparse network to test',min:1,max:2,step:1,value:1,h:222,
  alt:'Two equally sparse masks connect different nodes, isolating the choice of mask and saved starting values.',
  draw(v,g){const {text,line,circle}=g,a=[[0,0],[1,1],[2,2]],b=[[0,2],[2,1],[1,0]],ys=[65,109,153]
   return (v===1?a:b).map(([i,j])=>line(156,ys[i],432,ys[j],v===1?'#6746ce':'#b52e62',4)).join('')
    +ys.map(y=>circle(141,y,15,'#dceaff','#285db5',2)+circle(447,y,15,'#c8f2e6','#00796e',2)).join('')
    +text(320,202,v===1?'Trained selection and original starts':'Mask sampled at random',23)},
  readout(v){return v===1?'The ticket uses the positions selected by training and their corresponding saved starts.':'A random sparse network matches the parameter count, but changes the mask. Figure 1 compares this baseline.'},
  note:'Schematic contrast in Figure 1. Toy wiring, not measured network structure or a performance curve.'},
 {section:1,refs:[['2',3]],label:'Select an architecture',min:1,max:6,step:1,value:1,h:232,
  alt:'The architectures differ in the division between convolution and dense layers and in their training budgets.',
  draw(v,g){const {text,rect}=g,d=[['LeNet','266K',50,0],['Conv-2','4.3M',20,2],['Conv-4','2.4M',25,4],['Conv-6','1.7M',30,6],['ResNet-18','274K',30,9],['VGG-19','20.0M',112,9]][v-1]
   return text(320,32,d[0]+' · '+d[1]+' weights',24)
    +Array.from({length:d[3]},(_,i)=>rect(85+i*49,64,36,32,'#dceaff',4)).join('')
    +Array.from({length:d[3]>6?1:3},(_,i)=>rect(536-i*47,64,34,32,'#e6ddff',4)).join('')
    +rect(84,129,d[2]*4.1,32,'#c8f2e6',5)+text(85,203,d[2]+'K training updates',23,'#00796e',650,'start')},
  readout(v){return ['LeNet: 266 thousand weights and 50 thousand training iterations.','Conv-2: 4.3 million weights and 20 thousand iterations.','Conv-4: 2.4 million weights and 25 thousand iterations.','Conv-6: 1.7 million weights and 30 thousand iterations.','ResNet-18: about 274 thousand weights and 30 thousand iterations.','VGG-19: about 20 million weights and 112 thousand iterations.'][v-1]},
  note:'Selected quantities in Figure 2. Blue blocks represent convolution or groups of convolutions. Violet summarizes the prediction stages. The green bar encodes the training budget.'},
 {section:2,refs:[['3',4],['4',5],['11',15],['12',16]],label:'Select a LeNet readout',min:1,max:4,step:1,value:2,h:230,
  alt:'Select progress through training, early-stop iteration, a validation loss minimum or a final training-accuracy comparison.',
  draw(v,g){const {text,line,path,circle}=g
   const data=[
    ['Test accuracy as training proceeds','A medium-size ticket rises faster','M96 162Q166 64 553 64','M96 184Q282 95 553 85',0],
    ['Early-stop iteration vs. size','Pruning too far slows learning again','M96 85Q303 211 553 77','M96 85Q275 83 553 47',0],
    ['Validation loss as training proceeds','The dot marks the selected minimum','M96 55Q180 174 325 179T553 145','M96 54Q267 141 553 165',1],
    ['Training fit at the last checkpoint','Similar training fits can hide test gaps','M96 67H287Q407 68 553 151','M96 81Q390 89 553 177',0]
   ][v-1]
   return text(320,32,data[0],23)+line(96,47,96,190)+line(96,190,553,190)+path(data[2],'#6746ce',4)+path(data[3],'#285db5',3)
    +(data[4]?circle(325,179,9,'#00796e','#fff',2):'')+text(320,222,data[1],22)},
  readout(v){return ['Figure 3 follows test accuracy at several mask sizes and training times.','Figure 4 varies density and measures time to minimum validation loss, with speed improving then falling off.','Figure 11 tracks validation loss as training proceeds to show what early stopping selects.','Figure 12 reports training accuracy after the same full schedule alongside the other measures.'][v-1]},
  note:'Qualitative shapes referring to the selected figure. These curves have no measured ticks and do not interpolate reported results.'},
 compare(2,[['9',15],['10',15]],'Compare pruning-round restarts',[
   ['Reset to original initialization','Retrain from the saved starting values','Reset','The reset strategy reuses the original initial state for each new optimization run.'],
   ['Continue from trained weights','Keep the current trained values','Continue','The continued strategy can preserve what the previous round already learned. Figures 9–10 compare outcomes on LeNet and the convolutional models.']
 ],'Schematic contrast of the two procedures in Figures 9 and 10. The diagram highlights what differs between rounds.'),
 {section:3,refs:[['5',6],['6',7],['13',17]],label:'CIFAR-10 architecture to compare',min:1,max:3,step:1,value:2,h:236,
  alt:'A pair of bars distinguishes the gain from dropout in the dense baseline and the additional reported peak gain from pruning.',
  draw(v,g){const {text,rect}=g,a=[[2.1,2.3],[3,4.6],[2.4,4.7]][v-1]
   return text(320,33,['Conv-2','Conv-4','Conv-6'][v-1],24)
    +['Dropout dense gain','Additional peak gain'].map((name,i)=>text(20,85+i*62,name,22,'#202238',650,'start')+rect(263,60+i*62,59*a[i],36,i?'#00796e':'#6746ce',4)+text(275+59*a[i],86+i*62,a[i].toFixed(1),22,i?'#00796e':'#6746ce',650,'start')).join('')
    +text(320,211,'Test accuracy gains · percentage points',22)},
  readout(v){const a=[[2.1,2.3],[3,4.6],[2.4,4.7]][v-1];return 'Dropout baseline gain '+a[0]+' points and up to a further '+a[1]+' points with pruning in the reported comparison.'},
  note:'Reported gains from the Figure 6 discussion, in the context of Figure 5’s no-dropout runs. Figure 13 adds end-of-training fit to that comparison. Dropout runs use different learning rates.'},
 {section:4,refs:[['15',20],['16',20],['19',21],['20',22]],label:'Diagnostic distribution',min:1,max:4,step:1,value:1,h:244,
  alt:'Schematic histograms compare surviving initial weights under two optimizers and two notions of subsequent weight movement.',
  draw(v,g){const {text,rect,line}=g
   const data=[[[12,24,45,60,47,23,12],[25,44,30,11,34,57,34]],[[13,28,47,59,47,28,13],[32,55,32,13,37,48,27]],[[56,46,34,23,17,12,8],[20,32,42,37,27,21,15]],[[55,51,30,20,16,9,6],[21,28,38,41,29,24,18]]][v-1]
   return text(320,34,['Adam · starting values','SGD · starting values','Total movement','Movement away from zero'][v-1],23)
    +line(108,163,558,163)+data[0].map((n,i)=>rect(113+i*62,163-n*1.5,24,n*1.5,'#dceaff',3)+rect(139+i*62,163-data[1][i]*1.5,24,data[1][i]*1.5,'#6746ce',3)).join('')
    +text(185,203,v<=2?'Full start':'Other weights',21,'#285db5')+text(440,203,'Surviving weights',21,'#6746ce')},
  readout(v){return ['With Adam, later-layer surviving starts can become bimodal.','With SGD, the reported two-peaked shapes also appear in the first hidden layer.','Surviving weights tend to change more between the initial and final trained values.','The movement-away-from-zero diagnostic shares this broad tendency.'][v-1]},
  note:'Qualitative sketches of Figures 15–16 and 19–20. The heights are illustrative counts and omit layer-specific asymmetries.'},
 compare(4,[['17',20],['18',21],['25',24]],'Change what is preserved from initialization',[
  ['Sample from a ticket’s distribution','Same layer distribution, new placement','Sample','Figure 17 tests whether the distribution alone is enough. Resampling does not recover the original ticket result.'],
  ['Rank before any training','Initial magnitude replaces trained magnitude','Rank','Figure 18 tests pruning at iteration zero. Ranking too early underperforms trained selection.'],
  ['Perturb the remembered values','Same coordinates, values with added noise','Perturb','Figure 25 changes the amount of Gaussian noise around the saved initial values.']
 ],'Three controls that remove or disturb different parts of the ticket initialization.'),
 {section:4,refs:[['21',22],['22',22],['23',23],['24',23]],label:'Count surviving connections at a node',min:1,max:4,step:1,value:1,h:224,
  alt:'The diagram changes direction to distinguish incoming and outgoing retained connections, under either optimizer.',
  draw(v,g){const {text,circle,arrow}=g, incoming=v<=2, active=v%2===1?3:4,x=incoming?159:482
   return text(320,34,(incoming?'Incoming':'Outgoing')+' · '+(v%2?'Adam':'SGD'),24)
    +Array.from({length:6},(_,i)=>{const y=57+i*23,ink=i<active?'#6746ce':'#e4dff2';return circle(x,y,6,ink)+(incoming?arrow(x+10,y,296,115,ink,2):arrow(344,112,x-10,y,ink,2))}).join('')
    +circle(320,115,21,'#c8f2e6','#00796e',2)+text(320,204,'Retained connections per node',23)},
  readout(v){return (v<=2?'Incoming':'Outgoing')+' survival counts are tabulated per node for '+(v%2?'Adam.':'SGD.')},
  note:'Figures 21–24 measure distributions of per-node connectivity. The six edges drawn here illustrate the counting direction and optimizer change, not an observed node or optimizer effect.'},
 compare(5,[['26',25],['27',25],['28',26],['29',27],['30',27],['31',28]],'LeNet sensitivity comparison',[
  ['Adam learning rate','Vary one optimizer setting','Adam','Figure 26 compares learning rates for Adam.'],
  ['SGD learning rate','Vary one optimizer setting','SGD','Figure 27 compares learning rates for SGD.'],
  ['SGD with momentum','Vary the rate at momentum 0.9','Mom.','Figure 28 changes learning rate with momentum.'],
  ['Pruning rate per round','Change how much each round removes','Cut','Figure 29 changes pruning per round.'],
  ['Initialization scale','Change the Gaussian starting spread','Scale','Figure 30 changes the standard deviation of initial weights.'],
  ['Hidden-layer width','Change the size of the dense network','Width','Figure 31 changes the sizes of both hidden layers.']
 ],'Comparison map for Figures 26–31. Each source panel assesses validation accuracy and early-stop iterations at multiple remaining densities.'),
 compare(5,[['32',30],['33',32],['34',34],['35',35],['36',37],['37',38]],'Convolutional sensitivity comparison',[
  ['Adam learning rate','Compare across Conv-2, Conv-4 and Conv-6','Adam','Figure 32 varies Adam learning rate.'],
  ['SGD learning rate','Compare across the three network depths','SGD','Figure 33 varies SGD learning rate.'],
  ['Momentum learning rate','Hold momentum at 0.9','Mom.','Figure 34 varies learning rate with momentum.'],
  ['Pruning convolutional weights','Keep fully connected pruning at 20%','Conv','Figure 35 changes the convolutional pruning rate.'],
  ['Dropout and Adam','Retune the rate with dropout on','Drop','Figure 36 varies Adam learning rates under dropout.'],
  ['Which layer family is pruned?','Convolution, dense layers or both','Parts','Figure 37 uses parameter counts to expose very different layer budgets.']
 ],'Comparison map for Figures 32–37. The original figures show multiple depths and sparsity levels for each setting.'),
 {section:6,refs:[['7',7],['8',8],['38',41],['39',41],['40',41],['41',41]],label:'Pruning scope to examine',min:1,max:4,step:1,value:1,h:229,
  alt:'Compare layer-wise and global pruning for VGG-19 and ResNet-18 by showing how the pruning scope changes.',
  draw(v,g){const {text,rect,line}=g,n=v%2?[2,4,8]:[4,7,10],local=v>2
   return text(320,34,(v%2?'VGG-19':'ResNet-18')+' · '+(local?'Layer-wise':'Global'),24)
    +n.map((k,r)=>Array.from({length:k},(_,i)=>rect(88+i*42,57+42*r,33,29,i<(local?Math.ceil(k*.6):[2,4,4][r])?'#6746ce':'#e6ddff',5)).join('')).join('')
    +text(320,210,local?'Ranks candidates within each layer':'Ranks candidates across layer boundaries',22)},
  readout(v){return (v%2?'VGG-19. ':'ResNet-18. ')+(v<=2?'Global pruning can cut layers unequally and retain small-layer capacity.':'Layer-wise pruning applies its criterion separately within each layer. The appendix compares validation and test curves with global pruning.')},
  note:'Teaching map of the comparison in Figures 7–8 and 38–41. Dots are schematic, not the paper’s layer counts or retained weights.'},
 {section:6,refs:[['42',42],['43',42],['44',42],['45',42]],label:'Schedule experiment',min:1,max:4,step:1,value:3,h:230,
  alt:'Inspect an initial learning-rate change or a warmup sequence for each of two deep networks.',
  draw(v,g){const {text,line,path}=g, warm=v>2
   return text(320,33,(v%2?'ResNet-18':'VGG-19')+' · '+(warm?'Vary warmup length':'Vary initial rate'),23)
    +line(93,66,93,175)+line(93,175,580,175)
    +(warm?path('M93 175L'+(v===3?317:221)+' 68H580','#00796e',4):path('M93 '+(v===1?103:68)+'H580','#6746ce',4))
    +text(320,211,'Training updates →',23)},
  readout(v){return (v%2?'ResNet-18':'VGG-19')+(v>2?' compares how many iterations the linear warmup takes.':' compares several starting learning rates at fixed checkpoints.')},
  note:'Schedule sketches for Figures 42–45. Heights and slopes are schematic. The paper plots validation accuracy at training checkpoints under those settings.'},
 {section:7,refs:[['14',19]],label:'Control used when counting cost',min:1,max:3,step:1,value:1,h:229,
  alt:'The three Figure 14 conditions distinguish discovered wiring, remembered starts and randomly selected wiring.',
  draw(v,g){const {text,rect}=g
   return text(320,33,'Same number of surviving weights',23)+[0,1,2].map(i=>{
    const y=52+i*49,on=v===i+1
    return rect(33,y,574,39,on?'#e6ddff':'#f2f0f7',6)+text(51,y+26,['Found mask · Original starts','Found mask · Fresh starts','Random mask · Fresh starts'][i],22,on?'#6746ce':'#555571',650,'start')
   }).join('')+text(320,222,'The sparsity budget stays fixed',22)},
  readout(v){return ['The discovered ticket spends the search budget to choose both wiring and starting values.','Resetting randomly spends the same mask-search budget but discards the saved starting numbers.','The random sparse baseline avoids mask discovery. Figure 14 compares accuracy at the last prescribed training iteration.'][v-1]},
  note:'Schematic definition of the three measured conditions in Figure 14. The chart does not encode measured accuracy.'},
  {section:2,refs:[],label:'Training checkpoints revealed',min:1,max:5,step:1,value:3,h:235,
   alt:'The validation-loss points appear by training time. A ring shifts to the lowest revealed loss and marks the corresponding stopping checkpoint.',
   note:"Invented validation curve. A checkpoint can arrive later without replacing the best-so-far minimum. On the original experiments, test accuracy is read at the validation-selected iteration.",
   readout:v=>`Lowest revealed validation loss ${[.80,.56,.44,.44,.42][v-1].toFixed(2)} at checkpoint ${[1,2,3,3,5][v-1]}.`,
   draw:(v,g)=>{
     const {text,circle,line,path}=g
     const losses=[.80,.56,.44,.47,.42], best=[0,1,2,2,4][v-1]
     const coords=losses.map((n,i)=>[88+111*i,153-(n-.4)*252])
     const [bx,by]=coords[best]
     const joined=coords.slice(0,v).map(([x,y],i)=>`${i?'L':'M'}${x} ${y}`).join('')
     return text(95,26,'Validation loss',21,'#6746ce')+line(63,161,577,161,'#dceaff',2)
       +line(63,39,63,161,'#dceaff',2)+path(joined,'#6746ce',4)
       +coords.map(([x,y],i)=>text(x,187,String(i+1),18)+(i<v?circle(x,y,6,'#6746ce'):'')).join('')
       +circle(bx,by,12,'none','#00796e',3)
       +text(320,218,`Best so far: checkpoint ${best+1} · loss ${losses[best].toFixed(2)}`,22,'#00796e')
   }},
]
