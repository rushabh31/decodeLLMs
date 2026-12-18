export default [
 {section:1,refs:[['1',3]],h:217,label:'Activation to inspect',min:1,max:2,step:1,value:1,
  alt:'Compare the training iterations needed to reach the same CIFAR-10 training error threshold.',
  draw(v,g){const {text,rect}=g
   return text(30,33,'Iterations to 25% training error',23,'#202238',650,'start')
    +[['ReLU',1],['tanh',6]].map(([n,a],i)=>text(23,87+i*66,n,24,'#202238',650,'start')+rect(140,60+i*66,63*a,39,i+1===v?'#6746ce':'#dceaff',5)+text(154+63*a,87+i*66,a+'×',23,i+1===v?'#6746ce':'#285db5',650,'start')).join('')
    +text(320,200,'Scale relative to the ReLU run',22)},
  readout(v){return v===1?'ReLU is the one-unit reference at the 25% error threshold.':'The tanh comparison needed about six times as many iterations to reach the same training error.'},
  note:'Figure 1 threshold comparison, relative scale. This was a separate four-layer CIFAR-10 run.'},
 {section:2,refs:[['2',5]],h:260,label:'Network layer to inspect',min:1,max:8,step:1,value:3,
  alt:'Step through convolution and fully connected stages. Cross-GPU links are distinguished from same-GPU links.',
  draw(v,g){const {text,rect,line}=g,n=[96,256,384,384,256,4096,4096,1000],x=i=>57+i*75
   return text(20,30,'GPU halves or joined dense layers',23,'#202238',650,'start')
    +n.map((_,i)=>{const a=x(i),b=x(i+1),on=v===i+1
      return (i<7?line(a,84,b,84,'#aab8d5',2)+line(a,149,b,149,'#aab8d5',2):'')
       +([1,4,5,6].includes(i)&&i<7?line(a,84,b,149,'#6746ce',2)+line(a,149,b,84,'#6746ce',2):'')
       +rect(a-19,69,38,30,on?'#6746ce':'#dceaff',5)+rect(a-19,134,38,30,on?'#6746ce':'#dceaff',5)
       +text(a,194,i+1,21,on?'#6746ce':'#61667a')}).join('')
    +text(320,237,(v<=5?'Convolution · ':'Fully connected · ')+n[v-1]+(v<=5?' output maps':' outputs'),24,'#6746ce')},
  readout(v){const n=[96,256,384,384,256,4096,4096,1000][v-1];return 'Layer '+v+' has '+n+' '+(v<=5?'convolutional output maps.':'fully connected outputs.')+([2,4,5].includes(v)?' Its inputs stay within each GPU.':v===3?' It reads earlier maps from both GPUs.':'')},
  note:'Figure 2 simplified to show layer widths and GPU communication. Paired positions past layer five represent dense layers with fully shared inputs, not isolated streams.'},
 {section:3,refs:[],h:215,label:'Change the crop',min:1,max:5,step:1,value:5,
  alt:'An outlined crop explores the four corners or center of a fixed source image.',
  draw(v,g){const {text,rect,circle}=g,a=[[0,0],[49,0],[0,49],[49,49],[24.5,24.5]][v-1]
   return rect(111,23,173,173,'#dceaff',6)+circle(205,100,32,'#ffc596')
    +[[191,87],[211,93],[194,110],[219,110]].map(([x,y])=>circle(x,y,4,'#202238')).join('')
    +rect(111+a[0],23+a[1],123,123,'none',4,'#6746ce',4)+text(451,94,['Top left','Top right','Bottom left','Bottom right','Center'][v-1],25,'#6746ce')
    +text(451,127,'and its reflection',22)},
  readout(v){return ['Top left','Top right','Bottom left','Bottom right','Center'][v-1]+' and its reflection contribute two of the ten test views.'},
  note:'Toy geometry for the five crops in Section 4.1. The source and crop rectangles use an exaggerated size difference for clarity.'},
 {section:4,refs:[['3',6]],h:242,label:'Inspect examples of first-layer filters',min:1,max:3,step:1,value:1,
  alt:'Three schematic grids distinguish an edge-like filter, alternating bands and a color-selective pattern.',
  draw(v,g){const {text,rect}=g
   return text(320,33,['Edge-like weights','Alternating weights','Color contrast'][v-1],24)
    +Array.from({length:49},(_,i)=>{const x=i%7,y=Math.floor(i/7),c=v===1?(x>y?'#285db5':'#dceaff'):v===2?(y%2?'#6746ce':'#e6ddff'):(x+y>6?'#00796e':'#ffdeeb');return rect(241+x*23,49+y*22,21,20,c,3)}).join('')
    +text(320,226,'One toy kernel, shown as a grid',22)},
  readout(v){return ['An edge-like filter compares two sides of a patch.','A banded filter can respond to repeated structure.','Color weights compare color channels as well as locations.'][v-1]},
  note:'Schematic families inspired by Figure 3. The original shows all 96 learned 11 × 11 RGB kernels. These are not extracted weights.'},
 {section:5,refs:[['4',8]],h:230,label:'Read one panel of the paper figure',min:1,max:2,step:1,value:2,
  alt:'The classification panel lists candidate labels while the retrieval panel compares a query with nearby feature vectors.',
  draw(v,g){const {text,rect,circle,line}=g
   if(v===1)return text(320,36,'One predicted class list',23)
    +['Leopard','Jaguar','Other cats'].map((n,i)=>rect(139,55+49*i,370-i*80,35,i?'#e6ddff':'#c8f2e6',5)+text(153,80+49*i,n,22,'#202238',650,'start')).join('')
    +text(320,222,'Compare predictions with the supplied label',22)
   return text(320,36,'Compare hidden features',23)+circle(163,125,22,'#6746ce')+text(163,181,'Test image',23)
    +[[315,76],[365,139],[307,164],[431,104],[474,143],[447,67]].map(([x,y],i)=>line(186,125,x,y,'#d1c4f3',2)+circle(x,y,11,'#00796e')).join('')
    +text(430,211,'Six training neighbors',22,'#00796e')},
  readout(v){return v===1?'The left panel compares five classifier guesses with the supplied label.':'The right panel retrieves six training images by distance in learned feature space.'},
  note:'Figure 4’s two experimental views, with stylized shapes and sample class names. The bars do not reproduce original probabilities or rank order.'},
 {section:6,refs:[],h:222,label:'Benchmark comparison',min:1,max:2,step:1,value:2,
  alt:'Switch between the two years and compare the paper’s test-set top-five errors.',
  draw(v,g){const {text,rect}=g,r=v===1?[['SIFT + FVs',25.7],['One CNN',17]]:[['Next-best entry',26.2],['Seven CNNs',15.3]]
   return text(320,33,'ILSVRC '+(v===1?'2010':'2012')+' · test top-5 error',23)
    +r.map(([a,n],i)=>text(22,86+i*58,a,22,'#202238',650,'start')+rect(232,62+i*58,11.5*n,34,i?'#00796e':'#dceaff',5)+text(244+11.5*n,86+i*58,n.toFixed(1)+'%',22,i?'#00796e':'#285db5',650,'start')).join('')},
  readout(v){return v===1?'The single CNN reports 17.0% versus 25.7% for SIFT plus Fisher vectors.':'The seven-model entry reports 15.3% versus 26.2% for the next-best entry.'},
  note:'Tables 1 and 2. Use each comparison within its own test benchmark.'},
  {section:5,refs:[],label:'Leopard’s score before softmax',min:0,max:4,step:1,value:2,h:227,
   alt:'Four probability bars grow or shrink together as the leopard score changes, while all other input scores stay fixed.',
   note:'A four-class toy rather than ImageNet’s 1,000 classes. Softmax distributes one unit of probability across all classes and preserves their score ordering.',
   readout:v=>{
     const share=Math.exp(v)/(Math.exp(v)+Math.exp(3)+Math.exp(1)+1)
     return `Leopard receives ${(share*100).toFixed(1)} percent. The other input scores stay fixed at three, one, and zero.`
   },
   draw:(v,g)=>{
     const {text,rect}=g
     const scores=[3,v,1,0], labels=['Jaguar','Leopard','Cheetah','Lynx']
     const sum=scores.reduce((s,n)=>s+Math.exp(n),0)
     return text(134,30,'Label and score',21)+text(425,30,'Share after softmax',21)
       +scores.map((score,i)=>{
         const y=55+i*43, frac=Math.exp(score)/sum, tint=i===1?'#00796e':'#6746ce'
         return text(130,y+21,`${labels[i]} · ${score}`,21,tint)
           +rect(243,y,300,29,'#f2edff',4)+rect(243,y,300*frac,29,tint,4)
           +text(578,y+21,`${(100*frac).toFixed(1)}%`,19,tint)
       }).join('')
   }},
]
