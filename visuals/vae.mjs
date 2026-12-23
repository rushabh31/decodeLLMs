export default [
{section:1,refs:[['1',2]],h:214,alt:'An observed digit is used to infer a distribution over latent codes. In the generative direction a shared decoder makes an image from a code.',label:'Direction',min:1,max:2,value:1,
 draw(v,g){const rev=v===2
 return g.text(320,33,rev?'Inference · given this digit':'Generation · given a code',24)+
 g.rect(48,59,156,103,'#ece6ff')+g.rect(437,59,156,103,'#cdf4e6')+
 Array.from({length:31},(_,i)=>g.circle(126+Math.sin(i*7)*Math.sqrt(i)*10,111+Math.cos(i*7)*Math.sqrt(i)*6,3,'#8b75d6')).join('')+
 g.circle(134,104,7,'#5338ae')+g.path('M493 88 C517 62 554 94 510 108 C556 104 532 155 493 132','#106850',8)+
 g.flow(rev?424:218,111,rev?218:424,111)+g.text(320,90,rev?'Encoder q':'Decoder p',22)+g.text(125,197,'Code z',21)+g.text(515,197,'Image x',21)},
 readout:v=>v===1?'Sample z, then draw x from the decoder. Many different codes can yield a three.':'Start with x. The encoder estimates which codes could have explained this specific three.',
 note:"Figure 1 redrawn. A hidden code supplies the decoder, while an observed image supplies its approximate inference back through the encoder."},
{section:3,refs:[],h:201,alt:'Three samples all move with the mean while the same three noise draws remain fixed.',label:'Encoder mean μ',min:-1,max:1,value:0,step:.1,
 draw(v,g){let s=g.text(320,32,'Same noise draws on both passes',23)+g.line(61,150,579,150)
 for(let j=-2;j<=2;j++)s+=g.text(320+j*122,183,j,20)
 for(let j=-1;j<=1;j++){let x=320+61*j
 s+=g.circle(x,68,7,'#7460c5')+g.arrow(x,78,x+v*122,126,'#9584d7')+g.circle(x+v*122,138,8,'#00796e')}
 return s},
 readout:v=>'The three codes are '+[-.5,0,.5].map(x=>(x+v).toFixed(1)).join(', ')+'. Increasing μ by 0.1 moves every sample by 0.1. The derivative is one.',
 note:"One invented Gaussian coordinate. Moving the mean changes both the address reached for a fixed draw and the KL cost of the whole distribution."},
{section:4,refs:[],h:203,alt:'One predicted brightness controls a binary probability bar and the location of a continuous bell curve.',label:'Predicted value',min:0,max:1,value:.7,step:.05,
 draw(v,g){return g.text(162,32,'Binary pixel',23)+g.text(480,32,'Brightness',23)+g.rect(38,83,245,41,'#e7e0f8',5)+g.rect(38,83,245*v,41,'#7756cf',5)+g.text(162,170,Math.round(v*100)+'% on',21)+g.line(341,136,612,136)+g.path(Array.from({length:110},(_,i)=>(i?'L':'M')+(342+2.45*i)+' '+(136-80*Math.exp(-(((i-18)/72-v)**2)/.045))).join(' '),'#087861',4)+g.text(480,170,'Mean '+v.toFixed(2),21)},
 readout:v=>'The binary model gives an on pixel probability '+v.toFixed(2)+'. The continuous model centers a density at that brightness. Its spread here is fixed.',
 note:"Invented output examples. In the binary view the value is a probability of ink. In the continuous view it is the center of a distribution over brightness."},
{section:5,refs:[['2',7]],h:229,alt:'A moving point follows two schematic training curves, comparing the same compute budget across learning methods.',label:'Compute checkpoint',min:1,max:10,value:6,
 draw(v,g){let s=g.text(56,30,'Higher bound ↑',20,'#33344c',600,'start')+g.line(56,185,598,185)+g.line(56,50,56,185)+g.text(320,217,'Increasing computation →',19)
 for(let j=0;j<2;j++){const c=j?'#00796e':'#6141c8',y=i=>173-(j?82:118)*(1-Math.exp(-i/(j?4:2.8)))
 s+=g.path(Array.from({length:v+1},(_,i)=>(i?'L':'M')+(56+38*i)+' '+y(i)).join(' '),c,4)+g.circle(56+38*v,y(v),7,c)+g.text(458,j?111:62,j?'Wake-sleep':'AEVB',22,c,600,'start')}
 return s},
 readout:v=>v<4?'Read both methods at the same horizontal position. A faster rise means a better bound with the same computation.':'The higher curve can mean a better generator, better inference or both. Separate likelihood estimates help distinguish them.',
 note:"Schematic Figure 2 curves for MNIST and Frey Faces. The height measures the evidence lower bound at comparable computation."},
{section:6,refs:[['3',8]],h:192,alt:'Two small data comparisons and a missing Monte Carlo EM run in the full data comparison.',label:'Training set',min:1,max:2,value:1,
 draw(v,g){return g.text(320,30,v===1?'1,000 digits':'50,000 digits',23)+['AEVB','Wake-sleep','MCEM'].map((k,i)=>g.text(50,77+i*45,k,21,undefined,600,'start')+g.tag(409,69+i*45,v===2&&i===2?'No full run':'Train and test curves',v===2&&i===2?'#ffdfdf':'#ccf4e6','#30314b',320,36,20)).join('')},
 readout:v=>v===1?'All three methods can be compared using estimated marginal likelihood at three latent dimensions.':'The larger experiment omits MCEM because of its cost. An absent curve cannot tell us its accuracy.',
 note:"Experiment map of Figure 3. Monte Carlo EM is absent from the largest training comparison because it was too expensive to include."},
{section:6,refs:[['4',10],['5',10]],h:216,alt:'Smooth changes across adjacent codes are compared to sampling unrelated codes from the same grid.',label:'Latent traversal',min:1,max:6,value:3,
 draw(v,g){let s=g.text(35,33,'Nearby codes',21,undefined,600,'start')+g.text(338,33,'Independent draws',21,undefined,600,'start')
 for(let i=0;i<36;i++)s+=g.circle(72+(i%6)*25,69+Math.floor(i/6)*24,i===v+11?10:6,i===v+11?'#603fd3':'#d9d2ef')
 const digit=(x,a,b)=>g.path('M'+(x-31)+' '+(86+a)+' C'+(x+37)+' '+(36+a)+' '+(x+52)+' 120 '+(x+b)+' 126 C'+(x+56)+' 123 '+(x+34)+' 209 '+(x-36)+' '+(168+b),'#5639ab',11)
 return s+digit(263,v*2,v*3-14)+g.line(328,56,328,200)+digit(412,Math.sin(v*2)*15,Math.cos(v*3)*15)+digit(555,Math.cos(v)*16,Math.sin(v*4)*18)},
 readout:v=>'Column '+v+' moves one small step through a grid. The right side refreshes unrelated samples, so you cannot infer local smoothness from their order.',
 note:"Original strokes illustrating Figure 4’s two-dimensional traversal and Figure 5’s samples from models with several latent widths."},
{
 section:1,refs:[],h:250,label:'Chance that code A produces this digit (%)',min:10,max:90,step:5,value:80,
 alt:'Two hidden codes contribute differently to the marginal probability of a digit and to the posterior probability of each code.',
 note:'Toy discrete stand-in for the integral in §2.1. The prior gives A and B equal weights. Code B produces this digit with fixed probability 0.20.',
 draw(v,g){
  const {text,rect}=g,a=v/200,b=.10,p=a/(a+b),w=396;
  let out=text(320,31,'Where could this digit come from?',24);
  [[66,'Code A',a/(.55),'#6141c8'],[121,'Code B',b/(.55),'#00796e']].forEach(([y,name,n,c])=>{
   out+=text(131,y+25,name,22,c,650,'end')+rect(156,y,w*n,30,c,6);
  });
  out+=rect(157,177,w,27,'#c8f2e6',5)+rect(157,177,p*w,27,'#6141c8',5)+text(140,198,'Posterior',21,'#202238',650,'end');
  return out+text(320,235,'Divide each contribution by their sum',21);
 },
 readout(v){const a=v/200,b=.1;return 'The total probability of the digit is '+(a+b).toFixed(3)+'. Given this digit, the posterior chance of code A is '+Math.round(100*a/(a+b))+'%.';}
}
]
