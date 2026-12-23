export default [
{section:1,refs:[['2',2]],h:214,label:'Chain direction',min:1,max:3,value:1,
 alt:'A chain of four increasingly noisy pictures. Forward arrows add noise. One training arrow uses the starting image. The sampler reverses without it.',
 draw(v,g){let s=''
 for(let i=0;i<4;i++){
 const x=36+i*161
 s+=g.scene('cat',x,61,91)
 for(let j=0;j<i*58;j++)s+=g.rect(x+Math.abs(83*Math.sin(j*823.2)),61+Math.abs(69*Math.sin(j*553.87)),9,9,['#eef1ff','#5d579c','#c3d1ef'][j%3],1)
 if(i<3&&(v!==2||i===1))s+=v===1?g.flow(x+99,100,x+151,100):g.flow(x+151,100,x+99,100)
 s+=g.text(x+45,170,['Clean','Earlier','Noisy','Noise'][i],18)
 }
 if(v===2)s+=g.path('M82 50V27H240V49','#148274',3)+g.arrow(240,28,240,52,'#148274')
 return s+g.text(320,205,['Add noise →','Clean image available during training','← Generate without a clean reference'][v-1],19)},
 readout:v=>['Each forward step sees the preceding image.','Given the clean image and current noisy image, the preceding state has a known conditional distribution.','With no original available, the learned model must supply a distribution for each reverse step.'][v-1],
 note:"Figure 2 reduced to four states. The forward route adds noise by a known Gaussian rule. The backward model predicts transitions from the current state even without its clean ancestor."},
{section:2,refs:[],h:202,label:'Reverse cost',min:1,max:3,value:2,
 alt:'The three terms in the bound highlight the prior mismatch, middle distribution comparisons and final pixel decoding.',
 draw(v,g){return ['Prior','Reverse steps','Pixel bins'].map((s,i)=>g.tag(110+i*210,58,s,v===i+1?'#c5efde':'#eae4fb','#352c65',171,55,21)+(i===2?'':g.arrow(199+210*i,58,227+210*i,58))).join('')+
 g.flow(110+(v-1)*210,94,320,134,'#108773')+g.text(320,176,['Fixed by the schedule','Compare two Gaussians','Assign probability to a pixel'][v-1],23)},
 readout:v=>['If terminal noise already looks like the prior, there is little mismatch left for the first term.','Known forward conditionals provide a reference at every intermediate step. Each KL adds to the bound.','The last reverse step assigns probability to the discrete observed pixel.'][v-1],
 note:"Equation 5 read from the noise endpoint back to a pixel image. The three boxes show where the objective’s terms enter, without encoding their magnitudes."},
{section:3,refs:[],h:214,label:'Fresh random draw',min:-2,max:2,step:.1,value:-1,
 alt:'A fixed Gaussian centered at 0.593 and a point that moves by the fresh draw times 0.1.',
 draw(v,g){const m=.59/Math.sqrt(.99),x=320+102*v
 return g.path(Array.from({length:121},(_,i)=>(i?'L':'M')+(20+5*i)+' '+(154-94*Math.exp(-.5*((i-60)/20.4)**2))).join(' '),'#7956c6',4)+g.line(20,154,620,154)+g.line(320,51,320,156,'#6746ce',2)+g.text(320,34,'Mean ≈ 0.593',21)+g.circle(x,154,10,'#00796e')+g.text(x,197,(m+.1*v).toFixed(3),22,'#00796e')},
 readout:v=>'One sample ≈ 0.593 + 0.1 × '+v+' = '+(.59/Math.sqrt(.99)+v*.1).toFixed(3)+'. The mean stays fixed.',
 note:"Invented coordinate from Algorithm 2 with mean about 0.593 and variance 0.01. At the final step the extra draw is set to zero."},
{section:4,refs:[],h:221,label:'Noisy position',min:-2,max:2,step:.1,value:-1,
 alt:'An arrow points toward the peak of a Gaussian. Its length grows as the noisy position moves away from the peak.',
 draw(v,g){const x=320+120*v,y=175-110*Math.exp(-v*v/2)
 return g.text(320,28,'Score of a standard normal',21)+g.path(Array.from({length:121},(_,i)=>(i?'L':'M')+(20+5*i)+' '+(175-110*Math.exp(-.5*((i-60)/24)**2))).join(' '),'#8160d1',4)+g.line(30,175,610,175)+g.circle(x,y,8,'#007967')+(v?g.arrow(x,y,x-66*v,y,'#007967',4):'')+g.text(x,207,v.toFixed(1),20)},
 readout:v=>'At x = '+v+', the derivative of log density is '+(-v).toFixed(1)+'. '+(v?'The arrow shows the drift direction before adding random noise.':'At the peak the drift is zero. A random step can still move.'),
 note:"Invented one-dimensional mixture. Move the position across the peaks and the gap. The gradient of log density changes with both current position and noise level."},
{section:4,refs:[],h:204,label:'Stored pixel',min:126,max:130,value:128,
 alt:'The area under a continuous likelihood between two rounding thresholds is assigned to one pixel value.',
 draw(v,g){const x=320+(v-128)*98
 const y=x=>149-101*Math.exp(-.5*((x-334)/93)**2)
 return g.path(Array.from({length:120},(_,i)=>(i?'L':'M')+(20+5*i)+' '+y(20+5*i)).join(' '),'#724ec8',3)+g.path('M'+(x-49)+' 149 '+Array.from({length:99},(_,i)=>'L'+(x-49+i)+' '+y(x-49+i)).join(' ')+'L'+(x+49)+' 149Z','#00796e',2,'#a7e3cf')+g.line(37,150,602,150)+[126,127,128,129,130].map((a,i)=>g.text(124+98*i,183,a,19,a===v?'#007461':'#454164')).join('')},
 readout:v=>'All values from '+(v-.5)+' up to '+(v+.5)+' round to '+v+' apart from the tie convention. Probability is the shaded area.',
 note:"Toy interior pixel bins for the paper’s discrete decoder likelihood. At the endpoints, the outer bins also include the Gaussian tails."},
{section:5,refs:[['10',16]],h:220,label:'Training change',min:1,max:3,value:1,
 alt:'A growing comparison of three FID scores separates changing the prediction target from changing the weighting.',
 draw(v,g){return g.text(320,29,'CIFAR-10 · lower FID is better',21)+['Mean · full','Noise · full','Noise · simple'].map((s,i)=>g.text(28,81+i*55,s,20,undefined,600,'start')+(i<v?g.rect(191,53+i*55,[13.22,13.51,3.17][i]*24,37,i===2?'#00796e':'#7959cc',6)+g.text(561,80+i*55,[13.22,13.51,3.17][i],22):g.line(191,72+i*55,513,72+i*55,'#ddd7f0'))).join('')},
 readout:v=>['Start with the reverse mean and the full variational objective.','Switch only the prediction target. The score changes by +0.29.','Change the weights as well. FID drops by 10.34 from the previous row.'][v-1],
 note:"Reported final model results from Table 2. Compare changing the prediction target to changing the loss weights. Figure 10 instead varies reverse progress during sampling."},
{section:5,refs:[['6',7],['10',16],['14',20]],h:205,label:'Reverse progress',min:1,max:6,value:2,
 alt:'An image gains coarse shapes and then detail during denoising. Two miniature trends show rising Inception Score and declining FID.',
 draw(v,g){let s=g.scene('cat',33,26,187,1,v/6)
 for(let j=0;j<(6-v)*49;j++)s+=g.rect(34+((37*j+23*Math.floor(j/11))%174),25+(j*31%145),12,12,['#736898','#c7d7ef','#efedfd'][j%3],1)
 for(let k=0;k<2;k++)s+=g.text(335,62+92*k,k?'FID ↓':'IS ↑',22)+g.line(400,82+k*92,595,82+k*92)+g.path(Array.from({length:v},(_,i)=>(i?'L':'M')+(401+38*i)+' '+(k===0?77-i*i*2.1:168-55*Math.exp(-i*.58))).join(' '),k?'#00796e':'#714dce',4)+g.circle(401+38*(v-1),k===0?77-(v-1)**2*2.1:168-55*Math.exp(-(v-1)*.58),6,k?'#00796e':'#714dce')
 return s},
 readout:v=>'Stage '+v+' of six. '+(v<4?'Global shapes appear before fine details.':'Compare the whiskers and ears. Quality scores describe a batch, not the single example on the left.'),
 note:"Original toy sketches guided by Figures 6, 10 and 14. Follow how a clean estimate sharpens while the sampling path still passes through noisy states. The curves are illustrative."},
{section:6,refs:[],h:226,label:'U-Net stage',min:1,max:7,value:3,
 alt:'The working spatial grid contracts from 32 to four, then expands to 32. Arches connect equal-resolution layers.',
 draw(v,g){let s=''
 for(let i=0;i<3;i++)s+=g.path('M'+(59+i*87)+' 92V'+(24+i*19)+'H'+(581-i*87)+'V92','#c4bce0',2)
 for(let i=0;i<7;i++){const d=Math.abs(i-3),w=12+18*d,x=59+87*i,c=i===v-1?'#7248cb':'#dcd5ef'
 s+=g.rect(x-w/2,122-w/2,w,w,c,4)+g.text(x,187,4*2**d,19)
 if(d===2)s+=g.text(x,215,'Attention',15,'#087961')
 }
 return s},
 readout:v=>'The current grid is '+[32,16,8,4,8,16,32][v-1]+' pixels on each side. '+([2,6].includes(v)?'At 16 × 16 distant positions can exchange information.':v<4?'Keep a shortcut to the matching resolution.':v===4?'The smallest grid combines broad context.':'Features from the earlier pass restore spatial detail.'),
 note:"Appendix B’s CIFAR-10 map sizes, sketched to expose the resolution changes. The step encoding supplies time to every residual block as maps shrink and expand."},
{section:7,refs:[['5',7]],h:219,label:'Hundreds of steps',min:1,max:10,value:8,
 alt:'A pair of rate and distortion bars reveal the disproportionate bit cost near the end of reconstruction.',
 draw(v,g){const rate=[0,.00013,.00081,.00282,.00716,.01507,.02866,.05415,.11994,1.77581][v-1],err=[67.60125,60.9717,54.18826,46.12765,38.03236,30.80948,24.43656,18.47482,12.02277,.95136][v-1]
 return g.text(320,33,(100*v).toLocaleString('en-US')+' reverse steps',23)+[rate/1.8,err/70].map((n,i)=>g.text(80,95+i*75,i?'RMSE':'Bits / dim',20)+g.rect(156,68+i*75,314,33,'#e6e1f7',5)+g.rect(156,68+i*75,314*n,33,i?'#bd466b':'#6f49c1',5)+g.text(548,94+i*75,i?err.toFixed(2):rate.toFixed(5),19)).join('')},
 readout:v=>v===10?'The last 100 steps cost 1.65587 additional bits per dimension. RMSE falls from 12.02 to 0.95.':'At step '+100*v+', compare each measure with its own scale. The late rise in rate buys small details.',
 note:"Exact Table 4 checkpoints for the theoretical code. View cumulative bits per dimension and pixel RMSE on separate scales. Compare the large late cost with the change in remaining pixel error."},
{section:8,refs:[['7',7]],h:220,label:'Starting noise',min:1,max:4,value:2,
 alt:'Three alternate completions of one face share most details at low starting noise and differ more at high starting noise.',
 draw(v,g){return g.text(320,36,'One starting state · three endings',22)+[-1,0,1].map(i=>g.scene('face',55+184*(i+1),61,160,.5+i*.36*(v-1),1)).join('')},
 readout:v=>v===1?'Starting close to the original leaves little room for variation.':'Same noisy input, different later random draws. As the starting noise rises, fewer small details are fixed.',
 note:"Toy redraw of Figure 7. Use a fixed intermediate state and compare possible continuations at each chosen noise level."},
{section:8,refs:[['8',8],['9',16]],h:206,label:'Blend',min:0,max:1,step:.1,value:.5,
 alt:'A middle face sketch changes with the mixture of two endpoint codes.',
 draw(v,g){return [0,v,1].map((n,i)=>g.scene('face',39+214*i,46,132,.15+.55*n)+g.text(105+214*i,32,['Face A','Blend','Face B'][i],20)).join('')+g.arrow(171,101,241,101)+g.arrow(459,101,393,101)+g.text(320,190,Math.round(100*(1-v))+'% A + '+Math.round(100*v)+'% B',22)},
 readout:v=>'The middle sketch uses a blended code with weight '+v+' on B. In the paper the authors mix noisy representations, then run a stochastic reverse chain.',
 note:"Invented reading of Figures 8–9. Both source representations are mixed at the same noise level before denoising. Compare level changes separately from blend changes."},
{section:8,refs:[['1',1],['3',6],['4',6],['11',17],['13',19],['16',22],['17',23],['18',24],['19',25]],h:222,label:'Sample sheet',min:1,max:6,value:3,
 alt:'Four original thumbnail drawings per row represent different samples in the paper’s galleries. The last two bedroom rows compare model sizes.',
 draw(v,g){return g.text(320,37,['CelebA-HQ','CIFAR-10','LSUN churches','Bedrooms · standard','Bedrooms · large','LSUN cats'][v-1],22)+[0,1,2,3].map(i=>g.scene(v===2?['hill','cat','room','church'][i]:['face','hill','church','room','room','cat'][v-1],27+150*i,55,132,i+v)).join('')+g.text(320,202,'FID   '+['See sample sheet','3.17','7.89','6.36','4.90','19.75'][v-1],20)},
 readout:v=>['Look across faces for changes in pose and detail.','Different object categories appear in a single unconditional sample sheet.','Separate church samples can vary in geometry and lighting.','Start at FID 6.36 for the standard bedroom model.','The larger bedroom model reports 4.90. The dataset is unchanged.','The higher cat score shows how results depend on the collection.'][v-1],
 note:"Original schematic markers for the paper’s galleries. The model images are in the linked source and the FID scores refer to full collections."},
{section:8,refs:[['12',18],['15',21]],h:211,label:'Neighbor metric',min:1,max:2,value:1,
 alt:'A face and landscape change order as color similarity gives way to a feature comparison that favors similar shapes.',
 draw(v,g){return g.text(98,35,'Query',21)+g.text(382,35,'Nearest → farther',21)+g.scene('face',37,60,135,0)+g.line(202,38,202,196)+[0,1,2].map(i=>g.scene((v===1?['hill','face','face']:['face','face','hill'])[i],236+i*132,68,114,(v===1?[0,1,2]:[1,2,0])[i])).join('')},
 readout:v=>v===1?'A pixel-distance search is sensitive to position and color. In this imagined ordering the blue background dominates.':'A feature search can favor similar shapes despite a different background. Neither measure is a test for exact memorization.',
 note:"Invented neighbor orders for the pixel and feature comparisons in Figures 12 and 15. Different notions of resemblance can return different nearest examples."},
{section:1,refs:[],h:284,label:'Forward steps',min:1,max:4,value:2,
 alt:'Each additional step replaces one fifth of the remaining signal variance with noise. The shortcut ends on the same distribution.',
 draw(v,g){
  const signal='#00796e',noise='#ba3863'
  let s=g.text(44,31,'Keep 80% each time',22,signal,650,'start')+g.text(592,31,'New noise',21,noise,650,'end')
  for(let i=0;i<=4;i++){
   const x=60+i*130,k=.8**i
   if(i>0)s+=g.arrow(x-86,96,x-45,96,i<=v?'#6141c8':'#cac6da',3)
   s+=g.rect(x-36,54,72,84,'#eceaf6',5)
   if(i<=v)s+=g.rect(x-36,54,72,84*(1-k),noise,2)+g.rect(x-36,138-84*k,72,84*k,signal,2)
   s+=g.text(x,169,i?'Step '+i:'Clean',19)
  }
  const w=544*.8**v
  return s+g.text(45,214,'One jump',20,'#6141c8',650,'start')+g.text(593,214,(100*.8**v).toFixed(2)+'% signal variance',19,signal,600,'end')+
   g.rect(48,231,w,26,signal,3)+g.rect(48+w,231,544-w,26,noise,3)
 },
 readout:v=>'After '+v+(v===1?' step':' steps')+', the clean coefficient is √'+(.8**v).toFixed(4)+' ≈ '+Math.sqrt(.8**v).toFixed(3)+'. The coefficient of one fresh standard normal draw is '+Math.sqrt(1-.8**v).toFixed(3)+'.',
 note:"Equation 4 with invented constant β = 0.2. The direct formula and repeated corruption have the same marginal distribution given x₀. Their independent sampled paths need not produce the same values."},
{section:2,refs:[],h:240,label:'Predicted center',min:-2,max:2,step:.5,value:1.5,
 alt:'Two Gaussian density curves have the same width. The distance between their centers controls the cost of this reverse step.',
 draw(v,g){
  let s=g.text(159,32,'Training target',22,'#00796e')+g.text(474,32,'Learned step',22,'#6141c8')+g.line(40,194,600,194)
  for(const [m,c] of [[0,'#00796e'],[v,'#6141c8']]){
   s+=g.path(Array.from({length:201},(_,i)=>(i?'L':'M')+(40+2.8*i)+' '+(194-118*Math.exp(-.5*((i-100)/20-m)**2))).join(' '),c,m?4:3)
   s+=g.line(320+56*m,75,320+56*m,194,c,2)
  }
  if(v)s+=g.arrow(320,57,320+56*v,57,'#ba3863',3)
  return s+[-4,-2,0,2,4].map(i=>g.text(320+56*i,222,i,18)).join('')
 },
 readout:v=>'KL cost = ('+v+' − 0)² ÷ 2 = '+(v*v/2).toFixed(3)+' nats. '+(v?'Try moving the same distance to the other side.':'The curves coincide. This step adds zero mismatch.'),
 note:"Toy middle term of Equation 5. Both Gaussians have variance one, isolating error in the center. A general KL comparison can also price an incorrect variance."},
{section:5,refs:[],h:246,label:'Generated spread',min:0,max:3,step:.5,value:1.5,
 alt:'Four generated feature values move symmetrically about the same mean. Two real values lie on each side of the mean.',
 draw(v,g){
  let s=g.text(320,29,'One measured feature',22)+g.line(380,44,380,192,'#c8c2db',2)
  for(const [k,d,c] of [[0,1,'#00796e'],[1,v,'#6141c8']]){
   const y=79+78*k
   s+=g.text(18,y+6,k?'Generated':'Reference',19,c,600,'start')+g.line(153,y,607,y,'#ded9ec')
   for(let i=0;i<4;i++)s+=g.circle(380+(i<2?-1:1)*70*d,y+[-23,-8,8,23][i],7,c)
  }
  return s+[-3,-2,-1,0,1,2,3].map(i=>g.text(380+70*i,224,i,18)).join('')
 },
 readout:v=>'Both means stay at zero. The standard deviations are 1 and '+v+'. The squared distance in this one-feature example is (1 − '+v+')² = '+(1-v)**2+'.',
 note:"Toy population moments illustrate FID. Equal means do not imply equal spread. Equal means and covariance still say little about a particular image."},
{section:6,refs:[],h:244,label:'Noise step',min:0,max:1000,step:25,value:350,
 alt:'A fast hand and a slow hand rotate at different rates, encoding the same time as two pairs of coordinates.',
 draw(v,g){
  let s=''
  for(const [x,d] of [[161,100],[475,1000]]){
   const a=v/d,c='#6141c8',b='#00796e',u=x+69*Math.cos(a),y=111-69*Math.sin(a)
   s+=g.circle(x,111,69,'#f3efff','#d1c5fa')+g.line(x-83,111,x+83,111,'#bab4d2')+g.line(x,28,x,194,'#bab4d2')+
    g.line(x,111,u,111,c,5)+g.line(u,111,u,y,b,5)+g.arrow(x,111,u,y,'#242544',3)+g.circle(u,y,6,'#ba3863')+
    g.text(x,222,'Angle = t ÷ '+d,20)
  }
  return s
 },
 readout:v=>'At t = '+v+' the fast pair is ('+Math.cos(v/100).toFixed(2)+', '+Math.sin(v/100).toFixed(2)+') and the slow pair is ('+Math.cos(v/1000).toFixed(2)+', '+Math.sin(v/1000).toFixed(2)+').',
 note:"Invented cosine and sine time coordinates. Their varying frequencies let different coordinates distinguish different ranges of noise steps."}
]
