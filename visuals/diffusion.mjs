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
 note:'Directed chain from Figure 2 compressed to four states. The speckles indicate increasing uncertainty. Actual forward noise is Gaussian.'},
{section:2,refs:[],h:202,label:'Reverse cost',min:1,max:3,value:2,
 alt:'The three terms in the bound highlight the prior mismatch, middle distribution comparisons and final pixel decoding.',
 draw(v,g){return ['Prior','Reverse steps','Pixel bins'].map((s,i)=>g.tag(110+i*210,58,s,v===i+1?'#c5efde':'#eae4fb','#352c65',171,55,21)+(i===2?'':g.arrow(199+210*i,58,227+210*i,58))).join('')+
 g.flow(110+(v-1)*210,94,320,134,'#108773')+g.text(320,176,['Fixed by the schedule','Compare two Gaussians','Assign probability to a pixel'][v-1],23)},
 readout:v=>['If terminal noise already looks like the prior, there is little mismatch left for the first term.','Known forward conditionals provide a reference at every intermediate step. Each KL adds to the bound.','The last reverse step assigns probability to the discrete observed pixel.'][v-1],
 note:'Read Equation 5 from the noise end to the data end. The boxes are categories of cost and do not encode their numerical sizes.'},
{section:3,refs:[],h:214,label:'Fresh random draw',min:-2,max:2,step:.1,value:-1,
 alt:'A fixed Gaussian centered at 0.593 and a point that moves by the fresh draw times 0.1.',
 draw(v,g){const m=.59/Math.sqrt(.99),x=320+102*v
 return g.path(Array.from({length:121},(_,i)=>(i?'L':'M')+(20+5*i)+' '+(154-94*Math.exp(-.5*((i-60)/20.4)**2))).join(' '),'#7956c6',4)+g.line(20,154,620,154)+g.line(320,51,320,156,'#6746ce',2)+g.text(320,34,'Mean ≈ 0.593',21)+g.circle(x,154,10,'#00796e')+g.text(x,197,(m+.1*v).toFixed(3),22,'#00796e')},
 readout:v=>'One sample ≈ 0.593 + 0.1 × '+v+' = '+(.59/Math.sqrt(.99)+v*.1).toFixed(3)+'. The mean stays fixed.',
 note:'One coordinate in Algorithm 2 with variance 0.01. The x-axis is the previous state. The final step uses the mean alone.'},
{section:4,refs:[],h:221,label:'Noisy position',min:-2,max:2,step:.1,value:-1,
 alt:'An arrow points toward the peak of a Gaussian. Its length grows as the noisy position moves away from the peak.',
 draw(v,g){const x=320+120*v,y=175-110*Math.exp(-v*v/2)
 return g.text(320,28,'Score of a standard normal',21)+g.path(Array.from({length:121},(_,i)=>(i?'L':'M')+(20+5*i)+' '+(175-110*Math.exp(-.5*((i-60)/24)**2))).join(' '),'#8160d1',4)+g.line(30,175,610,175)+g.circle(x,y,8,'#007967')+(v?g.arrow(x,y,x-66*v,y,'#007967',4):'')+g.text(x,207,v.toFixed(1),20)},
 readout:v=>'At x = '+v+', the derivative of log density is '+(-v).toFixed(1)+'. '+(v?'The arrow shows the drift direction before adding random noise.':'At the peak the drift is zero. A random step can still move.'),
 note:'One-dimensional teaching distribution. An image score has one component per input coordinate and depends on noise level.'},
{section:4,refs:[],h:204,label:'Stored pixel',min:126,max:130,value:128,
 alt:'The area under a continuous likelihood between two rounding thresholds is assigned to one pixel value.',
 draw(v,g){const x=320+(v-128)*98
 const y=x=>149-101*Math.exp(-.5*((x-334)/93)**2)
 return g.path(Array.from({length:120},(_,i)=>(i?'L':'M')+(20+5*i)+' '+y(20+5*i)).join(' '),'#724ec8',3)+g.path('M'+(x-49)+' 149 '+Array.from({length:99},(_,i)=>'L'+(x-49+i)+' '+y(x-49+i)).join(' ')+'L'+(x+49)+' 149Z','#00796e',2,'#a7e3cf')+g.line(37,150,602,150)+[126,127,128,129,130].map((a,i)=>g.text(124+98*i,183,a,19,a===v?'#007461':'#454164')).join('')},
 readout:v=>'All values from '+(v-.5)+' up to '+(v+.5)+' round to '+v+' apart from the tie convention. Probability is the shaded area.',
 note:'Five interior bins shown in pixel units. The end bins for 0 and 255 include the tails.'},
{section:5,refs:[['10',16]],h:220,label:'Training change',min:1,max:3,value:1,
 alt:'A growing comparison of three FID scores separates changing the prediction target from changing the weighting.',
 draw(v,g){return g.text(320,29,'CIFAR-10 · lower FID is better',21)+['Mean · full','Noise · full','Noise · simple'].map((s,i)=>g.text(28,81+i*55,s,20,undefined,600,'start')+(i<v?g.rect(191,53+i*55,[13.22,13.51,3.17][i]*24,37,i===2?'#00796e':'#7959cc',6)+g.text(561,80+i*55,[13.22,13.51,3.17][i],22):g.line(191,72+i*55,513,72+i*55,'#ddd7f0'))).join('')},
 readout:v=>['Start with the reverse mean and the full variational objective.','Switch only the prediction target. The score changes by +0.29.','Change the weights as well. FID drops by 10.34 from the previous row.'][v-1],
 note:'Numbers from Table 2 compare completed models. Figure 10 asks a separate question about how quality develops during one sampling trajectory.'},
{section:5,refs:[['6',7],['10',16],['14',20]],h:205,label:'Reverse progress',min:1,max:6,value:2,
 alt:'An image gains coarse shapes and then detail during denoising. Two miniature trends show rising Inception Score and declining FID.',
 draw(v,g){let s=g.scene('cat',33,26,187,1,v/6)
 for(let j=0;j<(6-v)*49;j++)s+=g.rect(34+((37*j+23*Math.floor(j/11))%174),25+(j*31%145),12,12,['#736898','#c7d7ef','#efedfd'][j%3],1)
 for(let k=0;k<2;k++)s+=g.text(335,62+92*k,k?'FID ↓':'IS ↑',22)+g.line(400,82+k*92,595,82+k*92)+g.path(Array.from({length:v},(_,i)=>(i?'L':'M')+(401+38*i)+' '+(k===0?77-i*i*2.1:168-55*Math.exp(-i*.58))).join(' '),k?'#00796e':'#714dce',4)+g.circle(401+38*(v-1),k===0?77-(v-1)**2*2.1:168-55*Math.exp(-(v-1)*.58),6,k?'#00796e':'#714dce')
 return s},
 readout:v=>'Stage '+v+' of six. '+(v<4?'Global shapes appear before fine details.':'Compare the whiskers and ears. Quality scores describe a batch, not the single example on the left.'),
 note:'A schematic reading of Figures 6, 10 and 14. The authors track quality over reverse steps on CIFAR-10. These six sketches and curves do not simulate the trained model.'},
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
 note:'CIFAR-10 spatial resolutions from Appendix B. The squares show grid size schematically. Time conditioning reaches every residual block.'},
{section:7,refs:[['5',7]],h:219,label:'Hundreds of steps',min:1,max:10,value:8,
 alt:'A pair of rate and distortion bars reveal the disproportionate bit cost near the end of reconstruction.',
 draw(v,g){const rate=[0,.00013,.00081,.00282,.00716,.01507,.02866,.05415,.11994,1.77581][v-1],err=[67.60125,60.9717,54.18826,46.12765,38.03236,30.80948,24.43656,18.47482,12.02277,.95136][v-1]
 return g.text(320,33,(100*v).toLocaleString('en-US')+' reverse steps',23)+[rate/1.8,err/70].map((n,i)=>g.text(80,95+i*75,i?'RMSE':'Bits / dim',20)+g.rect(156,68+i*75,314,33,'#e6e1f7',5)+g.rect(156,68+i*75,314*n,33,i?'#bd466b':'#6f49c1',5)+g.text(548,94+i*75,i?err.toFixed(2):rate.toFixed(5),19)).join('')},
 readout:v=>v===10?'The last 100 steps cost 1.65587 additional bits per dimension. RMSE falls from 12.02 to 0.95.':'At step '+100*v+', compare each measure with its own scale. The late rise in rate buys small details.',
 note:'Figure 5 redrawn from all ten Table 4 checkpoints. The two bars use different units, with scales ending at 1.8 bits per dimension and 70 intensity units.'},
{section:8,refs:[['7',7]],h:220,label:'Starting noise',min:1,max:4,value:2,
 alt:'Three alternate completions of one face share most details at low starting noise and differ more at high starting noise.',
 draw(v,g){return g.text(320,36,'One starting state · three endings',22)+[-1,0,1].map(i=>g.scene('face',55+184*(i+1),61,160,.5+i*.36*(v-1),1)).join('')},
 readout:v=>v===1?'Starting close to the original leaves little room for variation.':'Same noisy input, different later random draws. As the starting noise rises, fewer small details are fixed.',
 note:'A schematic branching experiment from Figure 7. The drawings exaggerate variability to make the effect visible.'},
{section:8,refs:[['8',8],['9',16]],h:206,label:'Blend',min:0,max:1,step:.1,value:.5,
 alt:'A middle face sketch changes with the mixture of two endpoint codes.',
 draw(v,g){return [0,v,1].map((n,i)=>g.scene('face',39+214*i,46,132,.15+.55*n)+g.text(105+214*i,32,['Face A','Blend','Face B'][i],20)).join('')+g.arrow(171,101,241,101)+g.arrow(459,101,393,101)+g.text(320,190,Math.round(100*(1-v))+'% A + '+Math.round(100*v)+'% B',22)},
 readout:v=>'The middle sketch uses a blended code with weight '+v+' on B. In the paper the authors mix noisy representations, then run a stochastic reverse chain.',
 note:'An illustration of Figures 8–9. Mixing at a noisier level gives the sampler more freedom. Figure 7 holds the starting latent fixed instead of mixing.'},
{section:8,refs:[['1',1],['3',6],['4',6],['11',17],['13',19],['16',22],['17',23],['18',24],['19',25]],h:222,label:'Sample sheet',min:1,max:6,value:3,
 alt:'Four original thumbnail drawings per row represent different samples in the paper’s galleries. The last two bedroom rows compare model sizes.',
 draw(v,g){return g.text(320,37,['CelebA-HQ','CIFAR-10','LSUN churches','Bedrooms · standard','Bedrooms · large','LSUN cats'][v-1],22)+[0,1,2,3].map(i=>g.scene(v===2?['hill','cat','room','church'][i]:['face','hill','church','room','room','cat'][v-1],27+150*i,55,132,i+v)).join('')+g.text(320,202,'FID   '+['See sample sheet','3.17','7.89','6.36','4.90','19.75'][v-1],20)},
 readout:v=>['Look across faces for changes in pose and detail.','Different object categories appear in a single unconditional sample sheet.','Separate church samples can vary in geometry and lighting.','Start at FID 6.36 for the standard bedroom model.','The larger bedroom model reports 4.90. The dataset is unchanged.','The higher cat score shows how results depend on the collection.'][v-1],
 note:'A key to the original galleries. Pictures are illustrative icons, not model outputs. Scores are reported for complete datasets in Tables 1 and 3.'},
{section:8,refs:[['12',18],['15',21]],h:211,label:'Neighbor metric',min:1,max:2,value:1,
 alt:'A face and landscape change order as color similarity gives way to a feature comparison that favors similar shapes.',
 draw(v,g){return g.text(98,35,'Query',21)+g.text(382,35,'Nearest → farther',21)+g.scene('face',37,60,135,0)+g.line(202,38,202,196)+[0,1,2].map(i=>g.scene((v===1?['hill','face','face']:['face','face','hill'])[i],236+i*132,68,114,(v===1?[0,1,2]:[1,2,0])[i])).join('')},
 readout:v=>v===1?'A pixel-distance search is sensitive to position and color. In this imagined ordering the blue background dominates.':'A feature search can favor similar shapes despite a different background. Neither measure is a test for exact memorization.',
 note:'Hypothetical rankings for the pixel and feature searches in Figures 12 and 15. No distance was computed from these drawings.'}
]
