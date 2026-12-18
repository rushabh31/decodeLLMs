import fs from 'node:fs'
const pages=JSON.parse(fs.readFileSync(new URL('../research/figures.json',import.meta.url))).esl.figures
function experiment(section,a,b,label,max,alt,note,draw,readout,value=2,min=1){
 const refs=Array.from({length:b-a+1},(_,i)=>section+'.'+(a+i)).map(id=>[id,pages[id]])
 return {section,refs,label,h:230,min,max,value,alt,note:'Teaching example. '+note,draw,readout}
}
const basics=[
experiment(1,1,3,'Observation',4,'A selected row points to a scatterplot dot, a tiny digit grid and a matrix column.','These miniature datasets each use a different representation. The fourth sample means a different object in each dataset.',
(v,g)=>{
 let s=['Pairs','Pixels','Columns'].map((t,i)=>g.text(103+i*213,32,t)).join('')
 for(let i=0;i<4;i++){
  const on=i+1===v,c=on?'#6949cf':'#ded9f1'
  s+=g.circle(44+40*i,[163,126,144,76][i],on?13:8,c)
  for(let j=0;j<5;j++)s+=g.rect(478+i*30,60+j*29,25,25,on?['#7355ce','#b2a2ee','#9b80e8'][(j+i)%3]:'#e4e1f2',4)
 }
 const code=['010110010010111','111001111100111','111001111001111','101101111001001'][v-1]
 return s+Array.from(code,(d,i)=>g.rect(276+i%3*30,60+Math.floor(i/3)*29,25,25,d==='1'?'#007965':'#ddf2ec',4)).join('')
},v=>'Sample '+v+' is one pair on the left, all 15 pixels of the digit '+v+' in the center and a whole column of measurements on the right.'),
experiment(2,1,5,'Neighbors voting',7,'Two classes lie on a line. The nearest votes surround a query with a diamond.','A one-dimensional slice of a class boundary. A tie needs a policy. The true probability at the query is unknown.',
(v,g)=>{let s=g.text(320,36,'Which class at the diamond?')+g.line(30,127,610,127)
 ;[300,366,246,419,188,501,88].forEach((x,i)=>{const c=[1,0,0,1,0,0,1][i]?'#6540be':'#007661'
 s+=(i<v?g.line(x,123,x,77,c,4):'')+g.circle(x,127,11,i<v?c:'#ded8eb')+g.text(x,184,[1,0,0,1,0,0,1][i]?'A':'B',20,c)})
 return s+g.path('M320 51L332 63L320 75L308 63Z','#ad5e21',3,'#ffcf84')},
v=>{const a=[1,1,1,2,2,2,3][v-1];return 'A gets '+a+' votes and B gets '+(v-a)+'. '+(v===a*2?'The vote is tied.':(a*2>v?'A':'B')+' wins here.')},3),
experiment(2,6,9,'Dimensions',10,'A square expands to show the length of each side needed for ten percent of a unit hypercube.','Uniform inputs, equal side lengths. The drawing shows the first two coordinates, or just a line for one dimension.',
(v,g)=>{const a=160*.1**(1/v);return g.rect(80,35,160,160,'#ece6ff',0)+g.rect(160-a/2,115-(v===1?3:a/2),a,v===1?6:a,'#6144ba',0)+g.text(430,80,'Side length')+g.line(306,121,566,121,'#dfd9f5',12)+g.line(306,121,306+a*260/160,121,'#6540be',12)+g.text(436,169,(a/1.6).toFixed(1)+'%')},
v=>'To capture 10% of the volume, span '+(100*.1**(1/v)).toFixed(1)+'% of each axis. Neighbors can be far away in many dimensions.',4),
experiment(2,10,11,'Fitted knots',6,'Adding interpolation points bends a fitted line toward training observations and away from some test points.','Purple dots train the line. Gold dots are unseen. The two endpoints always stay fixed.',
(v,g)=>{const a=[160,84,153,103,48,87,54,92],xs=[0,2,5,1,4,3,6,7].slice(0,v+1).concat(7).sort((a,b)=>a-b)
 return g.path(xs.map((i,j)=>(j?'L':'M')+(55+75*i)+' '+a[i]).join(' '),'#6d4acb',4)+a.map((y,i)=>g.circle(55+75*i,y,7,'#6445bc')+g.circle(55+75*i,166-14*i,6,'#c27023')).join('')+g.text(320,211,'Training days and unseen days',20)},
v=>'The curve now joins '+(v+2)+' training observations. Look at the distance to the gold dots as each bend appears.'),
experiment(3,1,4,'Fitted value',7,'A prediction slides along a horizontal model axis. Its distance to the target is smallest directly below it.','Two-dimensional picture of response space. The perpendicular segment is the least-squares residual. Uncertainty requires a noise model as well.',
(v,g)=>g.line(45,185,595,185)+g.line(320,53,320,185,'#b4abd6',3)+g.line(320,53,60+65*v,185,'#007a67',5)+g.circle(320,53,9,'#007a67')+g.circle(60+65*v,185,10,'#6544bd')+g.text(320,29,'Observed vector',20)+g.text(320,218,'Allowed predictions',20),
v=>'Squared distance = '+(4+(v-4)**2)+'. '+(v===4?'The residual meets the model axis at a right angle.':'Move toward the perpendicular projection.'),3),
experiment(3,5,7,'Subset size',4,'Four inputs light up in a row above a branching diagram of candidate subsets.','Each column has four possible features. The green boxes count all candidate subsets of a fixed size.',
(v,g)=>{const n=[1,4,6,4,1][v];return ['Heat','Rain','Wind','Sun'].map((t,i)=>g.tag(104+i*144,45,t,i<v?'#dcd2fc':'#efedf6','#443676',123)).join('')+Array.from({length:n},(_,i)=>{const x=320+(i-(n-1)/2)*97;return g.arrow(320,82,x,148)+g.tag(x,181,i+1,'#cdf4e7','#176656',68)}).join('')},
v=>'There are '+[1,4,6,4,1][v]+' possible subsets of size '+v+'. The highlighted inputs show one of them. Compare validation error after the search.',2,0),
experiment(3,8,10,'Penalty strength',6,'Purple ridge and green lasso coefficients shrink away from the unpenalized value.','One standardized, orthogonal input with unpenalized coefficient 4. We use half squared error and a half squared ridge penalty.',
(v,g)=>g.text(110,77,'Ridge')+g.text(110,166,'Lasso')+g.rect(180,51,400/(1+v),39,'#6f4bc8')+g.rect(180,140,100*Math.max(0,4-v),39,'#008874')+g.line(180,27,180,206),
v=>'Ridge gives '+(4/(1+v)).toFixed(2)+'. Lasso gives '+Math.max(0,4-v)+'. Only the second rule sets this coefficient exactly to zero.',2,0),
experiment(3,11,13,'Power q',4,'An absolute-power budget changes from a diamond into a circle and then a rounded square.','Each boundary spends the same unit budget on two coordinates. A lasso corner sits on a coordinate axis.',
(v,g)=>{let d='';const u=t=>Math.sign(t)*Math.abs(t)**(2/v)
 for(let i=0;i<=200;i++){let a=Math.PI*i/100;d+=(i?'L':'M')+(320+93*u(Math.cos(a)))+' '+(115+93*u(Math.sin(a)))}
 return g.path(d+'Z','#6540be',4,'#e9e2ff')+g.line(163,115,477,115)+g.line(320,8,320,222)+g.circle(413,115,7,'#007864')},
v=>'With q = '+v+', equal positive coordinates can each reach '+(.5**(1/v)).toFixed(2)+'. The green point spends the whole budget on one feature.'),
experiment(3,14,20,'Path progress',6,'Three coefficient paths begin at different points as a common penalty falls.','Orthogonal design with absolute correlations 6, 4 and 2. Lasso and least angle paths coincide in this special case.',
(v,g)=>{let s=g.line(62,189,582,189)+g.line(62,34,62,189)
 ;[0,2,4].forEach((k,i)=>{let c=['#6540be','#007360','#b43a5f'][i];s+=g.line(62+80*k,189,542,189-24*(6-k),c,4)+g.circle(62+80*v,189-24*Math.max(0,v-k),8,c)})
 return s+g.line(62+80*v,30,62+80*v,191,'#6b6188')+g.text(320,218,'Weaker penalty →',19)},
v=>'At penalty '+(6-v)+', the coefficients are '+[0,2,4].map(k=>Math.max(0,v-k)).join(', ')+'. The strongest feature enters first.',3,0),
experiment(4,1,3,'Middle class score',5,'Two sloped class scores cross below or above the horizontal score for the middle class.','The highest score decides the class. The green line can lose everywhere even though its class appears in the training set.',
(v,g)=>g.line(60,36,580,184,'#6540be',4)+g.line(60,184,580,36,'#ba395d',4)+g.line(60,181-v*24,580,181-v*24,'#007a68',5)+g.text(115,214,'Class A',19,'#6540be')+g.text(320,214,'Class B',19,'#007a68')+g.text(525,214,'Class C',19,'#ba395d'),
v=>v<3?'B never has the highest score. A or C always wins.':'B wins a region around the crossing. Watch that region expand.',2),
experiment(4,4,7,'Curvature',5,'A vertical divider bends as the classes differ in their vertical spread.','Schematic slice through a quadratic boundary. The slider controls the squared term directly.',
(v,g)=>{let s=''
 for(let k=-4;k<=4;k++)s+=g.circle(164+10*k*k,115+20*k,7,'#6741c4')+g.circle(465+6*k*k,115+18*k,7,'#008273')
 return s+g.path('M'+(302+22*v)+' 19 Q'+(302-22*v)+' 115 '+(302+22*v)+' 211','#ae3758',5)},
v=>v?'The divider bends away from the wider purple group at the extremes. The two classes can have different spreads.':'With equal covariance the squared terms cancel. The divider is straight.',2,0),
experiment(4,8,11,'Projection angle',6,'Two clusters project onto a rotating axis. Dropping their vertical offset hides their separation.','Rotate the projection through 90 degrees. Canonical directions seek high between-class spread relative to within-class spread.',
(v,g)=>{let s='',a=v*Math.PI/12,c=Math.cos(a),d=Math.sin(a)
 for(let k of [-1,1])for(let i=-2;i<=2;i++){let x=36*i,y=k*54+4*i,t=c*x+d*y,col=k>0?'#754acb':'#007866'
 s+=g.line(320+x,115+y,320+t*c,115+t*d,'#c7bdd9',2)+g.circle(320+x,115+y,7,col)+g.circle(320+t*c,115+t*d,5,col)}
 return g.line(320-101*c,115-101*d,320+101*c,115+101*d,'#48366b',2)+s},
v=>'The projected centers are '+(108*Math.sin(v*Math.PI/12)).toFixed(1)+' diagram units apart. Compare that gap to the projected width of a group.',3,0),
experiment(4,12,13,'Logistic coefficient',5,'A probability curve flattens as the coefficient approaches zero. A marker follows the prediction for input one.','One standardized input and a zero intercept. Shrinking a coefficient makes predictions less sensitive to that input.',
(v,g)=>{const y=x=>193-160/(1+Math.exp(-x*v))
 return g.line(60,113,580,113)+g.line(320,23,320,204)+g.path(Array.from({length:101},(_,i)=>(i?'L':'M')+(60+5.2*i)+' '+y((i-50)/25)).join(' '),'#714dcd',4)+g.circle(450,y(1),9,'#008470')+g.text(450,221,'x = 1',18)},
v=>'At x = 1 the score is '+v+' and the probability is '+(100/(1+Math.exp(-v))).toFixed(1)+'%.',2,0),
experiment(4,14,16,'Half-width',5,'A strip around a separator grows until it touches or includes examples.','Fixed separating line. The largest empty open strip touches the nearest sample on each side.',
(v,g)=>g.rect(320-34*v,18,68*v,190,'#e8e0ff',0)+g.line(320,18,320,208,'#5136a4',3)+[-6,-4,-3,3,5,7].map((n,i)=>g.circle(320+34*n,[180,108,60,135,48,173][i],11,n<0?'#6945cd':'#00755f')).join('')+g.arrow(320,94,320+34*v,94),
v=>v<3?'There is room to widen the strip.':v===3?'Two examples touch its edges. They limit the width.':'Some points lie inside the margin, even though the line still classifies them correctly.'),
experiment(5,1,4,'Knot position',6,'A fitted line changes slope at the selected knot. A dashed continuation shows where the old slope would have gone.','A linear spline with one hinge. Cubic splines can also match the first two derivatives at a join.',
(v,g)=>{let x=60+65*v,y=177-17*v;return g.line(60,177,580,41,'#c7b5f9',4)+g.path('M60 177L'+x+' '+y+'L580 '+(y+7*(8-v)),'#6745be',5)+g.line(x,25,x,194)+g.circle(x,y,10,'#007657')+g.text(x,217,'Knot',18)},
v=>'The extra column stays zero for the first '+v+' intervals. After the knot every new step adds a negative adjustment to the old trend.',3),
experiment(5,5,9,'Roughness penalty',6,'A purple curve loses small oscillations as the penalty increases, leaving a broad trend.','Two cosines and a linear trend illustrate differential shrinkage. This is a simplified smoother, with no fitted data.',
(v,g)=>g.path(Array.from({length:161},(_,i)=>(i?'L':'M')+(40+3.5*i)+' '+(145-i*.45+30*Math.cos(i/20)/(1+v*.12)+23*Math.cos(i/4)/(1+3*v))).join(' '),'#6d47bc',5)+g.text(320,211,'Position →',19),
v=>'The fast wave retains '+Math.round(100/(1+3*v))+'% of its amplitude. The slower wave retains '+Math.round(100/(1+.12*v))+'%.',1,0),
experiment(5,10,15,'Radial width',5,'An array of dots grows outward from a center as a radial feature gets wider.','Dot area encodes a Gaussian basis evaluated at each grid location. A tensor product of two Gaussian factors gives this circular footprint.',
(v,g)=>{let s=''
 for(let i=-8;i<=8;i++)for(let j=-3;j<=3;j++)s+=g.circle(320+i*29,115+j*29,12*Math.exp(-(i*i+j*j)/(4*v*v)),(i||j)?'#6442bc':'#007866')
 return s},
v=>'Two grid spaces from the center the response is '+Math.exp(-2/(v*v)).toFixed(2)+'. A wider feature activates at more positions.'),
experiment(5,16,19,'Detail threshold',6,'Pairs of observations move to their pair average when their detail coefficient is small.','One Haar step. The pair mean is retained. Hard thresholding drops a half-difference only when its magnitude is below the cutoff.',
(v,g)=>[2,5,1,4,3,1].map((d,i)=>{let x=49+94*i,y=100+22*Math.sin(i),z=d<v?0:d*12;return g.line(x,y-12*d,x+55,y+12*d,'#cac0e2',4)+g.line(x,y-z,x+55,y+z,'#6245bf',5)+g.circle(x,y-z,7,'#00775f')+g.circle(x+55,y+z,7,'#00775f')+g.text(x+28,213,'Δ '+d,19)}).join(''),
v=>[2,5,1,4,3,1].filter(n=>n>=v).length+' of six detail coefficients survive. Faint lines show the original pairs.'),
experiment(5,20,20,'Basis position',5,'A triangular basis slides along an array of evenly spaced knots. Only two adjacent intervals contribute.','A second-order B-spline has a triangular profile on uniform knots. Higher orders extend over more intervals.',
(v,g)=>{const x=80+80*v;return g.path('M'+(x-80)+' 179L'+x+' 41L'+(x+80)+' 179Z','#6242c4',4,'#e5ddff')+g.line(50,179,590,179)+Array.from({length:7},(_,i)=>g.circle(80+80*i,179,6,'#007667')+g.text(80+80*i,212,i,18)).join('')},
v=>'Basis '+v+' peaks at knot '+v+'. Its value is zero outside knots '+(v-1)+' to '+(v+1)+'.'),
experiment(6,1,7,'Bandwidth',5,'Five increasing outcomes are weighted by distance to the left edge. The local mean sits above the first point.','The outcomes lie on a line. Circle area shows Gaussian weight up to a minimum dot size. A local linear fit recovers the left edge exactly here.',
(v,g)=>{let s='',n=0,d=0
 for(let i=0;i<5;i++){const w=Math.exp(-i*i*2/(v*v));s+=g.circle(85+i*118,180-34*i,4+18*Math.sqrt(w),'#7253cf');d+=w;n+=w*i}
 return g.line(85,180,557,44,'#524572',2)+s+g.line(32,180-34*n/d,190,180-34*n/d,'#007962',5)+g.text(93,220,'Edge',18)},
v=>{let a=[0,1,2,3,4].map(i=>Math.exp(-i*i*2/v**2));return 'True value at the edge = 0. The green local mean rises to '+(a.reduce((s,w,i)=>s+w*i,0)/a.reduce((s,w)=>s+w)).toFixed(2)+' as warmer days contribute.'}),
experiment(6,8,12,'Rain level',5,'The temperature slope gradually flattens for wetter days. Faint lines show alternate rain settings.','Illustrative varying-coefficient regression. Holding one input fixed gives a slice through a fitted surface.',
(v,g)=>[1,2,3,4,5].map(i=>g.line(93,166,547,166-28*(5-i),i===v?'#6540be':'#cbc3e5',i===v?6:2)).join('')+g.circle(547,166-28*(5-v),9,'#007766')+g.text(320,208,'Temperature →',20),
v=>'At rain level '+v+', each extra degree adds '+((5-v)/2).toFixed(1)+' rentals to this forecast. The slope depends on rain.'),
experiment(6,13,17,'Kernel spread',6,'Four bumps widen and combine into a density curve with fewer peaks.','Equal Gaussian components, unit total area in the full distribution. Tails extend beyond the window.',
(v,g)=>{let s=''
 for(const j of [0,1,2,3,4])s+=g.path(Array.from({length:121},(_,k)=>{const n=[30,38,80,87].reduce((a,m,i)=>a+(j===4||j===i?124*Math.exp(-.5*((k-m)/(v*2.5))**2)/v:0),0);return(k?'L':'M')+(20+5*k)+' '+(190-n)}).join(' '),j===4?'#6843bf':'#8dc9b7',j===4?5:2)
 return s+[30,38,80,87].map(x=>g.circle(20+x*5,202,6,'#007665')).join('')},
v=>'The spread is '+(v*2.5)+' units. Each measurement contributes one quarter of the probability mass to the purple sum.'),
experiment(7,1,3,'Model flexibility',7,'A shortening bias bar and a growing variance bar stack with fixed noise.','Hypothetical expected squared prediction error. The three contributions add because the response noise is independent of the fit.',
(v,g)=>{let b=6*(8-v)**2,w=v*v*6
 return g.rect(32,78,b,65,'#7350cd',4)+g.rect(32+b,78,w,65,'#008976',4)+g.rect(32+b+w,78,66,65,'#edaf46',4)+g.text(106,194,'Bias²',21,'#6143b9')+g.text(320,194,'Variance',21,'#007561')+g.text(528,194,'Noise',21,'#945510')},
v=>'Bias² '+(8-v)**2+' + variance '+v*v+' + noise 11 = '+((8-v)**2+v*v+11)+'. Look for the lowest total.',4),
experiment(7,4,7,'Fitted parameters',6,'A falling deviance bar meets an increasing penalty. A vertical line marks the lowest total.','Illustrative Akaike criterion with constant terms omitted. The penalty is twice the number of free parameters for regular maximum likelihood fits.',
(v,g)=>{let a=[28,20,17,16,15,14][v-1];return g.rect(60,90,16*a,55,'#6a4bbf')+g.rect(60+16*a,90,32*v,55,'#00846f')+g.line(428,45,428,179)+g.text(320,210,'Fit cost + complexity cost',20)},
v=>{let n=[28,20,17,16,15,14][v-1];return 'AIC = '+n+' + '+(2*v)+' = '+(n+2*v)+'. The line marks 23, the minimum across these six fits.'}),
experiment(7,8,11,'Held-out fold',5,'A gold validation fold stays separate as the other four folds feed feature selection.','Exchangeable rows in five groups. For a forecast, use the forward split shown in the opening example instead.',
(v,g)=>Array.from({length:5},(_,i)=>g.tag(82+119*i,47,i+1,i+1===v?'#ffda8c':'#e4dffc','#493983',94)+ (i+1===v?g.line(82+119*i,73,82+119*i,93,'#bf6c20',4):g.arrow(82+119*i,73,320,147,'#7958cf'))).join('')+g.tag(320,178,'Select features and fit','#cff3e7','#186355',322),
v=>'Fold '+v+' contributes no labels to feature selection. Use it to score the model only after training.'),
experiment(7,12,15,'Resample',4,'Arrows connect repeated bootstrap draws to original rows. Unused rows remain gold.','Four predetermined samples with replacement. Each has the same number of draws as original rows.',
(v,g)=>{const a=[[1,3,3,3,4],[2,4,5,5,1],[3,3,2,2,5],[5,2,4,4,4]][v-1];return a.map((n,i)=>g.tag(80+120*i,44,i+1,a.includes(i+1)?'#dee0ff':'#ffdb89','#463e84',76)+g.arrow(80+120*(n-1),74,80+120*i,153)+g.tag(80+120*i,185,n,'#bcebdc','#245950',76)).join('')},
v=>'Original rows '+['2 and 5','3','1 and 4','1 and 3'][v-1]+' are absent. They can test a model fitted to the lower row.'),
experiment(8,1,4,'Prior precision',5,'A narrow posterior density moves from the observation toward the prior center.','One Gaussian observation at 4 with unit variance and a Gaussian prior centered at zero. Zero precision denotes the flat prior limit.',
(v,g)=>{let a=1+v,m=4/a;return g.line(156,26,156,188)+g.line(464,26,464,188)+g.path(Array.from({length:121},(_,i)=>{const x=i/15-2;return(i?'L':'M')+(156+x*77)+' '+(186-59*Math.sqrt(a)*Math.exp(-.5*a*(x-m)**2))}).join(' '),'#6044c4',5)+g.text(156,214,'Prior center',19)+g.text(464,214,'Observation',19)},
v=>'Posterior mean '+(4/(1+v)).toFixed(2)+', standard deviation '+(1/Math.sqrt(1+v)).toFixed(2)+'. A stronger prior pulls the estimate toward zero.',1,0),
experiment(8,5,8,'Position of observation',8,'A point moves between two Gaussian centers. A split bar shows its fractional membership.','Equal prior weights, means 2 and 6, variance 2 in each group. This is one expectation step of a mixture fit.',
(v,g)=>{let a=480/(1+Math.exp(2*(v-4)));return g.line(80,107,560,107)+g.text(200,59,'Group A',21,'#6940c6')+g.text(440,59,'Group B',21,'#007461')+g.circle(200,107,17,'#6940c6')+g.circle(440,107,17,'#007461')+g.circle(80+60*v,107,10,'#ffcb69','#925121')+g.rect(80,165,a,29,'#6940c6',0)+g.rect(80+a,165,480-a,29,'#007461',0)},
v=>'Assign '+(100/(1+Math.exp(2*(v-4)))).toFixed(1)+'% of this observation’s weight to A. The rest goes to B.',4,0),
experiment(8,9,11,'Bootstrap voters',7,'Seven trees vote one by one. A two-color bar updates the class fractions.','Seven synthetic binary predictions. Hard votes and averaged probabilities can give different decisions.',
(v,g)=>{let n=0;return [1,0,0,1,1,0,1].map((x,i)=>{if(i<v)n+=x;return g.tag(74+82*i,71,i<v?(x?'A':'B'):'?',i<v?(x?'#dcd4ff':'#b7efde'):'#efecf2','#322c53',66)}).join('')+g.rect(41,138,558*n/v,47,'#7045c3',4)+g.rect(41+558*n/v,138,558*(1-n/v),47,'#007461',4)},
v=>{let n=[1,1,1,2,3,3,4][v-1];return 'A receives '+n+' of '+v+' votes. '+(n*2===v?'A tie needs a rule.':n*2>v?'A leads.':'B leads.')},3),
experiment(8,12,13,'Input perturbation',6,'A cloud of possible inputs spreads across a fixed classification boundary.','A sensitivity check along one coordinate. Each of the nine perturbations has equal weight. Only points strictly to the right count as B.',
(v,g)=>g.line(327,24,327,200,'#535373',4)+Array.from({length:9},(_,i)=>{const x=255+(i-4)*9*v;return g.circle(x,35+20*i,8,x>327?'#008067':'#6540be')}).join('')+g.text(107,211,'A')+g.text(533,211,'B'),
v=>Array.from({length:9},(_,i)=>255+(i-4)*9*v).filter(x=>x>327).length+' of nine perturbed inputs cross into class B. Far from a boundary the decision tends to persist.',3)
]

// Chapter 9 onward
const part9 = [
{
 section:9,refs:[["9.1",322],["9.2",325],["9.3",328],["9.4",333],["9.5",334],["9.6",335]],h:233,label:'Look at a different tree operation',min:1,max:6,step:1,value:2,
 alt:'A sequence of views compares additive terms, tree partitions, impurity, pruning, and threshold-based evaluation.',
 draw(v,g){
  const {text,line,path,rect,circle}=g
  const labels=['Additive term and observed cases','Two-stage CART partition','Two-class node impurity','Validation chooses a size','Keep the pruned branches','ROC varies the cutoff']
  let plot=''
  if(v===2||v===5){
   plot=rect(105,60,430,115,'#dceaff',5)
    +line(306,60,306,175,'#6746ce',4)
    +(v===2?line(306,120,535,120,'#6746ce',4):'')
    +Array.from({length:15},(_,i)=>circle(123+(i*67)%387,70+(i*27)%94,6,i%3?'#285db5':'#b52e62')).join('')
  }else{
   const curves=[
    'M105 157Q217 160 312 112T535 78','','M105 174Q320 37 535 174','M105 74Q298 205 535 94','','M105 174Q155 68 535 59'
   ]
   plot=line(105,58,105,175)+line(105,175,535,175)+path(curves[v-1],'#6746ce',4)
   if(v===1)plot+=Array.from({length:12},(_,i)=>line(122+33*i,175,122+33*i,184,'#b52e62',2)).join('')
   if(v===3)plot+=path('M105 174L320 101L535 174','#00796e',2)
   if(v===4)plot+=circle(321,151,10,'#00796e','#fff',2)
   if(v===6)plot+=line(105,175,535,58,'#c3bdd4',2)
  }
  return text(320,32,labels[v-1],23)+plot+text(320,218,['Partial fit and rug marks','Each split divides one existing region','Mixing both classes raises impurity','The smallest error is not at either end','Remove an extra split','Sweep false- and true-positive rates'][v-1],21)
 },
 readout(v){return ['Rug marks show where the observed predictor lies.','A second split only divides its parent region.','Impurity is low in pure nodes and high near an even mix.','Use held-out cases to choose tree complexity.','A pruned tree drops weak branches and keeps useful partitions.','A cutoff sweep changes both the true-positive and false-positive rates.'][v-1]},
 note:'Schematic views of Figures 9.1–9.6. No original spam-error values or predictor coordinates are encoded.'
},
{
 section:9,refs:[["9.7",338],["9.8",338]],h:217,label:'Peels applied to the candidate box',min:0,max:3,step:1,value:1,
 alt:'A box sheds outer strips, leaving a smaller region with a higher fraction of target cases in the toy example.',
 draw(v,g){const {text,rect,circle}=g
  const blue=[[73,65],[120,119],[158,139],[432,70],[528,120],[556,148],[349,95]],pink=[[256,91],[278,105],[310,71],[335,110],[368,128],[301,138],[269,122]]
  return text(320,31,'Patient rule induction',24)+rect(56+48*v,47+4*v,528-96*v,119-8*v,'#e6ddff',5,'#6746ce',3)
   +blue.map(([x,y])=>circle(x,y,7,'#285db5')).join('')+pink.map(([x,y])=>circle(x,y,7,'#b52e62')).join('')
   +text(320,201,'A smaller box can improve concentration',22)},
 readout(v){const p=[[73,65],[120,119],[158,139],[432,70],[528,120],[556,148],[349,95],[256,91],[278,105],[310,71],[335,110],[368,128],[301,138],[269,122]],a=p.map(([x,y],i)=>x>=56+48*v&&x<=584-48*v&&y>=47+4*v&&y<=166-4*v?i:-1).filter(i=>i>=0);return 'This toy box retains '+a.length+' cases, with '+a.filter(i=>i>=7).length+' target cases.'},
 note:'Schematic of PRIM peeling and the size-versus-mean tradeoff in Figures 9.7–9.8.'
},
{
 section:9,refs:[["9.9",341],["9.10",342],["9.11",343],["9.12",345],["9.13",349]],h:239,label:'Local model operation',min:1,max:5,step:1,value:1,
 alt:'Inspect hinge bases, a new knot, their product, term-count validation or gated experts.',
 draw(v,g){const {text,rect,path,line,tag,arrow}=g
  let s=text(320,34,['Paired hinge bases','Add a split basis','Multiply two hinges','Check term count','Mix predictions with gates'][v-1],23)
  if(v===5)return s+tag(137,103,'Input','#e6ddff','#4935a0',132,42,22)+arrow(210,103,275,81)+arrow(210,103,275,138)+tag(354,79,'Expert A','#dceaff','#285db5',145,40,22)+tag(354,139,'Expert B','#c8f2e6','#00796e',145,40,22)+arrow(435,79,498,111)+arrow(435,139,498,116)+text(540,119,'Mix',23)+text(320,219,'Gate weights vary with the input',21)
  s+=line(104,174,536,174)+line(104,48,104,174)
  if(v===1||v===2)return s+path('M104 174H'+(v===1?315:363)+'L536 63','#c34e0e',4)+path('M104 65L'+(v===1?315:363)+' 174H536','#285db5',3)+text(320,218,v===1?'Two reflected hinge functions':'Choose the knot during model building',22)
  if(v===3)return s+rect(316,61,220,113,'#c8f2e6',4)+path('M317 173L533 62','#00796e',4)+text(320,218,'Both hinge factors must be positive',22)
  return s+path('M104 75Q278 222 536 107','#6746ce',4)+text(320,218,'Held-out error can favor an intermediate size',21)
 },
 readout(v){return ['Two components rise on opposite sides of a knot.','MARS searches over existing terms and candidate new knots.','A product of hinges is nonzero only when both factors are nonzero.','Independent test error assesses the number of basis functions.','A gating rule gives more influence to an expert in one part of input space.'][v-1]},
 note:'Teaching views of Figures 9.9–9.13, with invented positions and curve shapes.'
},
{
 section:10,refs:[["10.1",357],["10.2",359],["10.3",364]],h:216,label:'Example currently misclassified',min:1,max:6,step:1,value:2,
 alt:'A toy boosting round assigns a larger next-round weight to the example predicted incorrectly.',
 draw(v,g){const {text,rect,arrow}=g
  return text(320,33,'A stump missed one training case',23)
   +Array.from({length:6},(_,i)=>{const x=77+97*i,w=i+1===v;return rect(x-32,59,64,40,w?'#ffdeeb':'#dceaff',6)+text(x,87,i+1,22,w?'#b52e62':'#285db5')+arrow(x,104,x,128)
    +rect(x-23,135,w?46:28,w?40:25,w?'#b52e62':'#285db5',4)}).join('')
   +text(320,203,'Later stumps train using revised weights',22)
 },
 readout(v){return 'Case '+v+' gets a larger weight in the next round. Figure 10.3 separates training classification error from the expense of low or negative margins.'},
 note:'Toy reweighting from Figure 10.1. Figures 10.2–10.3 compare stump training curves and distinguish test error, training error and exponential loss.'
},
{
 section:10,refs:[["10.4",366],["10.5",369]],h:242,label:'Signed margin (tenths)',min:-15,max:15,step:1,value:0,
 alt:'Moving along the margin changes exponential and binomial losses, with negative margins penalized more.',
 draw(v,g){const {text,line,path,circle}=g,x=n=>320+152*n,y=n=>173-25*n
  const a=n=>Math.exp(-n),b=n=>Math.log1p(Math.exp(-2*n)),n=v/10
  return text(172,35,'Exponential',22,'#b52e62')+text(467,35,'Binomial deviance',22,'#6746ce')
   +line(90,173,551,173)+line(320,56,320,175)
   +[a,b].map((f,i)=>path(Array.from({length:51},(_,j)=>{const t=-1.5+j*.06;return(j?'L':'M')+x(t)+' '+y(f(t))}).join(' '),i?'#6746ce':'#b52e62',3)+circle(x(n),y(f(n)),7,i?'#6746ce':'#b52e62','#fff',2)).join('')
   +text(320,216,'Negative margin means the wrong sign',22)},
 readout(v){const n=v/10;return 'Margin '+n.toFixed(1)+'. Exponential loss '+Math.exp(-n).toFixed(2)+', binomial loss '+Math.log1p(Math.exp(-2*n)).toFixed(2)+'. Regression instead compares residuals; Huber is quadratic near zero and linear far away.'},
 note:'Calculated curves for two Figure 10.4 losses. Figure 10.5 compares squared, absolute and Huber penalties for regression rather than sign errors.'
},
{
 section:10,refs:[["10.6",373],["10.7",374],["10.8",374],["10.9",382],["10.10",383],["10.11",385],["10.12",386]],h:239,label:'What does the boosted fit reveal?',min:1,max:4,step:1,value:2,
 alt:'Switch between variable influence, a partial-dependence curve, a coordinate effect and a learning curve.',
 draw(v,g){const {text,rect,path,line}=g,a=['Importance across predictors','Dependence on one feature','Additive coordinate effect','Tune the iterate and tree size'][v-1]
  let s=text(320,35,a,23)+line(92,174,561,174)+line(92,53,92,175)
  if(v===1)return s+[296,179,110,68].map((w,i)=>rect(119,59+i*25,w,17,'#dceaff',3)+rect(119,59+i*25,w,17,i===0?'#6746ce':'#285db5',3)).join('')
  const curves=['','M92 162Q176 151 239 99T561 65','M92 74Q320 204 561 72','M92 60Q140 116 231 136T561 128']
  return s+path(curves[v-1],'#6746ce',4)+text(320,218,['','Average over the other predictors','Stumps can build a sum of such effects','Depth, learning rate and subsampling matter'][v-1],22)},
 readout(v){return ['Relative importance summarizes how often and how strongly predictors improve splits.','Partial dependence averages a fitted prediction over the other observed predictors. It can also use two focal predictors.','A sum of stump effects approximates the additive structure. Larger trees permit interactions.','The simulation curves compare size, loss and sample fraction across training iterations.'][v-1]},
 note:'Unscaled visual motifs for spam-model diagnostics in Figures 10.6–10.8 and simulation controls in Figures 10.9–10.12.'
},
{
 section:10,refs:[["10.13",391],["10.14",392],["10.15",393],["10.16",393],["10.17",394]],h:238,label:'California housing diagnostic',min:1,max:4,step:1,value:1,
 alt:'Review held-out error, variable influence, dependence on pairs and effects of location in four schematic views.',
 draw(v,g){const {text,rect,path,line,circle}=g
  let s=text(320,34,['Error by iteration','Predictor influence','Age × occupancy','Location effect'][v-1],23)
  if(v===1)return s+line(94,64,94,176)+line(94,176,557,176)+path('M95 65Q197 162 327 145T557 148','#6746ce',4)+text(325,220,'Average absolute error',22)
  if(v===2)return s+[393,284,197,149].map((w,i)=>rect(117,62+i*27,w,17,i?'#dceaff':'#6746ce',4)).join('')+text(320,217,'Some variables account for more splits',22)
  return s+Array.from({length:36},(_,i)=>rect(147+i%9*38,54+Math.floor(i/9)*30,34,26,['#dceaff','#e6ddff','#c8f2e6','#6746ce'][v===3?(Math.floor(i/9)+i%9>8?3:i%3):(i*7+Math.floor(i/9))%4],3)).join('')
    +text(320,218,v===3?'A joint profile can reveal interactions':'Fit a surface across the state',22)},
 readout(v){return ['Compare methods at the same stage using average absolute error.','Influence ranks are distinct from effect sizes.','Two predictors can interact: dependence on one changes with the other.','The paper maps the fitted location effect, holding the model’s dependence definition fixed.'][v-1]},
 note:'Schematic diagnostic types from Figures 10.13–10.17. The colored grid is not a California map or estimated value surface.'
},
{
 section:10,refs:[["10.18",396],["10.19",397],["10.20",398],["10.21",399]],h:229,label:'Trawl prediction view',min:1,max:4,step:1,value:2,
 alt:'A schematic trawl analysis separates sample locations, fit diagnostics, predictors and catch outputs.',
 draw(v,g){const {text,rect,circle,path,line}=g,labels=['Trawl locations','Validate tree count','Dependence on ocean conditions','Predict presence or catch']
  let s=text(320,35,labels[v-1],23)
  if(v===2)return s+line(95,58,95,173)+line(95,173,555,173)+path('M95 67Q164 146 303 156T555 147','#6746ce',4)+text(320,213,'Mean deviance across fitted tree counts',22)
  if(v===3)return s+line(95,58,95,173)+line(95,173,555,173)+path('M95 152Q272 151 337 89T555 80','#00796e',4)+text(320,213,'Inspect a partial dependence profile',22)
  s+=path('M110 159L193 122L251 143L303 85L370 120L417 70L530 58','#285db5',4)
  return s+Array.from({length:22},(_,i)=>circle(127+i*17,66+(i*23)%98,v===1?4:5+(i%4),v===1?'#285db5':['#c8f2e6','#e6ddff','#6746ce'][i%3])).join('')
   +text(320,213,v===1?'Sampling is spatially uneven':'Different responses need different maps',22)},
 readout(v){return ['Map where trawls were observed.','A validation diagnostic compares choices for the number of trees.','Relative influence and dependence describe the logistic fit.','Presence probability and catch size are different outputs.'][v-1]},
 note:'Illustrative workflow for Figures 10.18–10.21. These outlines and dots do not depict actual New Zealand locations or observations.'
},
{
 section:10,refs:[["10.22",400],["10.23",400],["10.24",401],["10.25",402]],h:227,label:'Multiclass diagnostic view',min:1,max:4,step:1,value:1,
 alt:'Distinguish classwise error, overall influence, classwise influence and dependence of predicted odds.',
 draw(v,g){const {text,rect,path,line}=g
  const names=['Error by occupation','Average influence','Influence for individual classes','Age dependence in class odds']
  let s=text(320,35,names[v-1],23)
  if(v===4)return s+line(94,61,94,181)+line(94,181,557,181)+path('M94 159Q265 84 557 109','#6746ce',4)+path('M94 109Q281 138 557 71','#00796e',4)+path('M94 149Q298 164 557 140','#285db5',3)
   +text(320,214,'The age effect differs by class',22)
  const vals=[[.35,.69,.45,.27,.54],[.84,.62,.5,.32,.22],[.41,.81,.24,.58,.27]][v-1]
  return s+vals.map((n,i)=>rect(127+i*87,175-n*115,64,n*115,v===3?['#6746ce','#285db5','#00796e'][i%3]:'#6746ce',5)).join('')+line(113,175,568,175)+text(320,215,'Different questions can change the ranking',22)},
 readout(v){return ['Accuracy is not uniform across occupations.','An overall importance averages information across outcomes.','Inspecting per-class influence can reveal effects averaged away globally.','Partial dependence relates age to model odds for specific occupations.'][v-1]},
 note:'Illustrative diagnostic shapes for Figures 10.22–10.25. No demographic values or identities are encoded.'
},
{
 section:11,refs:[["11.1",409],["11.2",412],["11.3",413]],h:239,label:'Projected input to the sigmoid (tenths)',min:-40,max:40,step:2,value:10,
 alt:'A dot moves along the sigmoid curve as the weighted input into a hidden unit changes.',
 draw(v,g){const {text,line,path,circle}=g,f=n=>1/(1+Math.exp(-n)),x=n=>320+55*n,y=n=>169-97*f(n),n=v/10
  return text(320,33,'A ridge function uses one weighted sum',23)+line(100,169,540,169)+line(320,69,320,171)
   +path(Array.from({length:61},(_,i)=>{const t=-4+8*i/60;return(i?'L':'M')+x(t)+' '+y(t)}).join(' '),'#6746ce',4)+circle(x(n),y(n),9,'#00796e','#fff',2)
   +text(320,217,'σ('+n.toFixed(1)+') = '+f(n).toFixed(2),24,'#00796e')},
 readout(v){return 'The weighted input '+(v/10).toFixed(1)+' gives hidden activation '+(1/(1+Math.exp(-v/10))).toFixed(2)+'. Constant activation follows equal weighted sums.'},
 note:'Teaching exercise for Figures 11.1–11.3. A plane of inputs maps to one weighted direction, and multiple units combine these responses.'},
{
 section:11,refs:[["11.4",418],["11.5",419],["11.6",421],["11.7",422],["11.8",422]],h:231,label:'Network fit to inspect',min:1,max:3,step:1,value:2,
 alt:'Compare schematic decisions and weight tiles for a flexible fit and two more constrained alternatives.',
 draw(v,g){const {text,path,rect,circle}=g
  return text(320,33,['Little weight decay','More weight decay','Smoother hidden response'][v-1],23)
   +rect(48,55,381,119,'#dceaff',5)
   +path(['M101 174Q53 119 152 101T213 61Q320 46 348 115L396 173','M127 172Q163 82 321 61','M152 174L341 57'][v-1],'#6746ce',4)
   +Array.from({length:18},(_,i)=>circle(70+i*18,70+(i*37)%91,6,i%2?'#b52e62':'#285db5')).join('')
   +Array.from({length:16},(_,i)=>rect(471+i%4*24,67+Math.floor(i/4)*24,21,21,v===1?(i%2?'#b52e62':'#6746ce'):(i%2?'#ffdeeb':'#e6ddff'),3)).join('')
   +text(320,214,'Compare boundary shape, weights and test errors',22)},
 readout(v){return ['With little regularization, a boundary can follow training idiosyncrasies.','Weight decay favors smaller weights and can smooth the induced boundary.','The simulations use repeated datasets to distinguish effects of regularization and the chosen activation.'][v-1]},
 note:'Teaching motifs for Figures 11.4–11.8. The labels do not imply that the invented boundary has the reported test error.'
},
{
 section:11,refs:[["11.9",423],["11.10",424],["11.11",425],["11.12",432]],h:225,label:'Digit-learning representation',min:1,max:3,step:1,value:1,
 alt:'Inspect local digit pixels, an architecture with shared filters and a test-performance comparison at different epochs.',
 draw(v,g){const {text,rect,path,line}=g
  let s=text(320,34,['ZIP input tiles','Shared local connections','Evaluate across epochs and tasks'][v-1],23)
  if(v===1)return s+Array.from({length:64},(_,i)=>{const x=i%8,y=Math.floor(i/8),draw=x<3&&y<5||y===4&&x<6||x===5;return rect(253+x*17,47+y*17,15,15,draw?'#285db5':'#e6ddff',2)}).join('')
  if(v===2)return s+[82,185,288,391].map((x,i)=>rect(x,73+i*12,109,83-i*9,i%2?'#e6ddff':'#dceaff',5,'#6746ce',2)).join('')+text(320,200,'Reuse filters across locations',22)
  return s+line(103,179,540,179)+line(103,58,103,179)+path('M103 158Q235 88 540 106','#6746ce',4)+path('M103 168Q305 133 540 83','#285db5',4)+text(320,216,'Read held-out performance, not just fit',22)},
 readout(v){return ['The digit inputs are sixteen-by-sixteen grayscale images. This tile is a small sketch.','The chapter compares fully connected and locally structured digit networks.','The original comparisons track performance with training and also compare learning methods under different feature screens.'][v-1]},
 note:'Schematic views of Figures 11.9–11.12. The digit tile and curves are invented, and the last figure compares multiple tasks, not just ZIP images.'
},
{
 section:12,refs:[["12.1",437],["12.2",441],["12.3",444]],h:234,label:'Decision boundary case',min:1,max:3,step:1,value:1,
 alt:'Compare a separating margin, overlap under a straight line and a curved kernel boundary.',
 draw(v,g){const {text,line,circle,path,rect}=g,y=n=>70+(n*29)%103
  let s=text(320,33,['Separable points','Overlapping classes','Curved kernel separator'][v-1],23)+rect(91,52,458,133,'#f4f2fa',6)
  s+=v===3?path('M318 52Q210 108 404 185','#6746ce',4):line(319,53,319,184,'#6746ce',4)+line(287,53,287,184,'#bcb0e5',2)+line(351,53,351,184,'#bcb0e5',2)
  s+=Array.from({length:16},(_,i)=>circle(i<8?140+i*22+(v>1&&i===7?37:0):369+(i-8)*19-(v>1&&i===8?59:0),y(i),8,i<8?'#285db5':'#b52e62')).join('')
  return s+text(320,221,['Closest points set the margin','Some training examples cross it','A kernel changes the boundary family'][v-1],22)},
 readout(v){return ['A hard margin separates all samples.','A soft margin charges for violations.','Polynomial and radial kernels can create nonlinear contours.'][v-1]},
 note:'Toy point layouts based on the geometry of Figures 12.1–12.3. They do not reproduce the chapter’s fitted boundaries.'
},
{
 section:12,refs:[["12.4",445],["12.5",449],["12.6",451],["12.7",452],["12.8",454]],h:240,label:'Prediction setting',min:1,max:4,step:1,value:1,
 alt:'Compare hinge and log loss, a kernel classifier, a cost path and epsilon-insensitive regression.',
 draw(v,g){const {text,line,path,rect}=g,names=['Hinge and logistic losses','Same feature space, different objective','Search along the cost path','Regression ignores the central tube']
  let s=text(320,34,names[v-1],23)+line(94,176,554,176)+line(94,56,94,176)
  if(v===1)return s+path('M94 59L381 176H554','#6746ce',4)+path('M94 58Q274 143 554 175','#00796e',4)+text(320,215,'An easy margin has zero hinge loss',22)
  if(v===2)return s+path('M111 168Q333 44 535 88','#285db5',4)+path('M111 157Q268 56 535 76','#6746ce',3)+text(320,215,'Same kernel, distinct boundaries',22)
  if(v===3)return s+path('M94 70Q227 92 302 150T554 115','#6746ce',4)+text(320,215,'Test error can favor a middle setting',22)
  return s+rect(95,96,458,45,'#c8f2e6',0)+line(98,118,549,118,'#00796e',3)+text(320,215,'Inside ε, the penalty is zero',22)},
 readout(v){return ['Hinge loss is exactly zero beyond a positive margin. Logistic loss decays smoothly.','Using the same kernel does not make the two loss objectives identical.','The support set changes along the regularization path. Validation helps choose a cost.','Support-vector regression uses a no-penalty band around the fitted values.'][v-1]},
 note:'Concept sketches of Figures 12.4–12.8, with no reported mixture-example errors.'
},
{
 section:12,refs:[["12.9",461],["12.10",462],["12.11",466],["12.12",467]],h:223,label:'Discriminant geometry',min:1,max:3,step:1,value:2,
 alt:'Show a covariance-based decision boundary, a projection to canonical coordinates, or smoothed digit coefficients.',
 draw(v,g){const {text,rect,path,line,circle}=g
  let s=text(320,35,['Unequal class covariance','Canonical coordinates','Penalized digit weights'][v-1],23)
  if(v===3)return s+Array.from({length:72},(_,i)=>rect(176+i%12*24,53+Math.floor(i/12)*18,21,15,['#dceaff','#e6ddff','#6746ce','#285db5'][Math.floor(i/7)%4],2)).join('')+text(320,206,'Smoothness changes the estimated directions',22)
  s+=line(98,171,554,171)+line(98,61,98,171)
  if(v===1)s+=path('M216 115Q208 65 320 67Q434 67 430 116Q433 169 320 163Q212 168 216 115Z','#6746ce',4)
  return s+Array.from({length:24},(_,i)=>circle(131+(i*99)%393,70+(i*23)%88,6,i%2?'#285db5':'#b52e62')).join('')
   +text(320,206,v===1?'A covariance difference can bend the boundary':'Project onto directions that separate classes',22)},
 readout(v){return ['The example uses Gaussian classes with different covariance, leading to curved separation.','Canonical variates show directions chosen for between-class separation.','Penalty choices alter digit coefficients and the distribution in test projections.'][v-1]},
 note:'Schematic of the roles of Figures 12.9–12.12. The points and coefficient tiles are invented.'
},
{
 section:12,refs:[["12.13",471],["12.14",472],["12.15",473]],h:227,label:'Flexible discrimination view',min:1,max:3,step:1,value:2,
 alt:'Compare a flexible boundary, a waveform mixture and a mixture component projection.',
 draw(v,g){const {text,line,path,circle}=g
  let s=text(320,35,['Flexible boundary shape','Waveforms as inputs','Mixture components'][v-1],23)+line(94,172,556,172)+line(94,58,94,172)
  if(v===2)return s+path('M94 156L208 74L329 154L436 116L556 166','#6746ce',4)+path('M94 168L201 139L328 91L438 144L556 171','#285db5',3)+text(320,214,'A class includes blends of base shapes',22)
  s+=Array.from({length:21},(_,i)=>circle(113+(79*i)%424,69+(i*31)%87,6,['#6746ce','#285db5','#b52e62'][i%3])).join('')
  return s+(v===1?path('M125 167Q314 93 493 64','#6746ce',3):path('M153 103Q176 58 236 91Q272 155 214 160Q159 161 153 103ZM331 112Q351 69 420 84Q469 127 410 159Q339 166 331 112Z','#00796e',3))
   +text(320,214,v===1?'A fitted transformation may bend the boundary':'One class can contain multiple components',22)},
 readout(v){return ['FDA changes the discriminant features while MDA represents classes as mixtures.','The waveform examples are noisy blends of triangular base functions; this sketch omits noise.','The mixture model can reveal different clusters within a labeled class.'][v-1]},
 note:'Invented layouts following the experiments in Figures 12.13–12.15.'
},
{
 section:13,refs:[["13.1",480],["13.2",483],["13.3",485],["13.4",486],["13.5",488]],h:235,label:'Neighbors to count',min:1,max:7,step:2,value:3,
 alt:'At one query, expanding the neighbor count includes additional red and blue training examples.',
 draw(v,g){const {text,circle}=g
  const points=[[327,112,1],[296,99,0],[349,109,1],[299,133,0],[358,80,0],[359,140,0],[266,106,0],[411,81,1],[208,140,0],[234,80,0],[441,135,1]],selection=points.slice(0,v)
  const r=Math.max(...selection.map(([x,y])=>Math.hypot(x-320,y-106)))+6
  return text(320,33,'One query · local vote',23)+circle(320,106,r,'#f2effb','#6746ce',2)+points.map(([x,y,b],i)=>circle(x,y,i<v?9:6,b?'#b52e62':'#285db5')).join('')
    +circle(320,106,6,'#202238','#fff',2)+text(320,208,'More neighbors can change the vote',22)},
 readout(v){const pos=[1,0,1,0,0,0,0].slice(0,v).reduce((a,b)=>a+b,0);return pos+' pink and '+(v-pos)+' blue votes. '+(pos>v/2?'Pink wins.':'Blue wins.')},
 note:'Toy neighborhood for Figures 13.1–13.5. The chapter also compares class prototypes and learning vector quantization; the drawing illustrates the local-vote alternative.'
},
{
 section:13,refs:[["13.6",489],["13.7",490],["13.8",491],["13.9",491],["13.10",492],["13.11",493]],h:226,label:'Image comparison operation',min:1,max:3,step:1,value:1,
 alt:'Switch from a local spectral pixel patch to a transformed digit and a distance measured along tangent directions.',
 draw(v,g){const {text,rect,path,line,circle}=g
  let s=text(320,33,['A multispectral neighborhood','Small digit transforms','Distance between tangent directions'][v-1],23)
  if(v===1)return s+[0,1,2,3].map(i=>Array.from({length:9},(_,j)=>rect(64+i*134+j%3*31,64+Math.floor(j/3)*31,28,27,['#dceaff','#c8f2e6','#6746ce'][(i+j*2)%3],3)).join('')).join('')+text(320,202,'3 × 3 values in each of four bands',22)
  if(v===2)return s+[110,265,420].map((x,i)=>rect(x,55,109,111,'#dceaff',5)+'<g transform="rotate('+((i-1)*12)+' '+(x+55)+' 110)">'+path('M'+(x+30)+' 80Q'+(x+88)+' 65 '+(x+55)+' 107Q'+(x+89)+' 130 '+(x+33)+' 140','#285db5',7)+'</g>').join('')+text(320,207,'The digit remains a three',22)
  return s+line(136,135,348,62,'#285db5',4)+line(278,157,524,121,'#00796e',4)+line(338,65,354,145,'#b52e62',3)+circle(191,115,10,'#285db5')+circle(444,133,10,'#00796e')+text(320,207,'Compare nearby transformed representations',22)},
 readout(v){return ['A pixel and eight neighbors supply nine spatial readings in each band.','Rotating a digit slightly does not necessarily change its label.','Tangent distance compares locations available under small transformations rather than just the two original pixel arrays.'][v-1]},
 note:'Schematic of satellite feature construction and digit invariance in Figures 13.6–13.11. Figure 13.8 is the separate measured classifier comparison.'
},
{
 section:13,refs:[["13.12",495],["13.13",495],["13.14",497],["13.15",498]],h:217,label:'Neighborhood rule',min:1,max:3,step:1,value:2,
 alt:'Inspect a sparse high-dimensional neighborhood, a fixed metric, or a discriminant-adaptive neighborhood.',
 draw(v,g){const {text,circle,line,path,rect}=g
  let s=text(320,34,['Sparse observations','Fixed distance','Discriminant-adaptive distance'][v-1],23)+rect(88,56,466,111,'#f2effb',6)+line(321,55,321,167,'#9a91ac',2)
  if(v===1)s+=circle(311,109,48,'#e6ddff','#6746ce',3)
  if(v===2)s+=circle(311,109,54,'#e6ddff','#6746ce',3)
  if(v===3)s+=path('M274 73Q313 49 349 82L346 140Q316 175 276 143Z','#6746ce',3,'#e6ddff')
  return s+Array.from({length:v===1?9:24},(_,i)=>{const x=112+(i*71)%420;return circle(x,68+(i*27)%90,5,x<321?'#285db5':'#b52e62')}).join('')
   +circle(311,109,6,'#202238','#fff',2)+text(320,202,'Distance choices change which cases are local',22)},
 readout(v){return ['In higher dimensions, a neighborhood can have to reach far to include even one observation.','A fixed distance ball may unnecessarily cross a class boundary.','An adaptive metric stretches along directions of similar class probability and contracts across a boundary.'][v-1]},
 note:'Teaching geometry for Figures 13.12–13.15. It illustrates neighborhood shapes and sparsity rather than reproducing the simulation’s error boxplots.'
}
]

const part14 = [
{
  label: "Baskets containing both items",
  min: 0,
  max: 4,
  step: 1,
  value: 2,
  h: 232,
  alt: "Ten market baskets have fixed marginal frequencies and a variable number containing both items.",
  note: "Teaching reconstruction of the association-rule material in Figures 14.1–14.2. Ten baskets, five with A and four with B. Counts are fictional.",
  draw: (v,g)=>{
 const {text,rect,circle}=g;
 const labels=['A only','A + B','B only','Neither'], counts=[5-v,v,4-v,1+v], hues=['#235cb4','#6141c8','#00796e','#61667a'];
 let art=text(320,29,'Support '+(10*v)+'% · confidence '+(20*v)+'%',25,'#202238',700);
 for(const [i,n] of counts.entries()){
   const y=50+i*43;
   art+=text(161,y+24,labels[i],22,'#202238',650,'end');
   for(let j=0;j<n;j++)art+=rect(185+43*j,y,34,31,hues[i],4);
   art+=text(545,y+24,n,22,hues[i],700);
 }
 return art;

},
  readout: v=>"Support = "+v+"/10, confidence for A → B = "+v+"/5, and lift = "+(v/2).toFixed(2)+".",
  section: 14,
  refs: [
[
"14.1",
508
],
[
"14.2",
512
]
]
},
{
  label: "Synthetic reference sample size",
  min: 1,
  max: 4,
  step: 1,
  value: 3,
  h: 232,
  alt: "Competitive classification against a uniform reference reveals where observed points concentrate.",
  note: "Schematic of Figure 14.3. Points and density estimates are illustrative. Class probabilities can be adjusted for reference density and sampling prior.",
  draw: (v,g)=>{
 const {text,rect,circle}=g;
 let art=rect(23,48,349,152,'#dceaff',7)+text(195,29,'Observed and reference points',22,'#202238',700);
 for(let i=0;i<v*8;i++)art+=circle(36+(i*103)%317,61+(i*49)%130,4,'#235cb4');
 for(let i=0;i<19;i++)art+=circle(227+37*Math.sin(i*2.4)*(i+1)/19,117+32*Math.cos(i*2.4)*(i+1)/19,4,'#6141c8');
 art+=text(496,75,'Observed',21,'#6141c8',700)+text(496,120,'Reference',21,'#235cb4',700)+text(496,162,8*v+' draws',22,'#202238',700);
 return art;

},
  readout: v=>8*v+" uniform reference points surround the fixed observed cluster. Where the two classes separate tells us about the density ratio.",
  section: 14,
  refs: [
[
"14.3",
515
]
]
},
{
  label: "K-means assignment and update",
  min: 1,
  max: 3,
  step: 1,
  value: 2,
  h: 232,
  alt: "Fixed data points move between clusters as two centroids are reassigned and updated.",
  note: "Schematic K-means and scaling comparison after Figures 14.4–14.6. The book includes three-cluster iterations and a separate example where scaling changes the partition.",
  draw: (v,g)=>{
 const {text,rect,circle,line}=g;
 const dots=[[107,141],[141,126],[174,150],[192,111],[220,133],[403,111],[430,146],[468,112],[510,138],[547,118]];
 const centers=[[302,134],[521,110]], history=[];
 for(let k=0;k<v;k++){
  const sums=[[0,0,0],[0,0,0]];
  for(const [x,y] of dots){
   const dist=centers.map(([a,b])=>(x-a)**2+(y-b)**2),j=dist[0]<dist[1]?0:1;
   sums[j][0]+=x;sums[j][1]+=y;sums[j][2]++;
  }
  if(k+1<v)for(let j=0;j<2;j++)if(sums[j][2])centers[j]=[sums[j][0]/sums[j][2],sums[j][1]/sums[j][2]];
 }
 let art=text(320,28,v===1?'Initial assignment':v===2?'After one mean update':'After two mean updates',24,'#202238',700);
 for(const [x,y] of dots){
  const dist=centers.map(([a,b])=>(x-a)**2+(y-b)**2),j=dist[0]<dist[1]?0:1;
  art+=line(x,y,...centers[j],j?'#a9d6d1':'#c2b0e9',2)+circle(x,y,7,j?'#00796e':'#6141c8');
 }
 for(const [i,[x,y]] of centers.entries())art+=circle(x,y,13,'#fff',i?'#00796e':'#6141c8',3);
 return art+text(320,207,'Assign to the near center, then recalculate centers',21,'#202238',700);

},
  readout: v=>["Compare distances to the two starting centers.","Move each center to its assigned mean.","Recalculate until assignments stabilize. Rescaling coordinates can change them."][v-1],
  section: 14,
  refs: [
[
"14.4",
521
],
[
"14.5",
525
],
[
"14.6",
530
]
]
},
{
  label: "Clustering objective or diagnostic",
  min: 1,
  max: 4,
  step: 1,
  value: 4,
  h: 232,
  alt: "Switch among schematic Gaussian assignment, elbow diagnostics, medoids, and the gap statistic.",
  note: "Figures 14.7–14.11 include Gaussian assignment, within-cluster variation, a Fisher portrait as historical context, dissimilarity blocks, and the gap statistic. The portrait and dataset values are not reproduced.",
  draw: (v,g)=>{
 const {text,rect,circle,line,path}=g;
 let art='';
 if(v===1){
  for(const [i,c] of [228,420].entries())art+=path(Array.from({length:41},(_,j)=>{
   const x=39+j*14,y=177-103*Math.exp(-(((x-c)/78)**2));
   return (j?'L':'M')+x+' '+y;
  }).join(' '),i?'#00796e':'#6141c8',3);
  return art+circle(302,170,8,'#ba3863')+text(320,30,'Compare component likelihoods',24,'#202238',700)+text(320,207,'Mixture assignment can be uncertain',22,'#202238',650);
 }
 if(v===3){
  for(let i=0;i<9;i++)for(let j=0;j<9;j++)art+=rect(191+j*25,39+i*17,22,14,Math.floor(i/3)===Math.floor(j/3)?'#6141c8':'#e6ddff',2);
  return art+text(320,28,'Reorder around medoids',24,'#202238',700)+text(320,213,'Dark blocks mark nearby observations',22,'#202238',650);
 }
 art+=text(320,30,v===2?'Fitting more clusters':'Observed versus reference gap',24,'#202238',700)+line(136,176,550,176,'#61667a',2);
 const obs=[[138,61],[226,109],[314,141],[402,153],[490,160],[549,166]];
 art+=path(obs.map(([x,y],i)=>(i?'L':'M')+x+' '+y).join(' '),'#6141c8',4);
 if(v===4){
  for(const [i,[x,y]] of obs.entries())art+=line(x,y-10-i*3,x,y,'#00796e',2.5)+circle(x,y-10-i*3,5,'#00796e');
 }
 return art+text(320,214,v===2?'Within-cluster loss falls as K increases':'Compare against a no-structure reference',22,'#202238',650);

},
  readout: v=>["Consider both Gaussian densities at the observed point.","The objective improves with K even when added structure is unhelpful.","Medoids are observed representatives and can use pairwise dissimilarities.","The gap compares observed dispersion with dispersion under a reference distribution."][v-1],
  section: 14,
  refs: [
[
"14.7",
531
],
[
"14.8",
532
],
[
"14.9",
533
],
[
"14.10",
537
],
[
"14.11",
539
]
]
},
{
  label: "Cut height in a cluster tree",
  min: 1,
  max: 3,
  step: 1,
  value: 2,
  h: 232,
  alt: "Move a horizontal cut through a schematic dendrogram with a reordered heatmap.",
  note: "Figures 14.12–14.14 show alternative cluster trees and independent clustering of microarray rows and columns. This is an invented small dendrogram and heatmap.",
  draw: (v,g)=>{
 const {text,rect,line,path}=g;
 const xx=[116,198,279,361,443,525],y=58+v*21;
 let art=text(320,26,'Cut the branches',24,'#202238',700);
 for(let i=0;i<6;i+=2){
  const a=xx[i],b=xx[i+1],t=[111,122,100][i/2];
  art+=path('M'+a+' 149 V'+t+' H'+b+' V149','#6141c8',3)+line((a+b)/2,t,(a+b)/2,i===4?65:85,'#6141c8',3);
 }
 art+=path('M157 85 H320 M238 85 V65 H484','#6141c8',3)+line(85,y,560,y,'#ba3863',2.5);
 for(let i=0;i<5;i++)for(let j=0;j<6;j++){
   const n=[1,2,3,1,3,2,0][(i*2+j)%7],colors=['#dceaff','#c8f2e6','#e6ddff','#6141c8'];
   art+=rect(xx[j]-35,160+i*11,70,9,colors[n],2);
 }
 return art;

},
  readout: v=>["A higher cut retains fewer, larger groups.","At this height the three pairwise branches are separate clusters.","A lower cut isolates some leaves before their pair has merged."][v-1],
  section: 14,
  refs: [
[
"14.12",
541
],
[
"14.13",
543
],
[
"14.14",
546
]
]
},
{
  label: "Map fitting progress",
  min: 0,
  max: 5,
  step: 1,
  value: 2,
  h: 232,
  alt: "A toy self-organizing map’s labeled grid moves toward a curved point cloud.",
  note: "Figures 14.15–14.19 range from initialization and fitted wiremesh to reconstruction error and a document map. The grid and points here are schematic, not measured.",
  draw: (v,g)=>{
 const {text,circle,line,rect}=g;
 let art=text(320,28,v===0?'Initial map grid':'Neighborhoods bend toward the data',24,'#202238',700);
 const amt=v/5, grid=[];
 for(let j=0;j<4;j++)for(let i=0;i<6;i++){
  const x=86+i*88,y=66+j*37,bend=31*Math.sin(i*.64)-.065*(x-311)*(j-1.5);
  grid.push([x+amt*14*Math.sin(j*.8+i),y+amt*bend]);
 }
 for(let i=0;i<grid.length;i++){
  if(i%6!==5)art+=line(...grid[i],...grid[i+1],'#6141c8',2.5);
  if(i+6<grid.length)art+=line(...grid[i],...grid[i+6],'#6141c8',2.5);
  art+=circle(...grid[i],5,'#6141c8');
 }
 for(let i=0;i<23;i++)art+=circle(66+i*22,110+40*Math.sin(i*.29)+(i%3-1)*28,3,'#00796e');
 return art+text(320,215,'Nearby grid nodes are updated together',22,'#202238',700);

},
  readout: v=>v===0?"The grid starts regular.":"Fitting moves representative points while retaining the grid’s neighborhood connections.",
  section: 14,
  refs: [
[
"14.15",
549
],
[
"14.16",
549
],
[
"14.17",
550
],
[
"14.18",
551
],
[
"14.19",
552
]
]
},
{
  label: "Principal projection direction",
  min: 0,
  max: 6,
  step: 1,
  value: 3,
  h: 232,
  alt: "A candidate principal axis rotates through a slanted point cloud and projected residuals change.",
  note: "Figures 14.20–14.24 develop PCA from perpendicular error to rank-two projections, handwritten three examples and singular values. Toy point cloud and directions.",
  draw: (v,g)=>{
 const {text,line,circle}=g;
 const a=(v-3)*.18-.47,u=Math.cos(a),w=Math.sin(a),cx=323,cy=119.111;
 let art=text(320,28,'Project onto a line through the mean',23,'#202238',700)+line(cx-222*u,cy-222*w,cx+222*u,cy+222*w,'#6141c8',4);
 const pts=[[143,186],[185,150],[240,158],[281,105],[320,145],[364,87],[410,104],[460,65],[504,72]];
 for(const [x,y] of pts){
  const d=(x-cx)*u+(y-cy)*w,px=cx+d*u,py=cy+d*w;
  art+=line(x,y,px,py,'#ba3863',2)+circle(x,y,5,'#235cb4')+circle(px,py,4,'#6141c8');
 }
 return art;

},
  readout: v=>v===3?"A line close to the dominant direction tends to shorten perpendicular residuals.":"Rotating away from the dominant direction leaves more residual structure.",
  section: 14,
  refs: [
[
"14.20",
553
],
[
"14.21",
555
],
[
"14.22",
556
],
[
"14.23",
557
],
[
"14.24",
557
]
]
},
{
  label: "Align shapes or relax the line",
  min: 1,
  max: 3,
  step: 1,
  value: 2,
  h: 232,
  alt: "Move from misaligned shapes to aligned shapes and to projection onto a curved fit.",
  note: "Figures 14.25–14.28 use Procrustes alignment and principal curves or surfaces. Drawings here are geometric demonstrations, not source handwriting, signatures, or half-sphere coordinates.",
  draw: (v,g)=>{
 const {text,line,path,circle}=g;
 if(v<3){
  const s='M0 0 C38 -31 67 -10 65 13 C60 33 -3 28 -8 50 C-16 74 33 84 66 61';
  return text(320,29,v===1?'Before shape registration':'After shape registration',24,'#202238',700)
   +'<g transform="translate(278 77)">'+path(s,'#235cb4',4)+'</g>'
   +'<g transform="translate('+(v===1?423:292)+' '+(v===1?99:81)+') rotate('+(v===1?34:0)+')">'+path(s,'#ba3863',4)+'</g>'
   +text(320,212,'Compare corresponding landmarks',22,'#202238',700);
 }
 let art=text(320,29,'Principal curve',24,'#202238',700)+path('M80 142 Q222 39 400 100 Q483 125 560 177','#6141c8',4);
 for(let i=0;i<11;i++){const x=100+43*i,y=113-.14*(x-110)+.001*(x-238)**2; art+=circle(x,y+(i%3-1)*25,5,'#235cb4');}
 return art+text(320,220,'A curved fit can follow nonlinear structure',22,'#202238',700);

},
  readout: v=>["Translation and rotation hide common shape.","Procrustes alignment compares the shapes in a common frame.","A principal curve generalizes a linear fit along a nonlinear path."][v-1],
  section: 14,
  refs: [
[
"14.25",
558
],
[
"14.26",
560
],
[
"14.27",
561
],
[
"14.28",
562
]
]
},
{
  label: "Nonlinear groups and sparse loadings",
  min: 1,
  max: 3,
  step: 1,
  value: 1,
  h: 232,
  alt: "Compare rings, neighborhood links and a few selected loadings in two distinct demonstrations.",
  note: "Figures 14.29–14.30 compare spectral clustering and kernel PCA on rings. Figures 14.31–14.32 show standard and sparse shape components and landmark context. This schematic contains no medical image.",
  draw: (v,g)=>{
 const {text,line,circle,rect}=g;
 if(v===3){
  let art=text(320,30,'Sparse shape loadings',24,'#202238',700);
  for(let i=0;i<10;i++) {
   const x=57+i*57,a=[0,0,.7,0,0,.45,0,0,.6,0][i];
   art+=rect(x,134-a*100,34,Math.max(a*100,3),a?'#6141c8':'#e6ddff',3)+text(x+17,163,i+1,18,'#61667a');
  }
  return art+text(320,211,'Only selected coordinates remain active',22,'#202238',700);
 }
 const hues=['#235cb4','#00796e','#6141c8'];
 let art=text(320,30,v===1?'Concentric groups':'Local links follow each group',24,'#202238',700);
 for(let k=0;k<3;k++)for(let i=0;i<20;i++){
  const at=(a)=>[320+(42+k*53)*Math.cos(a),127+(24+k*17)*Math.sin(a)];
  const a=i*Math.PI/10, [x,y]=at(a);
  if(v===2)art+=line(x,y,...at(a+Math.PI/10),hues[k],2);
  art+=circle(x,y,4,hues[k]);
 }
 return art;

},
  readout: v=>["Euclidean centroids can split a ring instead of recovering concentric groups.","Spectral methods use a similarity or neighborhood graph before clustering.","Sparse PCA trades some reconstruction flexibility for fewer active coordinates."][v-1],
  section: 14,
  refs: [
[
"14.29",
565
],
[
"14.30",
568
],
[
"14.31",
570
],
[
"14.32",
571
]
]
},
{
  label: "Mix the two archetypes",
  min: 0,
  max: 5,
  step: 1,
  value: 2,
  h: 232,
  alt: "A convex combination moves between extreme prototypes while its nonnegative weights change.",
  note: "Figures 14.33–14.36 compare NMF, PCA, vector quantization and archetypes, including NMF nonuniqueness and digit examples. This is a two-archetype teaching example.",
  draw: (v,g)=>{
 const {text,circle,path,line,rect}=g;
 const w=v/5,x=124+383*w,y=153-64*w;
 let art=text(320,28,'Combination of two extremes',24,'#202238',700)+line(124,153,507,89,'#6141c8',4)+circle(124,153,10,'#235cb4')+circle(507,89,10,'#00796e')+circle(x,y,13,'#ba3863','#fff',2);
 return art+text(111,186,'Archetype A',21,'#235cb4',700)+text(516,65,'Archetype B',21,'#00796e',700)+text(320,219,(100-20*v)+'% A + '+20*v+'% B',23,'#202238',700);

},
  readout: v=>Math.round(100-20*v)+"% A and "+20*v+"% B. Archetypal coordinates are nonnegative and sum to one. General NMF does not require this sum.",
  section: 14,
  refs: [
[
"14.33",
574
],
[
"14.34",
575
],
[
"14.35",
576
],
[
"14.36",
577
]
]
},
{
  label: "Source or recording view",
  min: 1,
  max: 3,
  step: 1,
  value: 2,
  h: 240,
  alt: "Compare two toy source signals, their linear mixtures and a fixed recovered independent basis.",
  note: "Figures 14.37–14.42 compare latent sources, uniform mixtures, handwriting and EEG components, and several density shapes. The signals here are invented and are not EEG or digit measurements.",
  draw: (v,g)=>{
 const {text,path,line}=g;
 const fn=[x=>Math.sin(x*.047),x=>Math.sign(Math.sin(x*.087))*.58];
 let art=text(320,28,['Independent source example','Linear mixtures','Source-like recovered view'][v-1],24,'#202238',700);
 for(let j=0;j<2;j++){
  const y0=82+j*75;
  let d='';
  for(let k=0;k<=96;k++){
    const x=34+6*k,a=fn[0](x),b=fn[1](x);
    const y=y0+24*(v===2?(j===0?.75*a+.5*b:.45*a-.7*b):v===3?(j?-.9*a:.85*b):j?b:a);
    d+=(k?'L':'M')+x+' '+y;
  }
  art+=line(34,y0,611,y0,'#e6ddff',2)+path(d,j?'#00796e':'#6141c8',3);
 }
 return art+text(320,221,'Ordering, signs and scales may differ',22,'#202238',700);

},
  readout: v=>["Start from two contrasting sources.","Each recording contains pieces of both sources.","An ICA model chooses a basis using independence, up to unavoidable ambiguities."][v-1],
  section: 14,
  refs: [
[
"14.37",
580
],
[
"14.38",
581
],
[
"14.39",
582
],
[
"14.40",
583
],
[
"14.41",
585
],
[
"14.42",
588
]
]
},
{
  label: "Unfold the curve",
  min: 0,
  max: 5,
  step: 1,
  value: 2,
  h: 232,
  alt: "Points from a curved neighborhood structure rearrange to a line while preserving local sequence.",
  note: "Figures 14.43–14.45 compare classical MDS, a curved example and a face-image LLE embedding. This geometry is schematic and displays no original images.",
  draw: (v,g)=>{
 const {text,line,circle}=g;
 let art=text(320,30,'From curved data to a local ordering',24,'#202238',700);
 const p=[];
 for(let i=0;i<17;i++){
   const a=(i-8)/8,x=320+(193+46*v/5)*a,y=175-(96-18*v)*a*a;
   p.push([x,y]);
 }
 for(let i=1;i<p.length;i++)art+=line(...p[i-1],...p[i],'#6141c8',3);
 for(const [i,[x,y]] of p.entries())art+=circle(x,y,6,i%4===0?'#00796e':'#235cb4');
 return art+text(320,216,'Neighbor order stays visible',22,'#202238',700);

},
  readout: v=>v<3?"Nearby points on the curve may be far from points on a different bend.":"The line makes local order easy to see. It does not preserve every original distance.",
  section: 14,
  refs: [
[
"14.43",
591
],
[
"14.44",
592
],
[
"14.45",
594
]
]
},
{
  label: "Network and power-iteration stage",
  min: 1,
  max: 6,
  step: 1,
  value: 2,
  h: 253,
  alt: "Step through PageRank on the four-page network and then the six-page exercise network.",
  note: "Directed links redrawn from Figures 14.46 and 14.47. Bars show the book’s mean-one ranking convention, computed with damping 0.85; the last stage uses 100 iterations.",
  draw: (v,g)=>{
 const {text,rect,circle,arrow,path}=g;
 const first=v<=3, nodes=first?4:6, iter=[0,1,100][(v-1)%3];
 const edges=first?[[1,2],[1,3],[2,3],[3,1],[4,3]]:[[1,2],[1,3],[2,3],[3,1],[4,1],[4,3],[5,3],[6,2],[6,5]];
 let weights=Array(nodes).fill(1);
 const degree=weights.map((_,i)=>edges.filter(([a])=>a===i+1).length);
 for(let t=0;t<iter;t++){
  const next=Array(nodes).fill(.15);
  for(const [a,b] of edges)next[b-1]+=.85*weights[a-1]/degree[a-1];
  weights=next;
 }
 let art=text(320,27,(first?'Illustration':'Exercise')+' · '+(iter===100?'near steady state':iter+' iteration'+(iter===1?'':'s')),24,'#202238',700);
 const points=Array.from({length:nodes},(_,i)=>[160+92*Math.cos(i*2*Math.PI/nodes),130+68*Math.sin(i*2*Math.PI/nodes)]);
 for(const [a,b] of edges){
  const [x,y]=points[a-1],[p,q]=points[b-1],dx=p-x,dy=q-y,L=Math.hypot(dx,dy);
  const x1=x+16*dx/L,y1=y+16*dy/L,x2=p-17*dx/L,y2=q-17*dy/L;
  if(b<a&&edges.some(([u,w])=>u===b&&w===a)){
    art+=path('M'+x1+' '+y1+' Q'+((x+p)/2-22*dy/L)+' '+((y+q)/2+22*dx/L)+' '+x2+' '+y2,'#6141c8',2.5);
    art+=arrow(x2-(16*dx+12*dy)/L,y2-(16*dy-12*dx)/L,x2,y2,'#6141c8',2);
  }else art+=arrow(x1,y1,x2,y2,'#6141c8',2);
 }
 for(const [i,[x,y]] of points.entries())art+=circle(x,y,15,'#dceaff','#235cb4',2)+text(x,y+6,i+1,19,'#235cb4',700);
 for(const [i,n] of weights.entries()){
  const y=47+i*29;
  art+=text(330,y+18,'P'+(i+1),19,'#202238',700)+rect(364,y,194,21,'#e6ddff',4)+rect(364,y,194*n/3,21,'#6141c8',4)+text(622,y+18,n.toFixed(2),20,'#6141c8',700,'end');
 }
 return art+text(470,235,'Score, mean = 1',21,'#202238',700);

},
  readout: v=>v===3?"The four-page scores are approximately 1.49, 0.78, 1.58 and 0.15, as reported.":v===6?"The exercise graph reaches a different stationary ranking.":"A page splits its score evenly among outgoing links, with damping and a uniform teleport contribution.",
  section: 14,
  refs: [
[
"14.46",
597
],
[
"14.47",
603
]
]
}
];

const part15 = [
  {
    section:15,refs:[['15.1',608],['15.2',609],['15.3',610],['15.7',616]],label:'Forest comparison',min:1,max:4,step:1,value:1,h:259,
    alt:'Choose the spam comparison, additive spheres, California housing, or the effect of extra noise variables on split candidates.',
    note:'Spam errors are reported in the surrounding text. The sphere and housing panels summarize the setups, and the probability panel uses the rounded values printed in Figure 15.7.',
    readout:v=>['Spam · bagging 5.4%, random forest 4.88%, boosting 4.5%','Nested spheres · the ideal boundary is additive in squared coordinates','California housing · deeper boosted models show lower test MAE than the tested forests','Noise experiment · relevant-variable coverage falls from about 52% to 15%'][v-1],
    draw:(v,g)=>{
      const {text,line,circle,path,rect}=g;
      if(v===1){let svg=text(320,30,'Spam test misclassification',26);for(const [i,[a,n,ink]] of [['Bagging',5.4,'#235cb4'],['Random forest',4.88,'#6141c8'],['Boosting',4.5,'#00796e']].entries()){const y=56+54*i;svg+=text(22,y+21,a,23,ink,650,'start')+rect(204,y,334,26,'#f0edf7',7)+rect(204,y,334*n/6,26,ink,7)+text(590,y+22,`${n}%`,23,ink);}return svg;}
      if(v===2)return text(320,31,'Spherical boundary from additive terms',25)+circle(195,133,86,'#dceaff','#235cb4',3)+circle(195,133,51,'#c8f2e6','#00796e',3)+text(196,140,'inside',23,'#00796e')+text(468,108,'x₁² + x₂² + …',27,'#6141c8')+text(468,158,'Compare to radius²',23,'#61667a')+text(320,248,'Two-dimensional sketch of the additive boundary',22,'#61667a');
      if(v===3)return text(320,31,'California housing · test MAE',25)+line(81,181,570,181)+line(81,181,81,54)+path('M82 65 Q129 109 229 121 T560 132','#6141c8',4)+path('M82 46 Q143 120 278 147 T560 159','#00796e',4)+text(509,118,'Forest',22,'#6141c8')+text(504,196,'Boosting',22,'#00796e')+text(320,241,'More trees →  ·  schematic trends',22,'#61667a');
      const ns=[52,34,25,19,15],x=i=>108+100*i,y=n=>181-1.86*n;let svg=text(320,31,'Chance of a useful split candidate',24)+line(78,181,568,181)+line(78,181,78,54)+path(ns.map((n,i)=>`${i?'L':'M'}${x(i)} ${y(n)}`).join(' '),'#6141c8',4);
      for(const [i,n] of ns.entries()) svg+=circle(x(i),y(n),7,'#fff','#6141c8',3)+text(x(i),y(n)-14,`${n}%`,21,'#6141c8')+text(x(i),211,[5,25,50,100,150][i],21);
      return svg+text(320,248,'Number of irrelevant variables',22,'#61667a');
    }
  },
  {
    section:15,refs:[['15.4',611],['15.5',613],['15.6',614]],label:'Forest diagnostic',min:1,max:3,step:1,value:1,h:244,
    alt:'Three distinct forest diagnostics show excluded observations, permutation importance and proximity among training cases.',
    note:'Toy observations illustrate the diagnostics. Figure 15.4 compares OOB and test error. Figure 15.5 compares Gini and permutation importance, and Figure 15.6 maps cases by shared terminal leaves.',
    readout:v=>['OOB · predict a row using trees that omitted it','Importance · measure error change when a feature is shuffled','Proximity · count how often two observations share a leaf'][v-1],
    draw:(v,g)=>{
      const {text,tag,flow,circle,line,rect}=g;
      if(v===1){let svg=text(320,31,'Which trees can test this row?',25)+tag(320,74,'Training row 7','#e6ddff','#6141c8',229,42,23);for(const [i,active] of [true,false,true].entries()){const x=111+i*210;svg+=tag(x,151,`Tree ${i+1}`,active?'#c8f2e6':'#ffdeeb',active?'#00796e':'#ba3863',156,44,24)+text(x,210,active?'Omitted row':'Trained on row',22);if(active)svg+=flow(320,100,x,125,'#00796e');}return svg;}
      if(v===2){let svg=text(320,31,'Break one feature’s information',25);for(const [i,[name,n,ink]] of [['Original OOB error',5,'#235cb4'],['After shuffling',9,'#ba3863']].entries()){const y=66+69*i;svg+=text(23,y+22,name,22,ink,650,'start')+rect(259,y,280,26,'#f0edf7',7)+rect(259,y,28*n,26,ink,7)+text(590,y+22,`${n}%`,23,ink);}return svg+text(320,231,'Toy importance = +4 error points',22);}
      let svg=text(320,31,'Same leaf in three of four trees',25);for(let i=0;i<4;i++){const x=57+143*i;svg+=rect(x,65,127,108,i<3?'#c8f2e6':'#f0edf7',8);if(i===3)svg+=line(x+65,74,x+65,164,'#61667a',2);svg+=circle(x+41,115,10,'#6141c8')+circle(x+86,126,10,'#235cb4');}return svg+text(320,227,'Toy proximity = 3 / 4',24,'#00796e');
    }
  },
  {
    section:15,refs:[['15.8',617],['15.9',618],['15.10',619]],label:'Pairwise tree correlation (%)',min:0,max:90,step:10,value:20,h:218,
    alt:'As tree correlation rises, ensemble variance approaches the variance of an individual tree.',
    note:'Toy calculation with 100 trees and single-tree variance 2. The book studies correlation as split candidates change and shows separately how node size can change bias.',
    readout:v=>`Finite-forest variance ${(2*(v/100+(1-v/100)/100)).toFixed(2)} · single-tree variance 2.00`,
    draw:(v,g)=>{
      const {text,rect}=g;const s=2*(v/100+(1-v/100)/100);let svg=text(320,31,'Averaging helps most when trees differ',25);
      for(const [i,[label,n,ink]] of [['One tree',2,'#235cb4'],['100-tree average',s,'#6141c8']].entries()){const y=58+i*62;svg+=text(23,y+22,label,22,ink,650,'start')+rect(227,y,312,26,'#f0edf7',6)+rect(227,y,n*156,26,ink,6)+text(591,y+22,n.toFixed(2),23,ink);}
      return svg+text(320,203,'This exercise holds single-tree variance fixed',22,'#61667a');
    }
  },
  {
    section:15,refs:[['15.11',621]],label:'Boundary model',min:1,max:2,step:1,value:1,h:237,
    alt:'Switch a toy classifier boundary between axis-aligned forest steps and an irregular nearest-neighbor border.',
    note:'Original schematic of Figure 15.11’s geometric comparison. Boundaries share the same toy observations.',
    readout:v=>v===1?'Forest · individual splits are parallel to the axes':'3-NN · the shape follows distances to nearby points',
    draw:(v,g)=>{
      const {text,path,circle,rect}=g;
      let svg=rect(94,49,454,141,'#dceaff',7)+path(v===1?'M94 156 H192 V113 H331 V88 H449 V70 H548 V190 H94 Z':'M94 154 L204 115 L272 139 L342 91 L396 99 L472 65 L548 86 V190 H94 Z','none',0,'#c8f2e6');
      svg+=path(v===1?'M94 156 H192 V113 H331 V88 H449 V70 H548':'M94 154 L204 115 L272 139 L342 91 L396 99 L472 65 L548 86','#6141c8',3.2);
      for(const [x,y,blue] of [[154,104,true],[212,85,true],[278,79,true],[360,62,true],[191,164,false],[268,171,false],[377,129,false],[468,131,false]])svg+=circle(x,y,7,blue?'#235cb4':'#00796e');
      return svg+text(320,31,v===1?'Random forest boundary':'3-nearest-neighbor boundary',25)+text(320,218,'Same toy feature plane and cases',22,'#61667a');
    }
  },
  {
    section:16,refs:[['16.1',628],['16.2',631],['16.3',633],['16.4',634]],label:'Coefficient path view',min:1,max:4,step:1,value:1,h:243,
    alt:'Switch between sparse paths, dense shrinkage, smoother stagewise paths and their test error comparison.',
    note:'Schematic counterparts to the path, sparse/dense and error comparisons in Figures 16.1–4. Path values are invented; the observed late-tail overfitting pattern is from Figure 16.4.',
    readout:v=>['Lasso · some coefficients stay exactly zero','Ridge · many weak coefficients are shrunk rather than removed','Forward stagewise · builds paths through incremental updates','Similar prediction error over the important part of the path'][v-1],
    draw:(v,g)=>{
      const {text,line,path}=g;let svg=text(320,30,['Lasso path','Ridge path','Forward-stagewise path','Prediction error'][v-1],25)+line(79,180,568,180)+line(79,180,79,51);
      const curves=[['M80 137 H156 L254 84 L445 57 L562 63','M80 137 H279 L432 111 L562 100'],['M80 139 Q214 105 561 64','M80 139 Q243 147 561 156'],['M80 137 H158 V127 H227 V107 H297 V92 H371 V78 H561','M80 137 H262 V126 H341 V119 H560'],['M80 67 Q195 164 321 152 T566 99','M80 78 Q201 155 330 151 T566 136']][v-1];
      svg+=path(curves[0],'#6141c8',4)+path(curves[1],'#00796e',4)+text(320,213,'Model path / decreasing shrinkage →',22,'#61667a');
      return svg;
    }
  },
  {
    section:16,refs:[['16.5',635],['16.6',637],['16.7',639],['16.8',640]],label:'Ensemble experiment',min:1,max:3,step:1,value:2,h:238,
    alt:'Compare separating margins with test error, or show how lasso post-processing retains a smaller set of tree terms.',
    note:'Figure 16.5 separates training margin and test error. Figures 16.6–8 concern lasso reweighting, ISLE and subsampled boosting. The drawn paths and selection patterns are schematic.',
    readout:v=>['More trees can improve training separation beyond the test-error minimum','Post-processing gives zero weight to some fitted trees','Subsampling changes how base trees are generated before reweighting'][v-1],
    draw:(v,g)=>{
      const {text,line,path,rect,flow}=g;
      if(v===1)return text(320,31,'Training separation and test error',25)+line(76,173,566,173)+line(76,173,76,50)+path('M83 170 Q143 81 261 69 T563 63','#6141c8',4)+path('M83 102 Q204 191 280 146 T563 126','#235cb4',3.5)+text(522,94,'Margin',21,'#6141c8')+text(511,157,'Test error',21,'#235cb4')+text(320,225,'Additional trees →  ·  schematic',22);
      let svg=text(320,33,v===2?'Reweight the existing trees':'Generate trees from changing subsamples',24);
      for(let i=0;i<9;i++){const x=64+i*56;svg+=rect(x,70,42,29,v===2?'#dceaff':i%3===0?'#e6ddff':'#f0edf7',6);}
      svg+=flow(320,116,320,147);for(let i=0;i<9;i++){const keep=v===2?i===1||i===4||i===7:i===0||i===3||i===7||i===8;svg+=rect(64+i*56,158,42,29,keep?'#00796e':'#f0edf7',6);}
      return svg+text(320,225,'Only nonzero-weight terms remain',22,'#00796e');
    }
  },
  {
    section:16,refs:[['16.9',641],['16.10',642]],label:'Follow a tree branch',min:1,max:3,step:1,value:2,h:269,
    alt:'A selected row lights its path through a decision tree, creating a Boolean rule from the visited splits.',
    note:'Original simplified inputs illustrate the rule construction in Figure 16.9. Figure 16.10 evaluates prediction error after such rules are fitted and selected together.',
    readout:v=>['x₁ < 2.1 · the left-hand rule fires','x₁ ≥ 2.1 AND size S · the descendant rule fires','x₁ ≥ 2.1 AND size M/L · the other descendant fires'][v-1],
    draw:(v,g)=>{
      const {text,tag,flow,line}=g;
      let svg=tag(320,33,'x₁ < 2.1?','#dceaff','#235cb4',188,45,24)+tag(494,108,'Size S?','#dceaff','#235cb4',157,44,24);
      svg+=v===1?flow(281,59,170,163,'#6141c8'):line(281,59,170,163,'#d7d1e6',2);
      svg+=v>1?flow(354,56,468,78,'#6141c8'):line(354,56,468,78,'#d7d1e6',2);
      for(const [i,[x,label]] of [[152,'Left rule'],[385,'Size S'],[552,'Size M/L']].entries()){
        if(i>0)svg+=v===i+1?flow(491,133,x,169,'#6141c8'):line(491,133,x,169,'#d7d1e6',2);
        svg+=tag(x,199,label,v===i+1?'#c8f2e6':'#f0edf7',v===i+1?'#00796e':'#61667a',145,43,22);
      }
      return svg+text(320,250,'A rule joins all conditions along its path',21);
    }
  },
  {
    section:17,refs:[['17.1',645],['17.2',646],['17.3',648],['17.8',665]],label:'Graph and conditioning case',min:1,max:3,step:1,value:1,h:253,
    alt:'A chain before and after conditioning is compared to a triangle that can support different orders of dependence.',
    note:'Toy nodes teach the graph conventions in Figures 17.1–3 and the separation exercise 17.8. The displayed edges do not reconstruct the flow-cytometry graph.',
    readout:v=>['A path allows association between endpoints','Given the middle variable, the graph separates the endpoints','A complete graph allows pairwise or higher-order clique potentials'][v-1],
    draw:(v,g)=>{
      const {text,line,circle,tag}=g;
      let svg=text(320,32,v===3?'Same triangle, different potentials':'The middle node lies on the only path',25);
      if(v===3){
        const nodes=[[164,162,'X'],[320,74,'Y'],[474,162,'Z']];for(const [i,j] of [[0,1],[1,2],[0,2]])svg+=line(nodes[i][0],nodes[i][1],nodes[j][0],nodes[j][1],'#6141c8',3);for(const [x,y,s] of nodes)svg+=circle(x,y,27,'#e6ddff')+text(x,y+8,s,24,'#6141c8');
        return svg+text(320,231,'Edges alone do not fix interaction order',23);
      }
      const ink=v===2?'#bcb6ce':'#6141c8';svg+=line(106,110,539,110,ink,4);
      for(const [x,s] of [[109,'X'],[320,'Y'],[531,'Z']])svg+=circle(x,110,31,s==='Y'&&v===2?'#00796e':'#e6ddff')+text(x,119,s,27,s==='Y'&&v===2?'#fff':'#6141c8');
      return svg+tag(320,205,v===2?'Condition on Y · X and Z separate':'Y stays unconditioned · path remains open',v===2?'#c8f2e6':'#dceaff',v===2?'#00796e':'#235cb4',490,45,23);
    }
  },
  {
    section:17,refs:[['17.4',653],['17.5',656]],label:'Precision and penalty view',min:1,max:4,step:1,value:1,h:256,
    alt:'Compare the known-structure four-variable graph with schematic sparse graphs created by larger penalties.',
    note:'The leftmost setting uses Figure 17.4’s actual missing edges. The later settings illustrate the increasing sparsity of Figure 17.5 and do not reproduce the protein graph.',
    readout:v=>['Known four-variable structure · precision cross-entries (1,3) and (2,4) are zero','λ = 7 in the book’s sweep · relatively dense','λ = 27 in the book’s sweep · fewer edges','λ = 36 in the book’s sweep · strongest penalty'][v-1],
    draw:(v,g)=>{
      const {text,line,circle,rect}=g;const pts=[[166,79],[467,79],[467,181],[166,181]];
      const graphs=[[[0,1],[1,2],[2,3],[3,0]],[[0,1],[0,2],[1,2],[2,3],[3,0]],[[0,1],[1,2],[3,0]],[[0,1],[3,0]]];
      let svg=text(320,32,v===1?'Missing edges constrain precision entries':`Schematic penalty view · λ = ${[0,7,27,36][v-1]}`,25);
      for(const [a,b] of graphs[v-1])svg+=line(pts[a][0],pts[a][1],pts[b][0],pts[b][1],'#6141c8',4);
      for(let i=0;i<4;i++)svg+=circle(pts[i][0],pts[i][1],29,'#e6ddff')+text(pts[i][0],pts[i][1]+9,`X${i+1}`,23,'#6141c8');
      return svg+text(320,244,v===1?'Covariance entries can still be nonzero':'Fewer nonzero off-diagonal precision entries',23);
    }
  },
  {
    section:17,refs:[['17.6',662],['17.7',664]],label:'RBM layer being conditioned on',min:1,max:2,step:1,value:1,h:256,
    alt:'Switch between observing visible units and observing hidden units in a network with only cross-layer edges.',
    note:'Toy bipartite architecture inspired by Figures 17.6–7. In the digit example the visible units can represent pixels and label indicators. Units on one layer are conditionally independent given the other layer.',
    readout:v=>v===1?'Condition on visible pixels · infer hidden states independently':'Condition on hidden states · infer visible states independently',
    draw:(v,g)=>{
      const {text,line,circle}=g;const a=[118,250,382,514],b=[182,320,458];
      let svg=text(320,30,'Restricted Boltzmann machine',25);
      for(const x of a)for(const y of b)svg+=line(x,86,y,172,'#d7d0ec',2);
      for(const x of a)svg+=circle(x,86,21,v===1?'#235cb4':'#dceaff');
      for(const x of b)svg+=circle(x,172,21,v===2?'#6141c8':'#e6ddff');
      return svg+text(62,63,'Visible',20,'#235cb4')+text(61,175,'Hidden',20,'#6141c8')+text(320,242,'Edges only run between layers',23);
    }
  },
  {
    section:18,refs:[['18.1',669]],label:'Number of available features',min:1,max:3,step:1,value:2,h:245,
    alt:'Select the simulated feature count and inspect effective ridge degrees of freedom at three penalty settings.',
    note:'Exact effective degrees of freedom printed in Figure 18.1. Highlight marks the penalty with the lowest reported test error for each feature count. Bar length represents degrees of freedom rather than test error.',
    readout:v=>['20 features · λ 0.001 and about 20 degrees of freedom win','100 features · λ 100 and about 35 degrees of freedom win','1000 features · λ 1000 and about 43 degrees of freedom win'][v-1],
    draw:(v,g)=>{
      const {text,rect}=g;const [p,ns]=[[20,[20,9,2]],[100,[99,35,7]],[1000,[99,87,43]]][v-1];let svg=text(320,32,`${p} features · effective degrees of freedom`,24);
      for(const [i,n] of ns.entries()){const y=60+i*52,ink=i===v-1?'#00796e':'#6141c8';svg+=text(24,y+22,`λ = ${[0.001,100,1000][i]}`,23,ink,650,'start')+rect(184,y,357,27,'#f0edf7',6)+rect(184,y,n*3.57,27,ink,6)+text(590,y+21,String(n),23,ink);}
      return svg+text(320,232,'Green marks the lowest test error setting',22,'#00796e');
    }
  },
  {
    section:18,refs:[['18.2',672],['18.3',673],['18.4',674],['18.10',692]],label:'Centroid threshold in tenths',min:0,max:20,step:2,value:8,h:235,
    alt:'Soft-thresholding shortens signed centroid contrasts and discards weak features entirely.',
    note:'Toy centroid contrasts stand in for genes or words. Figure 18.4 chose ∆ = 4.34 by cross-validation, keeping 43 genes shown in Figure 18.3. Figure 18.10 applies signed contrasts to words.',
    readout:v=>`${[-1.5,-0.4,0.3,1.2,2.1].filter(n=>Math.abs(n)>v/10).length} of 5 toy features survive · threshold ${(v/10).toFixed(1)}`,
    draw:(v,g)=>{
      const {text,rect,line,circle}=g;const ns=[-1.5,-0.4,0.3,1.2,2.1];let svg=text(320,28,'Shrink signed centroid contrasts',25)+line(320,42,320,209,'#61667a',2);
      for(const [i,n] of ns.entries()){
        const y=52+31*i,b=Math.sign(n)*Math.max(Math.abs(n)-v/10,0),end=320+112*b,ink=b<0?'#235cb4':'#00796e';
        svg+=text(30,y+18,`Feature ${i+1}`,19,'#61667a',600,'start')+rect(Math.min(320,end),y,Math.abs(end-320),20,ink,5)+circle(320+112*n,y+10,4,'#6141c8');
      }
      return svg+text(320,227,'Dot = original  ·  bar = after thresholding',21);
    }
  },
  {
    section:18,refs:[['18.5',681],['18.6',682]],label:'Regularized logistic model',min:1,max:2,step:1,value:1,h:222,
    alt:'The number of nonzero leukemia coefficients differs for lasso and elastic net along the reported paths.',
    note:'Figure 18.5 reports 19 versus 39 nonzero coefficients at the path ends. The tiles summarize those exact counts. Figure 18.6 evaluates the lasso path using held-out and cross-validation errors and deviance.',
    readout:v=>v===1?'Lasso · 19 nonzero coefficients at the path end':'Elastic net with α = 0.8 · 39 nonzero coefficients at the path end',
    draw:(v,g)=>{
      const {text,rect}=g;const n=v===1?19:39;let svg=text(320,32,v===1?'Lasso':'Elastic net',27);
      for(let i=0;i<48;i++)svg+=rect(75+82*(i%6),55+17*Math.floor(i/6),65,13,i<n?'#6141c8':'#efedf6',3);
      return svg+text(320,210,`${n} nonzero coefficients in the reported path`,22,'#61667a');
    }
  },
  {
    section:18,refs:[['18.7',684],['18.8',686],['18.9',689]],label:'Feature order or comparison',min:1,max:3,step:1,value:1,h:233,
    alt:'View smooth spectra, a fused-lasso step signal along a chromosome, and a classifier’s sensitivity-specificity tradeoff.',
    note:'Schematic views of three different measurements. The protein profiles, copy-number signal and ROC shapes here are invented illustrations.',
    readout:v=>['Nearby mass positions form coherent peaks','Fused lasso encourages nearby coefficient estimates to agree','An ROC curve trades false positives against true positives'][v-1],
    draw:(v,g)=>{
      const {text,line,path,circle}=g;
      const [title,a,b,x]=[
        ['Protein intensity profiles','M80 172 L127 161 Q149 85 175 163 T259 158 Q294 72 320 153 T562 165','M80 163 L127 152 Q147 108 175 143 T275 151 Q295 96 325 141 T562 152','Mass-to-charge position'],
        ['Copy number along a chromosome','M80 157 L118 147 L185 162 L232 80 L265 96 L307 83 L350 102 L405 145 L463 161 L565 152','M80 155 H221 V91 H392 V153 H565','Genomic order'],
        ['Sensitivity versus false alarms','M80 173 Q123 62 259 58 T563 53','M80 173 Q144 105 257 88 T563 53','False positive rate']
      ][v-1];
      return text(320,31,title,26)+line(80,179,567,179)+line(80,179,80,50)+path(a,'#235cb4',3.5)+path(b,v===2?'#ba3863':'#00796e',3.5)+text(320,222,x,22);
    }
  },
  {
    section:18,refs:[['18.11',694],['18.12',694]],label:'Follow-up time',min:0,max:8,step:1,value:6,h:264,
    alt:'Follow four toy patients through events and right censoring, and watch the corresponding Kaplan–Meier survival estimate.',
    note:'Figure 18.11 distinguishes deaths from censored times. Figure 18.12 plots the lymphoma test-set survival estimate. The four durations and survival calculation here are invented.',
    readout:v=>`${[2,4,6,8].filter(t=>t>=v).length} at risk just before time ${v} · estimated survival ${v<2?'100%':v<6?'75%':'37.5%'}`,
    draw:(v,g)=>{
      const {text,line,circle,path}=g;const x=t=>63+60*t;
      let svg=text(320,31,'Events lower the estimate; censoring shrinks the risk set',22);
      for(const [i,t] of [2,4,6,8].entries()){
        const y=57+i*24;svg+=line(x(0),y,x(t),y,i%2?'#235cb4':'#00796e',3.5);
        if(i%2)svg+=line(x(t),y-7,x(t),y+7,'#235cb4',3);else svg+=circle(x(t),y,6,'#00796e');
      }
      svg+=line(x(v),43,x(v),211,'#b52e62',2)+path(`M${x(0)} 172 H${x(2)} V184 H${x(6)} V207 H${x(8)}`,'#6141c8',4)+circle(x(v),v<2?172:v<6?184:207,8,'#fff','#6141c8',3);
      return svg+text(320,250,'Dots: events  ·  ticks: censored cases',22);
    }
  },
  {
    section:18,refs:[['18.13',695],['18.14',696],['18.15',700]],label:'Feature-screening step',min:1,max:3,step:1,value:1,h:251,
    alt:'Move from the outcome and a mixed feature matrix to selecting a feature block for a supervised component.',
    note:'The heatmap is invented. In Figure 18.14, cross-validation chose 27 genes for a supervised principal component. Figure 18.15 shows how unrelated blocks can vary strongly in the simulation.',
    readout:v=>['Outcome and features vary across samples','Screen for features associated with the outcome','Build a principal component from the retained block'][v-1],
    draw:(v,g)=>{
      const {text,rect,line,flow}=g;let svg=text(320,30,'Filter by outcome before finding a component',25);
      for(let r=0;r<6;r++)for(let c=0;c<12;c++){
        const held=c<4, bit=held?r>=3:(Math.floor(r/2)+Math.floor((c-4)/3))%2===0;
        const shade=v>1&&!held?'#f0edf7':bit?'#6141c8':'#dceaff';
        svg+=rect(131+29*c,58+22*r,25,18,shade,2);
      }
      for(let r=0;r<6;r++)svg+=rect(78,58+22*r,23,18,r>=3?'#6141c8':'#dceaff',2);
      if(v===3){svg+=flow(250,194,364,209,'#00796e');for(let r=0;r<6;r++)svg+=rect(527,58+22*r,26,18,r>=3?'#00796e':'#c8f2e6',2);}
      return svg+text(92,227,'Outcome',20)+text(302,227,'Predictors',20)+text(549,227,v===3?'Component':'',20,'#00796e');
    }
  },
  {
    section:18,refs:[['18.16',701]],label:'Number of retained variables',min:1,max:4,step:1,value:2,h:277,
    alt:'Sweep feature counts through a schematic test-error comparison of supervised PCA and thresholded partial least squares.',
    note:'Schematic trace of Figure 18.16, with no digitized scores or error bars. The underlying simulation contains a block of 50 useful predictors.',
    readout:v=>['Below 50 · omit useful features','Around 50 · match the true simulated signal block','Above 50 · admit extra feature blocks','Up to 250 · noise can pull the component away from the outcome'][v-1],
    draw:(v,g)=>{
      const {text,line,path,circle}=g;const x=[109,245,381,517],a=[108,155,143,115],b=[116,142,122,91];
      let svg=text(320,31,'Test error as more features enter',25)+line(76,182,563,182)+line(76,182,76,55)+line(x[v-1],51,x[v-1],183,'#e3def0',2);
      for(const [i,[ys,ink]] of [[a,'#6141c8'],[b,'#00796e']].entries()) svg+=path(x.map((n,j)=>`${j?'L':'M'}${n} ${ys[j]}`).join(' '),ink,4)+circle(x[v-1],ys[v-1],8,'#fff',ink,3);
      for(const [i,n] of [20,50,100,250].entries())svg+=text(x[i],210,String(n),20);
      return svg+text(320,238,'Retained features',21)+text(170,270,'Supervised PCA',20,'#6141c8')+text(471,270,'Thresholded PLS',20,'#00796e');
    }
  },
  {
    section:18,refs:[['18.17',702]],label:'Regression path',min:1,max:3,step:1,value:3,h:241,
    alt:'Switch among schematic lasso, supervised PCA and preconditioned lasso error paths for one simulation.',
    note:'Fig. 18.17 follows one realization. The schematic paths convey the location and direction of changes, and their heights are illustrative.',
    readout:v=>['Lasso · path can overfit noisy predictors before the true block is entered','Supervised PCA · minimum near the signal block of 50','Preconditioned lasso · sparse model with the lowest error in this run'][v-1],
    draw:(v,g)=>{
      const {text,path,line,circle}=g;
      const [name,d,x,y]=[['Lasso','M89 78 Q152 154 254 116 T564 58',169,128],['Supervised PCA','M89 85 Q217 169 301 153 T564 127',261,152],['Preconditioned lasso','M89 85 Q192 179 296 159 T564 141',252,157]][v-1];
      return text(320,31,name,26)+line(77,182,571,182)+line(77,182,77,52)+path(d,'#6141c8',4)+circle(x,y,7,'#fff','#6141c8',3)+text(320,222,'More nonzero features →  ·  schematic minima',22,'#61667a');
    }
  },
  {
    section:18,refs:[['18.18',704],['18.19',707],['18.20',710]],label:'Many-test comparison',min:1,max:3,step:1,value:2,h:259,
    alt:'Switch between permutation histograms, the Benjamini–Hochberg rank threshold, and a SAM comparison band.',
    note:'Schematic panels adapt the radiation sensitivity example. Figure 18.19 reports 11 discoveries at target FDR 15% among 12,625 tests. Shown point positions are invented.',
    readout:v=>['Permute labels to estimate the null test-statistic distribution','Find the last rank below the BH line and retain all earlier ranks','In SAM, compare ordered observed statistics against ordered null expectations'][v-1],
    draw:(v,g)=>{
      const {text,line,path,circle,rect}=g;
      let svg=text(320,31,['Observed and permutation statistics','Benjamini–Hochberg threshold','SAM departure from the null'][v-1],25)+line(77,188,571,188)+line(77,188,77,49);
      if(v===1){const a=[8,20,37,61,88,103,91,59,38,21,9],b=[1,5,17,39,85,114,86,42,17,5,1];for(let i=0;i<a.length;i++){const x=89+42*i;svg+=rect(x,188-a[i],16,a[i],'#c34e0e',2)+rect(x+16,188-b[i],15,b[i],'#235cb4',2);}return svg+text(146,233,'Observed',22,'#c34e0e')+text(469,233,'Permuted labels',22,'#235cb4');}
      if(v===2){svg+=line(85,181,560,86,'#235cb4',3)+line(369,81,369,189,'#ba3863',2);
        for(let i=0;i<11;i++){const x=98+43*i,y=i<7?184-7*i:130-18*(i-6);svg+=circle(x,y,6,i<7?'#ba3863':'#6141c8');}
        return svg+text(320,234,'Largest qualifying rank sets the cutoff',22);}
      svg+=path('M89 177 L556 68','#235cb4',2.5)+path('M89 159 L556 50 M89 195 L556 86','#00796e',2.5);
      for(let i=0;i<11;i++){const x=95+43*i,y=177-10*i-(i>7?(i-7)*16:0);svg+=circle(x,y,6,i>8?'#ba3863':'#6141c8');}
      return svg+text(320,234,'Beyond the band · candidate tail discoveries',22);
    }
  }
];

export default [...basics,...part9,...part14,...part15,
  {
    section:6, refs:[],label:'Temperature forecast in °C',min:14,max:16,step:.25,value:14.5,h:302,
    alt:'Moving a temperature marker between two rental observations changes the shares under inverse-distance weighting. The equally weighted prediction stays fixed.',
    draw(v,g){
      const {text,circle,line,rect,path}=g
      const x=111+209*(v-14),y=161-10*(v-14)*4.5,w=(16-v)/2
      let s=text(111,29,'14°C · 14 bikes',22,'#235cb4')+text(529,29,'16°C · 23 bikes',22,'#4935a0')
        +line(111,116,529,116,'#9092ae',3)
        +line(111,161,529,71,'#00796e',4)+line(x,59,x,182,'#202238',2)
        +circle(111,161,8,'#235cb4')+circle(529,71,8,'#4935a0')
        +rect(x-10,106,20,20,'#555571',1)+circle(x,y,8,'#00796e','#fff',2)
        +text(151,213,'■  Equal weights',22,'#555571')+text(471,213,'●  Inverse distance',22,'#00796e')
        +rect(58,234,524*w,22,'#235cb4',2)+rect(58+524*w,234,524*(1-w),22,'#6141c8',2)
      return s+text(320,289,'Distance weights · '+(100*w)+'% and '+(100-100*w)+'%',21)
    },
    readout(v){
      const w=(16-v)/2
      return 'The equal-weight average is 18.5. Using distance gives '+w+' × 14 + '+(1-w)+' × 23 = '+Number((14*w+23*(1-w)).toFixed(3))+' bikes.'+(v===15?' The two rules agree because each day is one degree away.':'')
    },
    note:'A two-neighbor comparison for Chapter 6. The square marks the equal average. The circle follows the inverse-distance estimate. At an exact match, the observed response gets all the weight.'
  }
]
