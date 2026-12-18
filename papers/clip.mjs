export default {
 id:'clip',year:2021,title:'Learning Transferable Visual Models From Natural Language Supervision',authors:'Alec Radford et al.',source:'https://arxiv.org/abs/2103.00020v1',
 intro:'Give a computer a picture of a sailboat and the phrases “a photo of a boat” and “a photo of a kite.” How could it choose without a special lesson on boats and kites?',
 takeaway:'CLIP learns which images and descriptions go together. Once it has learned that comparison, we can offer new choices just by writing them down.',
 sections:[
 {heading:'Play a matching game',text:"Start with pictures and the captions found alongside them. Shuffle the captions. Can we recover which words came with which picture? This is the idea behind **CLIP**, short for Contrastive Language–Image Pre-training. It practiced a version of this game with 400 million image–text pairs.\nStart with the boat. Its original caption was “a boat at sea.” The pairing gives us a target even though no one made a list of all the objects we might ask about later.\nNotice what the target specifies. It names the original pairing, which may describe only one part of the scene. A caption about the boat can match while omitting a gull. The model learns a useful visual clue from the match without receiving a complete inventory of the photo.",
 figure:{label:'Show pair',min:1,max:3,step:1,value:1,h:292,alt:'A boat, a kite and a sun line up with captions in a different order. The selected pair lights up.',
 draw:(v,g)=>{
 const {path,rect,circle,text,flow}=g
 const pics=[path('M60 64H148L133 80H74Z','#343052',3,'#8271d9')+path('M106 60V19L72 60ZM112 33V60H135Z','#343052',2,'#fffdf7'),path('M105 108L134 129L107 161L78 128Z','#613087',3,'#ff8b63')+path('M105 108L107 161Q144 160 125 177M78 128L134 129'),circle(106,237,24,'#ffc746')+Array.from({length:8},(_,i)=>{const a=i*Math.PI/4;return g.line(106+30*Math.cos(a),237+30*Math.sin(a),106+36*Math.cos(a),237+36*Math.sin(a),'#c34e0e',3)}).join('')]
 const links=[2,0,1]
 return pics.map((s,i)=>rect(34,7+94*i,141,85,'#e4f1ff',14,v===i+1?'#6746ce':'none',3)+s+g.tag(485,49+94*i,['a kite in flight','a sunny day','a boat at sea'][i],links[v-1]===i?'#e4ddff':'#f5f5fa', '#342865',235,56,23)).join('')+flow(188,49+94*(v-1),354,49+94*links[v-1])
 },readout:v=>['The boat was paired with “a boat at sea.”','The kite was paired with “a kite in flight.”','The sun was paired with “a sunny day.”'][v-1],note:'A tiny matching game inspired by Figure 1. Captions on the web can be incomplete or misleading.'},
 after:'A boat picture and a string of words look nothing alike to a computer. First we need a common language.'},
 {heading:'Turn both into arrows',text:"An image encoder turns pixels into a list of numbers. A text encoder does the same for words. Imagine each list as an arrow. Each encoder has a final step that puts its arrow in the same coordinate system as the other. The encoders learn that system together.\nImagine both arrows start at the same point. The smaller the angle, the higher their **cosine similarity**. The score is 1 for identical directions, 0 at a right angle and −1 for opposite directions. Rotate the image toward the kite and watch which score overtakes the other.\nThe arrow’s horizontal and vertical parts picture two coordinates learned by the encoders. The slider changes a hypothetical learned direction. At 45 degrees the image sits halfway between the two fixed directions, so both angular scores agree.",
 figure:{h:279,label:'Image angle',min:0,max:90,step:1,value:21,alt:'A movable purple image arrow changes alignment with the boat and kite text arrows. Bars show the cosine of the angles.',
 draw:(v,g)=>{
 const cos=a=>Math.cos(a*Math.PI/180),sin=a=>Math.sin(a*Math.PI/180)
 let s=g.path('M35 20V233H276','#adb4c9')
 for(const [angle,c,label,y] of [[10,'#00796e','Boat',64],[80,'#b52e62','Kite',168]]){
 const sc=cos(v-angle)
 s+=g.arrow(35,233,35+201*cos(angle),233-201*sin(angle),c,4)+g.text(386,y,label,24,c,600,'start')+g.rect(386,y+16,212,24,'#f2f0f8')+g.rect(386,y+16,212*sc,24,c)+g.text(598,y,sc.toFixed(2),24,c,600,'end')
 }
 return s+g.arrow(35,233,35+154*cos(v),233-154*sin(v),'#6746ce',7)+g.text(128,41,'Kite',21,'#b52e62')+g.text(270,200,'Boat',21,'#00796e')+g.text(149,271,'Image direction',22,'#6746ce')
 },readout:v=>v===45?'The two captions are tied.':v<45?'The image is closer to “boat.”':'The image is closer to “kite.”',note:'Two dimensions for clarity. We rotate a hypothetical image vector while the two descriptions stay put.'},
 aside:{title:'Why use the angle?',formula:'similarity = (image · text) / (‖image‖ ‖text‖)',ref:'Figure 3',body:'The dot product adds corresponding products. Dividing by both lengths makes this cosine similarity. Doubling the length of one arrow without turning it leaves the score unchanged. CLIP learns a common scale for the scores before comparing them.'}},
 {heading:'Where do the numbers come from?',text:"Take a simpler pair of directions. Suppose the boat caption points right, along (1, 0). The photo points along (0.8, 0.6). Each arrow is one unit long. How much of the photo arrow points along the caption?\nLength normalization puts the two arrows on a common scale before comparing them. If the image arrow reached the same direction at twice the length, dividing by its length would restore the same coordinates. Direction can carry the matching clue without rewarding the larger original magnitude.",
 figure:{h:288,label:'Illustrated training checkpoint',min:1,max:5,step:1,value:3,
 alt:'A normalized image arrow rotates toward the matching boat caption, changing its cosine scores with two fixed captions.',
 note:'Toy checkpoints, not recorded training. Both caption vectors stay fixed. This isolates one image-to-text comparison. Real training also updates the text encoder and uses the reverse comparison.',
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
 after:'Multiply matching coordinates, then add. At the middle checkpoint the rounded coordinates are [0.8, 0.6], so the boat score is 0.8 × 1 + 0.6 × 0 = **0.8**. Move toward a later checkpoint and check where the matching arrow gains its share. This operation is a **dot product**. CLIP rescales each arrow to length one first. That makes the dot product the cosine score.'},
 {heading:'Check the match in both directions',text:"With three matching pairs, we can compare each picture to all three captions. Read across the first row. We want the boat image to score highest with the boat caption. Now look down the first column. The boat caption should also pick out the boat image.\nThe reversed comparison matters when a generic description fits several images. A boat picture can select its own caption from the alternatives while that caption still scores other boat photographs highly. Training measures both ambiguities using the same table.",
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
 },readout:v=>v===0?'All three are tied. Each would get a third of the credit.':'The boat scores '+(.35+.055*v).toFixed(2)+' with its caption and '+(.35-.03*v).toFixed(2)+' with each alternative.',note:'Illustrative scores. In this ordered grid the three original pairs sit on the diagonal. The six others provide comparisons.'},
 after:'Set separation to 6. The top row reads 0.68, 0.17, 0.17. The boat wins. A training rule needs more detail, though. A narrow win should get less credit than a clear win.',
 aside:{title:'What does the training loss measure?',ref:'Section 2.3',body:'For each row, turn the scaled scores into shares that add to one using softmax. The loss penalizes a low share for the original caption. Repeat by column for the original image, then average the two cross-entropy losses. The toy slider illustrates the goal, not a measured training run.'}},
 {heading:'How much credit does the boat get?',text:"Multiply those three scores by 4, a scale chosen for this example. We get 2.72, 0.68 and 0.68. Now apply **softmax**. It turns each number into a positive weight and divides by the total. The three shares must add up to one.\nThe score multiplier changes how much difference softmax makes between close scores. At one, the lead gives the boat some extra share. At higher settings, the same lead earns more. Because all scores are multiplied by the same positive number, the ordering and any exact ties stay fixed.",
 figure:{h:245,label:'Score multiplier',min:1,max:8,value:4,step:1,alt:'The same three example scores are multiplied by a common scale. The boat’s share grows as the multiplier increases.',
 draw:(v,g)=>{
  const p=1/(1+2*Math.exp(-.51*v))
  return ['Caption','Scaled score','Share'].map((l,i)=>g.text([85,267,482][i],28,l,21,'#61667a')).join('')+[p,(1-p)/2,(1-p)/2].map((q,i)=>{
   const y=82+i*65,c=i?'#a596df':'#00796e'
   return g.text(85,y,['Boat','Kite','Sun'][i])+g.text(267,y,((i?.17:.68)*v).toFixed(2))+g.rect(372,y-23,163,26,'#eeedf6',6)+g.rect(372,y-23,163*q,26,c,4)+g.text(631,y,(100*q).toFixed(1)+'%',21,'#302865',600,'end')
  }).join('')
 },readout:v=>'Boat share '+(100/(1+2*Math.exp(-.51*v))).toFixed(1)+'%. Cost for this row '+Math.log(1+2*Math.exp(-.51*v)).toFixed(2)+'.',
 note:'This experiment starts from the grid at separation 6. The trained model learns a scale. These numbers are invented to show its effect.'},
 after:'At 4, the boat gets about 79% of the row. A larger share for the true pair means a smaller cost. Now take the first column. The values happen to be identical, so the caption also gives the correct image about 79%. Real rows and columns can differ.\nAverage the costs in both directions. Small adjustments to both encoders reduce that cost over many batches. This is **contrastive learning**. It can mislead the model when two different photos both show a boat, yet only one is paired with the caption.',
 aside:{title:'Check the arithmetic',ref:'Figure 3',formula:'boat share = exp(2.72) / (exp(2.72) + 2 × exp(0.68))',body:'The numerator is about 15.18. Each competing caption adds about 1.97 to the denominator. The correct share is about 0.794. Taking its negative natural logarithm gives a cost of about 0.23. If all three captions tied, the share would be one third and the cost about 1.10.'}},
 {heading:'Change the question with words',text:"Return to the sailboat. Keep both encoders fixed and encode “a photo of a boat” and “a photo of a kite.” Compare each with the new photo. If the two scores are 0.8 and 0.3, we choose boat. We could add a third choice tomorrow simply by encoding another phrase. This is **zero-shot classification**. We did not fit a new classifier using labeled examples from this task. CLIP may still have seen many boats during training.\nHow well did this work with a thousand possible labels? On ImageNet, a large collection of labeled pictures, the authors counted how often the top choice was correct.\nThe image and text encoders create the representations once for each input. During use the class descriptions can be saved while new pictures arrive. The system compares a photo with whichever descriptions the user has chosen, which makes changing those choices much easier than training another classifier for every new question.",
 figure:{h:230,label:'ImageNet result to highlight',min:1,max:2,step:1,value:2,
 alt:'Select the Visual N-Grams or CLIP result and see its first-choice accuracy highlighted on a shared percentage scale.',
 note:'Table 1. Both methods choose among ImageNet labels without fitting a classifier on ImageNet training examples. They differ in architecture, data and scale.',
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
 after:'For ImageNet, the authors combined 80 prompt templates per class. In Table 1, the best CLIP model got 76.2% of ImageNet images right on its first choice, compared with 11.5% for an earlier method. The systems differed in data, scale and architecture. The gap cannot tell us how much each change helped. Prompt wording and the list of possible answers also matter.'}
 ],check:{question:'What if the picture shows a sailboat, but the only options are “kite” and “sun”?',answer:"A forced choice still returns a winner. The higher score only means the image is closer to that description among the options offered. It does not establish that the word is correct.\nThe top-ranked word in that list answers which supplied phrase fits better. It does not prove that the image shows one of the choices. Adding an adequate boat description or a validated rejection rule is needed if the system should detect an out-of-list object."}
}
