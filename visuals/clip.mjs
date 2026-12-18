export default [
{section:1,refs:[['2',3]],label:'Learning objective',min:1,max:3,value:1,h:224,
 alt:'At comparable zero-shot performance the normalized work falls from 12 units for captions to four for a bag of words and one for matching.',
 draw(v,g){return g.text(318,33,'Relative examples to reach the same target',22)+['Caption','Bag of words','Match pairs'].map((t,i)=>g.text(30,84+55*i,t,20,undefined,600,'start')+Array.from({length:[12,4,1][i]},(_,j)=>g.rect(190+j*30,57+i*55,26,34,v===i+1?'#6643c1':'#e3def5',6)).join('')+g.text(588,83+i*55,[12,4,1][i],22)).join('')},
 readout:v=>['Predict each next word, including details that may be impossible to infer from the image.','Predict which words are present. Removing word order cuts the training examples needed by about a factor of three.','Choose which text belongs to the picture. The reported gain over predicting the word set is another factor of four.'][v-1],
 note:'Approximate ratios from Figure 2 normalized to one matching unit. These are sample efficiency comparisons for this experiment, not wall-clock speedups.'},
{section:2,refs:[['1',2],['3',5]],label:'Softmax direction',min:1,max:2,value:1,h:259,
 alt:'Select a row to compare descriptions or a column to compare images. One high-scoring cell is shared between directions.',
 draw(v,g){let s=g.text(408,32,'Descriptions',22)
 const scores=[[3,1,0],[2,4,2],[0,1,3]]
 for(let i=0;i<3;i++){
 s+=g.text(74,98+i*59,['Cat','Room','Hill'][i],21)+g.text(230+155*i,61,['“cat”','“room”','“hill”'][i],20)
 for(let j=0;j<3;j++){const on=(v===1?i:j)===1
 s+=g.tag(230+155*j,92+i*59,scores[i][j],i===1&&j===1?'#b8efdd':on?'#ddd2fc':'#eeeeF6',on?'#43258c':'#57576a',141,48)}
 }return s},
 readout:v=>v===1?'The room image compares 2, 4 and 2. Its matched text gets about 79% of the row probability.':'The room caption compares 1, 4 and 1. Its matched photo gets about 91% of the column probability.',
 note:'A toy similarity matrix for Figure 3’s two losses. Both use the same dot products. The text and image encoders in Figure 1 only run once per item.'},
{section:3,refs:[['9',11],['10',12],['11',13],['12',14],['20',41]],label:'Feature comparison',min:1,max:3,value:1,h:221,
 alt:'The experiment changes from a five-model compute sweep to a 27-task feature comparison, then to a test on tasks outside ImageNet.',
 draw(v,g){
 if(v===1)return g.text(320,34,'Five ResNets · 44× compute span',23)+g.line(75,175,587,175)+g.line(75,175,75,54)+g.path('M105 68L219 86L323 101L439 126L556 149','#6746ce',4)+[68,86,101,126,149].map((y,i)=>g.circle([105,219,323,439,556][i],y,7,'#6746ce')).join('')+g.text(320,208,'More computation → lower average error',20)
 if(v===2)return g.text(320,39,'Which frozen features win?',24)+Array.from({length:27},(_,i)=>g.rect(78+(i%9)*55,64+39*Math.floor(i/9),45,31,i<21?'#00796e':'#dfd9f5',7)).join('')+g.text(320,209,'CLIP leads on 21 of 27 datasets',21)
 return g.scene('cat',42,55,132)+g.flow(196,110,273,110)+g.rect(295,45,305,125,'#e8e0fc')+g.text(448,94,'Change the task',23)+g.text(448,137,'Read the words',22,'#5942a2')+g.text(320,203,'What transfers beyond objects?',21)},
 readout:v=>['Across the compute sweep the average zero-shot error falls roughly linearly on log axes. Individual datasets can deviate.','Give both feature extractors a learned linear head. CLIP beats Noisy Student EfficientNet-L2 on 21 datasets. Individual curves in Figure 20 reveal which model sizes work.','A model tuned for object labels may lose ground on other tasks. Compare models on the same task before attributing the gap to scale.'][v-1],
 note:'The trend sketch omits exact coordinates. The 21 wins are reported in Figure 11. A linear head learns from labeled examples even when the features are frozen.'},
{section:4,refs:[['4',7],['19',38],['21',42]],h:232,label:'Description set',min:1,max:3,value:1,
 alt:'An image is matched with raw labels, multiple prompts for one class, or rendered text for a sentiment task.',
 draw(v,g){let s=v===3?g.rect(28,59,215,119,'#fff',6,'#c5bbef')+g.text(135,126,'I loved it',24):g.scene('cat',46,46,173)
 const labels=[['cat','dog','boat'],['a photo of a cat','a small cat','a sketch of a cat'],['positive review','negative review']][v-1]
 return s+labels.map((t,i)=>g.flow(249,116,334,55+i*61,'#9481d6')+g.tag(476,55+i*61,t,v===2?'#caefdf':'#e5defc','#45338a',266,46,20)).join('')},
 readout:v=>['Each name gives one text vector. The best available match depends on the choices offered.','These three sentences describe the same class. Average their normalized vectors, then normalize again. The original prompt ensemble gained nearly five points on average over bare names.','The picture now contains words. The task is to read the phrase and classify its sentiment. A cat-versus-dog classifier has no useful option.'][v-1],
 note:'Original toy pictures for the changing tasks in Figures 19 and 21. The prompt comparison in Figure 4 covers 36 datasets.'},
{section:4,refs:[['5',8],['22',43]],h:237,label:'Benchmark',min:1,max:5,value:3,
 alt:'A diverging bar compares a zero-shot classifier with a supervised ResNet-50 probe on five datasets.',
 draw(v,g){const data=[-37.1,-34,1.9,22.5,28.9],d=data[v-1]
 return g.text(320,36,['EuroSAT','KITTI distance','ImageNet','Food101','Stanford Cars'][v-1],24)+g.line(60,136,580,136)+g.line(320,68,320,161)+g.rect(Math.min(320,320+d*6),92,Math.abs(d)*6,38,d<0?'#b73365':'#107c68',5)+g.text(320+d*3,80,(d>0?'+':'')+d,22)+g.text(160,178,'Probe wins',20,'#9e2356')+g.text(482,178,'CLIP wins',20,'#007461')+g.text(320,219,'Difference in percentage points',18)},
 readout:v=>['Satellite images favor the supervised probe by 37.1 points.','The distance task is hard to express through a class name alone.','A small ImageNet advantage hides much larger differences on other tasks.','Food names transfer well in this test.','The largest positive gap here is 28.9 points on car recognition.'][v-1],
 note:'Selected Figure 5 values. Figures 6–8 change the baseline to a probe on CLIP itself. Zero-shot matches about four examples per class on average there, with large variation. Figure 22 compares ResNets at different scales.'},
{section:4,refs:[['6',9],['7',10],['8',10]],h:249,label:'Task for the same frozen features',min:1,max:5,value:3,
 alt:'One bar extends along a log scale of labeled examples per class needed to match a zero-shot predictor. The task changes the crossover point.',
 draw(v,g){const n=[.9,6,16,48,184][v-1],x=a=>69+63*Math.log2(a)
 return g.text(320,39,['EuroSAT','Stanford Cars','ImageNet','Oxford Pets','FER2013'][v-1],24)+g.rect(39,104,x(n)-39,35,'#7151c8',6)+g.text(x(n),86,n,23)+g.line(39,151,599,151)+[1,2,4,8,16,32,64,128,256].map(a=>g.line(x(a),151,x(a),162)+g.text(x(a),191,a,19)).join('')+g.text(320,229,'Examples per class · each tick doubles',20)},
 readout:v=>['The estimate falls below one example per class. A one-shot probe already has an edge.','A probe needs about six labeled cars per class to match the text-defined classifier.','A probe trained with sixteen examples per class approximately matches the zero-shot classifier on ImageNet.','Here it takes an estimated 48 images per breed to match using the names.','The estimate reaches 184 examples per class. This large value is unusual.'][v-1],
 note:'Five of the estimated crossover points from Figure 7. These are interpolations. Figure 6 compares aggregate accuracy curves and Figure 8 reports a correlation of 0.82 with fully supervised performance. The number of labels required can vary widely despite that correlation.'},
{section:5,refs:[['13',15],['14',16],['15',17]],h:247,label:'Adaptation stage',min:1,max:3,value:1,
 alt:'A point moves right as standard test accuracy rises but downward as performance on unfamiliar images drops. The vertical distance from the trend shrinks.',
 draw(v,g){const x=215+123*(v-1),y=74+9*(v-1),base=174-(x-135)*.24
 return g.text(317,27,'Accuracy on unfamiliar images ↑',20)+g.line(102,50,102,192)+g.line(102,192,551,192)+g.line(135,174,532,79,'#9792af',4)+g.line(x,y,x,base,'#108673',6)+g.circle(x,y,10,'#5b3cba')+g.text(320,228,'Standard ImageNet accuracy →',21)+g.text(396,173,'Expected trend',18,'#5b5674')},
 readout:v=>['The green gap measures the advantage over models with similar standard accuracy.','Adding a few labels moves the classifier toward the training task. The relative advantage can shrink.','Full supervision raises ordinary ImageNet accuracy by 9.2 points in the reported comparison, while average performance under shift slips slightly.'][v-1],
 note:'Schematic positions for effective robustness. Read the vertical gap, then compare the absolute heights of the dots. The plotted coordinates are illustrative.'},
{section:6,refs:[['16',18],['17',19]],h:215,label:'Study question',min:1,max:2,value:1,
 alt:'A pet recognition comparison changes into an audit of 35 datasets for significant overlap effects.',
 draw(v,g){if(v===1)return ['People','CLIP'].map((t,i)=>g.text(85,88+i*66,t,21)+g.rect(147,57+i*66,[215,374][i],43,i?'#00796e':'#7255c4',7)+g.text(564,86+i*66,[53.7,93.5][i]+'%',21)).join('')+g.text(320,30,'Zero-shot pet recognition',22)
 return g.text(320,31,'Detected overlap · 35 tests',22)+Array.from({length:35},(_,i)=>g.circle(148+57*(i%7),59+27*Math.floor(i/7),11,i<3?'#00796e':i<5?'#b52e62':'#dcd6ed')).join('')+g.text(320,207,'3 higher · 2 lower · 30 inconclusive',20)},
 readout:v=>v===1?'The table averages differ. Figure 16 asks which breeds people and the model both find hard. A high average can still hide shared failures.':'Only five intervals exclude zero. Two overlap subsets actually score lower. Difficulty can change with the split.',
 note:'Pet averages from Table 2 accompany Figure 16. Each dot in the overlap view represents one dataset in Figure 17, using 99.5% confidence intervals.'},
{section:7,refs:[],h:214,label:'Add the child category',min:0,max:1,value:0,
 alt:'A bar chart compares harmful assignment rates across three younger age groups when one option changes.',
 draw(v,g){return g.text(320,29,'Share assigned a harmful category',22)+[30.3,35,29.5].map((a,i)=>{const n=v?[2.3,4.3,14.7][i]:a
 return g.text(91,79+i*53,['0–2','3–9','10–19'][i],22)+g.rect(150,53+i*53,a*10,32,'#e9e3f8',4)+g.rect(150,53+i*53,n*10,32,'#b73365',4)+g.text(552,77+i*53,n.toFixed(1)+'%',20)}).join('')},
 readout:v=>v?'The pictures did not change. The new option redirected predictions, especially for the youngest groups.':'The original list forces a choice among the existing labels. Read the fraction within each age group.',
 note:'Measured rates from Table 7. Figure 18 uses a different population and compares label frequencies by gender. Both audits require checking the label set and denominator.'},
{section:7,refs:[['18',24]],h:195,label:'Group denominator',min:10,max:40,value:20,step:5,
 alt:'Two groups with four images assigned a given label have different percentages when the number of pictures changes.',
 draw(v,g){return g.text(320,31,'Same label · four assignments each',22)+[20,v].map((n,i)=>g.text(75,91+i*68,'Group '+('AB'[i]),20)+g.rect(142,64+i*68,356,36,'#ebdef9',6)+g.rect(142,64+i*68,356*4/n,36,'#7154c7',6)+g.text(555,90+i*68,(400/n).toFixed(1)+'%',22)).join('')},
 readout:v=>'Four occurrences among '+v+' images represent '+(400/v).toFixed(1)+'%. Compare the fraction of each group receiving a label before interpreting a difference.',
 note:'A denominator exercise for Figure 18’s gender-linked label analysis. Counts are invented. A difference in assigned terms is not evidence about a person’s attributes.'},
{
 section:4,refs:[],h:257,label:'Sketched boat prompt angle (degrees)',min:0,max:90,step:5,value:50,
 alt:'A second normalized description arrow rotates and changes the averaged direction used as the boat class.',
 note:'Toy prompt ensemble. Normalize each description to length one, average the two vectors, then normalize that average before comparing it with the observed image.',
 draw(v,g){
  const {text,line,arrow,circle}=g,a=v*Math.PI/180,b=a/2,x=196,y=198,l=129;
  let out=text(319,32,'Two prompts build one class vector',25)+line(x,y,x+156,y,'#d5cbe7',2)+line(x,y,x,y-151,'#d5cbe7',2);
  out+=arrow(x,y,x+l,y,'#235cb4',3)+arrow(x,y,x+l*Math.cos(a),y-l*Math.sin(a),'#00796e',3)+arrow(x,y,x+l*Math.cos(b),y-l*Math.sin(b),'#6141c8',5)+circle(x,y,5,'#202238');
  out+=text(472,88,'First prompt · 0°',22,'#235cb4')+text(472,132,'Second prompt · '+v+'°',22,'#00796e')+text(472,177,'Class · '+v/2+'°',24,'#6141c8');
  return out+text(320,239,'The class direction moves between the prompts',21);
 },
 readout(v){return 'The two unit prompt arrows are 0° and '+v+'°. Their normalized mean points at '+v/2+'°. The image vector does not change.';}
}
]
