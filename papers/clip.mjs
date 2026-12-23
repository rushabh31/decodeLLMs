export default {
 id:'clip',year:2021,title:'Learning Transferable Visual Models From Natural Language Supervision',authors:'Alec Radford et al.',source:'https://arxiv.org/abs/2103.00020v1',
 intro:"Show the program a sailboat photo and two labels, one for a boat and one for a kite. CLIP can compare them because it has practiced putting photos and written descriptions together.",
 takeaway:"CLIP learns to match photos and captions. At use time it compares a photo with the labels you write and chooses the strongest match.",
 sections:[
 {heading:"What counts as the match during training?",text:"Take a photo with its caption “a boat at sea” and another photo with a kite caption. Give the program those two pairs together. Tell it which captions arrived with which photos. It can practice making the boat match its caption more strongly than it matches the kite caption. Learning from a good pairing and competing pairings is **contrastive** training. The boat caption can be a correct match even if it leaves out a gull in the picture.\nThe paper does this with 400 million image and text pairs. The pairing itself gives a target for the exercise.",
 figure:{label:'Show pair',min:1,max:3,step:1,value:1,h:292,alt:'A boat, a kite and a sun line up with captions in a different order. The selected pair lights up.',
 draw:(v,g)=>{
 const {path,rect,circle,text,flow}=g
 const pics=[path('M60 64H148L133 80H74Z','#343052',3,'#8271d9')+path('M106 60V19L72 60ZM112 33V60H135Z','#343052',2,'#fffdf7'),path('M105 108L134 129L107 161L78 128Z','#613087',3,'#ff8b63')+path('M105 108L107 161Q144 160 125 177M78 128L134 129'),circle(106,237,24,'#ffc746')+Array.from({length:8},(_,i)=>{const a=i*Math.PI/4;return g.line(106+30*Math.cos(a),237+30*Math.sin(a),106+36*Math.cos(a),237+36*Math.sin(a),'#c34e0e',3)}).join('')]
 const links=[2,0,1]
 return pics.map((s,i)=>rect(34,7+94*i,141,85,'#e4f1ff',14,v===i+1?'#6746ce':'none',3)+s+g.tag(485,49+94*i,['a kite in flight','a sunny day','a boat at sea'][i],links[v-1]===i?'#e4ddff':'#f5f5fa', '#342865',235,56,23)).join('')+flow(188,49+94*(v-1),354,49+94*links[v-1])
 },readout:v=>['The boat was paired with “a boat at sea.”','The kite was paired with “a kite in flight.”','The sun was paired with “a sunny day.”'][v-1],note:"Invented image–caption pairs for Figure 1. A matching caption can describe only part of its picture."},
 after:"One program turns the picture into numbers. Another does the same for the words. Practice teaches them to put matching clues in comparable places in those rows."},
 {heading:"When are a caption and an image close?",text:"One program turns a photo into a row of numbers and another turns words into a row in the same comparison space. Imagine each row as an arrow. Resize each arrow to length one while keeping its direction, then compare the entries by multiplying matching numbers and adding. This gives **cosine similarity**. Arrows pointing the same way give 1, arrows at a right angle give 0, and opposite directions give −1.\nTurn the picture arrow in the toy. At 45° it is equally close to the two text arrows and their scores tie. Turn toward the kite and its score rises.",
 figure:{h:279,label:'Image angle',min:0,max:90,step:1,value:21,alt:'A movable purple image arrow changes alignment with the boat and kite text arrows. Bars show the cosine of the angles.',
 draw:(v,g)=>{
 const cos=a=>Math.cos(a*Math.PI/180),sin=a=>Math.sin(a*Math.PI/180)
 let s=g.path('M35 20V233H276','#adb4c9')
 for(const [angle,c,label,y] of [[10,'#00796e','Boat',64],[80,'#b52e62','Kite',168]]){
 const sc=cos(v-angle)
 s+=g.arrow(35,233,35+201*cos(angle),233-201*sin(angle),c,4)+g.text(386,y,label,24,c,600,'start')+g.rect(386,y+16,212,24,'#f2f0f8')+g.rect(386,y+16,212*sc,24,c)+g.text(598,y,sc.toFixed(2),24,c,600,'end')
 }
 return s+g.arrow(35,233,35+154*cos(v),233-154*sin(v),'#6746ce',7)+g.text(128,41,'Kite',21,'#b52e62')+g.text(270,200,'Boat',21,'#00796e')+g.text(149,271,'Image direction',22,'#6746ce')
 },readout:v=>v===45?'The two captions are tied.':v<45?'The image is closer to “boat.”':'The image is closer to “kite.”',note:"Two-dimensional toy comparison. Only the image direction changes."},
 aside:{title:'Why use the angle?',formula:'similarity = (image · text) / (‖image‖ ‖text‖)',ref:'Figure 3',body:"For nonzero vectors, cosine divides their dot product by the product of their lengths. Positive rescaling leaves it unchanged. CLIP applies a learned positive scale after normalization to set the size of differences before softmax."}},
 {heading:"What is inside one similarity score?",text:"Let the boat text vector be [1, 0]. At the middle toy checkpoint, the picture vector is [0.8, 0.6]. Its squared length is 0.64 + 0.36 = 1. The dot product with the boat is 0.8 × 1 + 0.6 × 0 = 0.8. A kite text [0, 1] would score 0.6.\nAdvance the checkpoint and compare the visible coordinates. Training changes both encoders, but this picture keeps the two caption directions fixed so you can see how a rotation alone adjusts the two dot products.",
 figure:{h:288,label:'Illustrated training checkpoint',min:1,max:5,step:1,value:3,
 alt:'A normalized image arrow rotates toward the matching boat caption, changing its cosine scores with two fixed captions.',
 note:"Invented checkpoints and normalized directions. The training run is represented schematically.",
 draw(v,g){
  const {text,line,circle,arrow}=g,d=[64,50,37,22,8][v-1],a=d*Math.PI/180,l=128,x=91,y=211;
  const n=Math.cos(a),m=Math.sin(a),q=1/(1+Math.exp(4*(m-n)));
  let out=text(148,29,'One normalized image',23)+line(x,y,x+159,y,'#d7cee8',2)+line(x,y,x,y-159,'#d7cee8',2);
  out+=arrow(x,y,x+145,y,'#00796e',3)+arrow(x,y,x,y-145,'#235cb4',3)+arrow(x,y,x+l*n,y-l*m,'#6141c8',4);
  out+=circle(x,y,5,'#202238')+text(265,218,'Boat',21,'#00796e')+text(87,54,'Kite',21,'#235cb4')+text(167,262,'Image angle '+d+'°',21,'#6141c8');
  [[75,'Boat',n,'#00796e'],[136,'Kite',m,'#235cb4']].forEach(([ty,t,k,c])=>{
   out+=text(349,ty+22,t,22,c)+g.rect(397,ty,142*k,26,c,5)+text(609,ty+23,k.toFixed(2),22,c,700,'end');
  });
  return out+text(475,240,'Boat share '+Math.round(100*q)+'%',23,'#6141c8');
 },
 readout(v){const a=[64,50,37,22,8][v-1]*Math.PI/180,n=Math.cos(a),m=Math.sin(a);return 'Boat score '+n.toFixed(2)+', kite score '+m.toFixed(2)+'. With score multiplier 4, the boat receives '+Math.round(100/(1+Math.exp(4*(m-n))))+'% of this toy row.';}
},
 after:"Both arrows have been scaled to length one, so multiplying matching entries and adding gives the cosine of their angle. You could double the image row first and get the same arrow after scaling its length back to one."},
 {heading:"Why train in both directions?",text:"With three pairs, compare three image vectors against three text vectors for nine scores. In the first row, the boat image should rank its own caption above the others. In the first column, that boat caption should rank its own image above the others. The matching pairs occupy the diagonal.\nA very generic caption may rank several pictures well even when its own picture prefers that caption. Softmax in both directions gives the same table two ways to expose ambiguity.",
 figure:{h:306,label:'Separation',min:0,max:10,step:1,value:6,alt:'Three by three image and caption similarity table. The diagonal stands out as matching pairs pull ahead.',
 draw:(v,g)=>{
 let labels=['Boat','Kite','Sun'],s=g.text(376,24,'Captions',22,'#6746ce')+g.text(78,66,'Images',21,'#00796e')
 for(let j=0;j<3;j++){
 s+=g.text(227+j*149,66,labels[j])+g.text(78,118+j*73,labels[j])
 for(let i=0;i<3;i++){
 const a=j===i?.35+.055*v:.35-.03*v
 s+=g.rect(159+i*149,81+j*73,135,59,'hsl(256 72% '+(99-50*a)+'%)',10)+g.text(227+i*149,119+j*73,a.toFixed(2),25,a>.66?'white':'#392169')
 }}
 return s
 },readout:v=>v===0?'All three are tied. Each would get a third of the credit.':'The boat scores '+(.35+.055*v).toFixed(2)+' with its caption and '+(.35-.03*v).toFixed(2)+' with each alternative.',note:"Invented full batch comparisons. The three diagonal scores correspond to supplied matches and six other pairs act as alternatives."},
 after:"At separation 6 the first row reads 0.68, 0.17 and 0.17. The winning caption is the intended one. The training loss also rewards a clearer lead.",
 aside:{title:'What does the training loss measure?',ref:'Section 2.3',body:"Apply softmax across each row and count the negative log probability of the intended text. Do the same across each column for the intended image. The mean of the two losses trains both encoders and the scale."}},
 {heading:"How much does the model reward the lead?",text:"Take the boat row with scores 0.68, 0.17 and 0.17. Apply the invented scale 4 to get 2.72, 0.68 and 0.68. Raise e, about 2.72, to each scaled score. Divide each result by the sum to get its share. The intended match has about 15.18 units out of 15.18 + 1.97 + 1.97, or 79.4%. The loss is −ln(0.794) ≈ 0.23. A tie among all three would give a loss of about 1.10.\nTurn the scale back toward 1. The same ordering gives a softer distribution. Because the multiplier is positive, any exact tie remains a tie.",
 figure:{h:245,label:'Score multiplier',min:1,max:8,value:4,step:1,alt:'The same three example scores are multiplied by a common scale. The boat’s share grows as the multiplier increases.',
 draw:(v,g)=>{
  const p=1/(1+2*Math.exp(-.51*v))
  return ['Caption','Scaled score','Share'].map((l,i)=>g.text([85,267,482][i],28,l,21,'#61667a')).join('')+[p,(1-p)/2,(1-p)/2].map((q,i)=>{
   const y=82+i*65,c=i?'#a596df':'#00796e'
   return g.text(85,y,['Boat','Kite','Sun'][i])+g.text(267,y,((i?.17:.68)*v).toFixed(2))+g.rect(372,y-23,163,26,'#eeedf6',6)+g.rect(372,y-23,163*q,26,c,4)+g.text(631,y,(100*q).toFixed(1)+'%',21,'#302865',600,'end')
  }).join('')
 },readout:v=>'Boat share '+(100/(1+2*Math.exp(-.51*v))).toFixed(1)+'%. Cost for this row '+Math.log(1+2*Math.exp(-.51*v)).toFixed(2)+'.',
 note:"Invented softmax calculation on the separation-6 scores. The actual CLIP training procedure learns the scale."},
 after:"The first column in this symmetric example has the same values and loss as the first row. In real batches it need not. If two identical captions match two distinct photos, their supplied pair labels can give the model a misleading target.",
 aside:{title:'Check the arithmetic',ref:'Figure 3',formula:'boat share = exp(2.72) / (exp(2.72) + 2 × exp(0.68))',body:"Compute each share by dividing an exponentiated scaled score by the sum of the corresponding row or column. The negative natural logarithm of the paired share gives its loss."}},
 {heading:"Can you add a new label without training?",text:"Freeze the encoders and compute text vectors for “a photo of a boat” and “a photo of a kite.” A new image receives one vector. Compare its scores against the saved class descriptions. In a toy run, 0.8 versus 0.3 selects boat. You can prepare another class description without updating either encoder. This is **zero-shot classification** with respect to the labeled target dataset.\nUsing 80 prompt templates per class on ImageNet, CLIP reached 76.2% top-1 accuracy on the test compared with 11.5% for the earlier Li et al. approach in Table 1. These systems differ in training size, data and architecture. The comparison also depends on which phrases and class choices were supplied.",
 figure:{h:230,label:'ImageNet result to highlight',min:1,max:2,step:1,value:2,
 alt:'Select the Visual N-Grams or CLIP result and see its first-choice accuracy highlighted on a shared percentage scale.',
 note:"Reported zero-shot ImageNet top-1 accuracy from Table 1. The compared encoders were pretrained with different data and architectures.",
 draw(v,g){
  const {text,rect}=g;
  let out=text(320,33,'ImageNet · correct first choices',25);
  [[11.5,'Visual N-Grams','#8b6cb9'],[76.2,'CLIP','#00796e']].forEach(([n,t,c],i)=>{
   const y=65+72*i;
   out+=text(189,y+25,t,22,c,650,'end')+rect(207,y,345,30,'#f0ebf6',6)+rect(207,y,3.45*n,30,i===v-1?c:'#c2b6d5',6)+text(628,y+25,n+'%',22,c,750,'end');
   if(i===v-1)out+=rect(201,y-5,357,40,'none',7,c,2);
  });
  return out+text(320,208,'Share of correct top choices',21);
 },
 readout(v){return v===1?'Visual N-Grams gets 11.5% of top choices correct.':'CLIP gets 76.2% of top choices correct. The gap does not isolate a single cause.';}
},
 after:"A high score orders a crop against the supplied phrases. If the appropriate category is missing, ranking still gives one of the available phrases the largest score."}
 ],check:{question:"A sailboat image scores 0.30 against “kite” and 0.20 against “sun.” If you add “boat” at 0.80, what happens to the ranking? What did the original winner prove?",answer:"Kite leads only within the original list. Adding boat gives the maximum score to boat and produces a different label with the same photo and encoder. The original result said kite was closer than sun in that candidate set. It provided no evidence that the task had supplied the correct category."}
}
