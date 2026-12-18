export default [
{section:1,refs:[['1',1],['2',2]],h:223,label:'Downsampling stages',min:0,max:4,value:1,
 alt:'The same mountain scene is sampled into successively coarser square cells. Small ripples and a distant sun disappear before the horizon.',
 draw(v,g){const n=32/(2**v),w=160/n
 let s=g.scene('hill',56,34,184)+g.flow(260,114,364,114)+g.text(318,92,'÷ '+(2**v),21)+g.text(148,208,'Original',20)+g.text(489,208,n+' × '+n+' grid',20)
 for(let y=0;y<n;y++)for(let x=0;x<n;x++){
 let a=(x+.5)/n,b=(y+.5)/n
 const c=b>.69?'#6fc7ae':Math.hypot(a-.76,b-.22)<.1?'#fabe50':b>Math.min(.16+Math.abs(a-.35)*1.53,.32+Math.abs(a-.78)*1.4)?'#9383ca':'#d9eafa'
 s+=g.rect(409+x*w,28+y*w,w+.15,w+.15,c,0)
 }return s},
 readout:v=>'One side shrinks by '+(2**v)+'×. The grid retains '+(1024/(4**v))+' positions.'+(v>2?' The ridge is now at risk, even before denoising.':' Find the smallest details the grid still separates.'),
 note:'An illustration using one sampled color per cell. The learned compressor stores multiple features at each position. Figures 1 and 2 distinguish removing fine texture from losing meaningful structure.'},
{section:2,refs:[['3',4],['8',7],['16',21]],h:246,label:'Conditioning signal',min:1,max:3,value:1,
 alt:'A box locates the cat, a mask marks unknown pixels, or a text query supplies a feature. Each steers spatial locations on the latent grid.',
 draw(v,g){let s=g.text(125,30,['Object boxes','Mask','Text tokens'][v-1],22)+g.text(484,30,'Latent grid',22)
 for(let i=0;i<36;i++){const r=Math.floor(i/6),c=i%6
 let on=v===1?c>=2&&c<5&&r>=2&&r<5:v===2?r>=3:c===3&&r===2
 s+=g.rect(393+31*c,48+31*r,28,28,on?'#7960cd':'#e2def5',4)}
 if(v===1)s+=g.rect(34,50,182,176,'#e5f7ed')+g.rect(95,111,91,90,'#b5ecd8',4,'#00796e')+g.text(140,165,'Cat',22)
 if(v===2)s+=g.scene('cat',32,53,186)+g.rect(32,139,186,72,'#63568a',2)
 if(v===3)s+=g.tag(112,78,'a',undefined,undefined,149)+g.tag(112,138,'striped','#c2f2dd',undefined,149)+g.tag(112,198,'cat',undefined,undefined,149)
 return s+g.flow(233,135,381,135)+g.text(305,110,['Place','Stack','Attend'][v-1],21)},
 readout:v=>['The box fixes a class and a region. It leaves fur, pose and background open.','The mask is aligned with spatial positions. Stack the condition with the input channels.','A position queries word features. The relevant token can differ from one location to the next.'][v-1],
 note:'A miniature of the conditioning paths in Figure 3 and the box-to-scene examples in Figures 8 and 16. Only the highlighted text contribution is drawn.'},
{section:3,refs:[['6',6],['7',6],['17',22]],h:217,label:'Compression experiment',min:1,max:4,value:2,
 alt:'A fixed grid budget is compared with a decoder’s ability to preserve the mountain scene at four compression factors.',
 draw(v,g){const f=[1,4,8,32][v-1],n=32/f
 let s=g.text(159,31,'Grid at f = '+f,23)+g.text(468,31,'Detail still available',22)
 s+=g.rect(87,53,144,144,'#ece7fb',4)+g.rect(87,53,n*4.5,n*4.5,'#7e64d0',1)
 if(v===4)s+=g.rect(391,65,153,111,'#e0dbfc',5)+g.rect(391,122,153,54,'#6ac6ad',3)
 else s+=g.scene('hill',390,62,159,0,v===3?.4:1)
 return s+g.text(312,142,(256/f)**2+'',20)+g.text(312,165,'positions',17)},
 readout:v=>['All 65,536 locations remain. This is costly when the denoiser runs repeatedly.','At f = 4 only one position in sixteen remains. The square shows area relative to pixels.','At f = 8 the budget falls again. Compare the throughput and FID curves for different step counts.','At f = 32 the tiny grid limits reconstruction. More training time cannot recover a specific discarded detail.'][v-1],
 note:'Positions are exact for a 256 × 256 image. The scenes are illustrative. Figures 6 and 17 compare fixed compute budgets on different hardware. Figure 7 varies sampling steps.'},
{section:4,refs:[['5',6],['13',15]],h:223,label:'Prompt expansion',min:1,max:3,value:2,
 alt:'The same prompt grows from mountains to mountains at sunset, then extends the scene across a wider grid.',
 draw(v,g){const x=v===3?49:201,w=v===3?542:238
 return g.text(320,31,['“mountains”','“mountains at sunset”','Same words · wider grid'][v-1],22)+g.rect(x,51,w,149,v===1?'#c9e3fc':'#fee1c6')+
 (v===1?'':g.circle(x+w*.72,116,35,'#fb9c36'))+
 g.path('M'+x+' 179L'+(x+w*.27)+' 76L'+(x+w*.6)+' 170L'+(x+w*.83)+' 117L'+(x+w)+' 175V198H'+x+'Z','#7864ab',1,'#8776c5')+
 g.path('M'+x+' 183Q320 165 '+(x+w)+' 181V202H'+x+'Z','#4f9894',1,'#68b5af')},
 readout:v=>['The noun suggests objects. It leaves lighting and camera position unconstrained.','Changing the description changes word features available to the U-Net. The sun is one possible interpretation.','A wider grid supplies more spatial positions for the same prompt. Long-range coherence is still a challenge.'][v-1],
 note:'An illustrated prompt experiment for Figure 5 and the larger-than-training canvas in Figure 13. These are drawings, not sampled model outputs.'},
{section:5,refs:[],h:228,label:'ImageNet setting',min:1,max:2,value:1,
 alt:'Two bars for precision and recall move in opposite directions as classifier-free guidance is added.',
 draw(v,g){return g.text(320,33,v===1?'Without guidance':'Guidance scale 1.5',23)+[v===1?.71:.87,v===1?.62:.48].map((a,i)=>g.text(95,101+74*i,['Precision','Recall'][i],21)+g.rect(180,76+74*i,350,32,'#e5def7',4)+g.rect(180,76+74*i,350*a,32,i?'#8363d2':'#12856e',4)+g.text(577,100+i*74,a.toFixed(2),21)).join('')},
 readout:v=>v===1?'Without guidance, recall is 0.62. The samples cover more of the reference distribution.':'At scale 1.5 precision reaches 0.87 while recall falls to 0.48. Better FID can accompany less variety.',
 note:'Numbers from Table 3 at 250 steps. The separate sample sheets in Figures 26 and 27 use 200 steps and scales 5 and 3. Inspect them for variety without treating them as the measured comparison.'},
{section:5,refs:[['26',37],['27',38]],h:239,label:'Gallery guidance scale',min:3,max:5,step:2,value:3,
 alt:'At guidance three and five a long purple arrow amplifies the same small difference between two predictions.',
 draw(v,g){return g.text(320,33,'Same model · 200 sampling steps',22)+g.line(83,109,555,109,'#cbc2ea',5)+g.arrow(83,109,83+91*v,109,'#6b42bd',7)+[0,1,2,3,4,5].map(i=>g.text(83+91*i,151,i,19)).join('')+g.circle(83+91*v,109,9,'#6341c8')+g.text(83+91*v,83,'×'+v,23,'#6746ce')+g.text(320,205,'Distance from the unconditional prediction',20)},
 readout:v=>v===3?'Figure 27 multiplies the conditional difference by three. Inspect how different images within a category look.':'Figure 26 multiplies it by five. Look for sharper class cues and repeated compositions. These sample sheets alone cannot measure recall.',
 note:'This diagram reconstructs the sampling settings. Compare the two original galleries using the links. They use different scales from the 250-step Table 3 comparison.'},
{section:5,refs:[['4',5],['28',39],['29',40],['30',41],['31',42]],h:218,label:'Training collection',min:1,max:4,value:1,
 alt:'Four draws share a type of scene but differ in details. The slider changes which population supplies the examples.',
 draw(v,g){return g.text(320,37,['CelebA-HQ','FFHQ','LSUN Churches','LSUN Bedrooms'][v-1],23)+[0,1,2,3].map(i=>g.scene(['face','face','church','room'][v-1],22+152*i,63,139,i+v*7)).join('')},
 readout:v=>['Faces sampled from a model trained on the CelebA-HQ collection.','A second face collection changes the training distribution, even though both galleries show faces.','Spire, roof and landscape can vary from one draw to the next.','Spatial arrangements also vary, even within one room category.'][v-1],
 note:'Drawn analogues of unconditional sample sheets. The switch selects a separately trained model. No class prompt is supplied to an individual draw.'},
{section:6,refs:[['9',7],['12',14],['14',18],['23',34],['24',35],['25',36]],h:240,label:'Wide-canvas condition',min:1,max:3,value:1,
 alt:'Four adjacent strips initially have conflicting horizons. A coarse guide aligns them. A semantic map assigns land, water and sky.',
 draw(v,g){let s=g.text(320,30,['Independent local detail','Coarse image guide','Region labels'][v-1],23)
 for(let i=0;i<4;i++){let x=32+144*i,y=v===1?[99,150,84,136][i]:125
 s+=g.rect(x,52,144,148,'#dbe9ff',0)+g.rect(x,y,144,200-y,'#80bdb6',0)
 if(v<3)s+=g.path('M'+x+' '+y+'l67 -49 77 49Z','#907ccc',2,'#907ccc')
 else s+=g.rect(x,103,144,22,'#8470c3',0)}
 return s+(v===3?g.text(320,88,'Sky',21)+g.text(320,121,'Land',18,'#fff')+g.text(320,170,'Water',21):g.text(320,228,v===1?'Where does the lake end?':'One continuous shoreline',19))},
 readout:v=>['Local texture can look plausible while the global layout drifts. The broken horizon exaggerates the problem.','A low-resolution reference constrains large structures while leaving individual textures open.','An aligned map can extend across a wider canvas and tell each region which class belongs there.'][v-1],
 note:'A reading aid for the panorama examples. The strips illustrate locality. The paper applies the network convolutionally across a larger grid.'},
{section:6,refs:[['15',20]],h:171,label:'Latent standard deviation',min:1,max:5,value:3,
 alt:'A rescaled signal bar grows with the square of standard deviation while the noise bar remains fixed.',
 draw(v,g){return [v*v,4].map((d,i)=>g.text(86,57+73*i,i?'Noise':'Signal',21)+g.rect(159,32+73*i,15*d,33,i?'#bd5a7a':'#7553c8',4)+g.text(577,56+i*73,d,21)).join('')},
 readout:v=>'With noise variance 4, the illustrated ratio of variances is '+(v*v/4).toFixed(2)+'. A high value leaves more signal visible at this noise level.',
 note:'The scale of a code changes what the noise schedule means. Figure 15 investigates the effect on large landscapes. The two variances here are invented.'},
{section:6,refs:[['10',8],['18',23],['19',30],['20',31]],h:230,label:'Recovered texture',min:1,max:3,value:1,
 alt:'A single small image patch can become smooth or acquire fine stripes in more than one arrangement.',
 draw(v,g){let s=g.rect(51,78,96,80,'#9779c0',5)+g.flow(174,116,295,116)+g.text(231,94,'4×',22)+g.rect(328,28,250,170,'#9779c0',7)
 if(v!==1)for(let i=0;i<8;i++)s+=g.path('M'+(346+29*i)+' 44l'+(v===2?11:-11)+' 134','#d6bef6',10)
 return s+g.text(96,192,'Small patch',18)+g.text(454,223,['Smooth','Texture A','Texture B'][v-1],18)},
 readout:v=>v===1?'A smooth reconstruction can be close to an average while losing fine structure.':'Both stripe directions could yield similar coarse pixels. A plausible detail can differ from the original.',
 note:'Zoomed texture sketch for fourfold super-resolution. Figures 18–19 also examine inputs with varied degradations. Figure 20 compares different samples from the same low-resolution input.'},
{section:7,refs:[['11',9],['21',32],['22',33]],h:220,label:'Object removal',min:1,max:4,value:2,
 alt:'A spire is selected, covered by a mask and replaced with two different possible mountain backgrounds.',
 draw(v,g){let s=g.scene('hill',215,25,210)
 if(v===1)s+=g.rect(276,102,62,62,'#fff5dc',3)+g.path('M270 102L307 54L344 102Z','#453684',2,'#5743a2')+g.rect(300,131,17,33,'#6048a6',5)
 if(v===2)s+=g.rect(267,50,80,117,'#f2e8ff',5,'#6845bb',3)+g.text(307,112,'Mask',20)
 if(v===4)s+=g.path('M267 143L311 71L347 144Z','#8271b9',2,'#8271b9')
 return s+g.text(112,120,['Select','Hide','Fill A','Fill B'][v-1],23)+g.arrow(160,111,205,111)},
 readout:v=>['Choose the object to remove.','Only the masked region is unknown. Surrounding pixels constrain the continuation.','One completion restores a plain hillside.','Another adds a ridge. Both can be plausible. Neither establishes what was behind the object.'][v-1],
 note:'Schematic inpainting sequence inspired by the object removal and multiple-completion panels. Real mask boundaries may also show reconstruction artifacts.'},
{section:7,refs:[['32',43],['33',44],['34',45]],h:206,label:'Neighbor search',min:1,max:3,value:1,
 alt:'One generated example is separated by a divider from three similar but different images in the training collection.',
 draw(v,g){const kind=v===3?'church':'face'
 return g.text(105,33,'Sample',22)+g.text(409,33,'Nearby training images',22)+g.scene(kind,34,57,143,v)+g.line(203,48,203,187)+[1,2,3].map(i=>g.scene(kind,229+(i-1)*132,66,116,v+i*.32)).join('')},
 readout:v=>'Look for matching details in the '+['CelebA-HQ','FFHQ','LSUN Churches'][v-1]+' comparison. Feature similarity and exact pixel duplication are different questions.',
 note:'Drawn examples show the layout of the VGG-16 feature searches. A handful of nonidentical neighbors cannot rule out memorization.'},
{
 section:1,refs:[],h:268,label:'Encoder value × 10',min:-12,max:12,step:1,value:4,
 alt:'A varying encoder coordinate snaps to different fixed codebook entries when it crosses their midpoint boundaries.',
 note:'One-dimensional toy for the vector-quantized compressor in §3.1. Whole vectors use the same nearest-entry idea. The paper includes the quantization in the decoder, so its diffusion model still uses continuous grid values.',
 draw(v,g){
  const {text,line,circle,arrow}=g;
  const n=v/10, entries=[-1,.2,1],k=entries.reduce((best,a,i)=>Math.abs(a-n)<Math.abs(entries[best]-n)?i:best,0),x=a=>320+193*a;
  let out=text(320,32,'Closest codebook entry',25)+line(x(-1.25),89,x(1.25),89,'#cebfe1',3)+line(x(-1.25),170,x(1.25),170,'#cebfe1',3);
  out+=circle(x(n),89,10,'#235cb4','#fff',2)+text(320,69,'Continuous encoder value',22,'#235cb4')+arrow(x(n),103,x(entries[k]),154,'#6141c8',3);
  entries.forEach((a,i)=>{out+=circle(x(a),170,i===k?11:7,i===k?'#6141c8':'#b9abc9')+text(x(a),210,a.toFixed(1),22,i===k?'#6141c8':'#61667a');});
  return out+text(320,248,'The decoder can snap to a learned prototype',22);
 },
 readout(v){const n=v/10,k=[-1,.2,1].reduce((a,b)=>Math.abs(a-n)<=Math.abs(b-n)?a:b);return 'Encoder value '+n.toFixed(1)+' selects codebook entry '+k.toFixed(1)+'.';}
}
]
