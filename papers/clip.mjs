export default {
 id:'clip',year:2021,title:'Learning Transferable Visual Models From Natural Language Supervision',authors:'Alec Radford et al.',source:'https://arxiv.org/abs/2103.00020',
 intro:'Give a computer a picture of a sailboat and the phrases “a photo of a boat” and “a photo of a kite.” How could it choose without a special lesson on boats and kites?',
 sections:[
 {heading:'Play a matching game',text:'Start with pictures and the captions found alongside them. Shuffle the captions. Can we recover which words came with which picture? CLIP practiced a version of this game with 400 million image–text pairs.',
 figure:{label:'Show pair',min:1,max:3,step:1,value:1,h:292,alt:'A boat, a kite and a sun line up with captions in a different order. The selected pair lights up.',
 draw:(v,g)=>{
 const {path,rect,circle,text,flow}=g
 const pics=[path('M60 64H148L133 80H74Z','#343052',3,'#8271d9')+path('M106 60V19L72 60ZM112 33V60H135Z','#343052',2,'#fffdf7'),path('M105 108L134 129L107 161L78 128Z','#613087',3,'#ff8b63')+path('M105 108L107 161Q144 160 125 177M78 128L134 129'),circle(106,237,24,'#ffc746')+Array.from({length:8},(_,i)=>{const a=i*Math.PI/4;return g.line(106+30*Math.cos(a),237+30*Math.sin(a),106+36*Math.cos(a),237+36*Math.sin(a),'#c34e0e',3)}).join('')]
 const links=[2,0,1]
 return pics.map((s,i)=>rect(34,7+94*i,141,85,'#e4f1ff',14,v===i+1?'#6746ce':'none',3)+s+g.tag(485,49+94*i,['a kite in flight','a sunny day','a boat at sea'][i],links[v-1]===i?'#e4ddff':'#f5f5fa', '#342865',235,56,23)).join('')+flow(188,49+94*(v-1),354,49+94*links[v-1])
 },note:'A tiny matching game inspired by Figure 1. Captions on the web can be incomplete or misleading.'},
 after:'A boat picture and a string of words look nothing alike to a computer. First we need a common language.'},
 {heading:'Turn both into arrows',text:'An image encoder turns pixels into a list of numbers. A text encoder does the same for words. Imagine each list as an arrow. When two arrows point the same way, their **similarity** is high.',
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
 {heading:'Use every wrong pairing',text:'With three matching pairs, we can compare each picture to all three captions. Read across the first row. We want the boat image to score highest with the boat caption. Now look down the first column. The boat caption should also pick out the boat image.',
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
 },note:'Illustrative scores. In this ordered grid the three original pairs sit on the diagonal. The six others provide comparisons.'},
 after:'Training pushes the matching pairs ahead in both directions. This is called **contrastive learning**. It can be a noisy lesson if two different captions both describe the same thing.',
 aside:{title:'What does the training loss measure?',ref:'Section 2.3',body:'For each row, turn the scaled scores into shares that add to one using softmax. The loss penalizes a low share for the original caption. Repeat by column for the original image, then average the two cross-entropy losses. The toy slider illustrates the goal, not a measured training run.'}},
 {heading:'Change the question with words',text:'At test time we write a description for every candidate class. The best matching description wins. This is **zero-shot classification**. We did not fit a new classifier using labeled examples from this task.',
 figure:{h:194,alt:'Two horizontal bars compare top-1 zero-shot accuracy of Visual N-Grams and CLIP on ImageNet.',
 draw:(v,g)=>[[11.5,'Visual N-Grams','#afa0dd'],[76.2,'CLIP','#00796e']].map(([n,l,c],i)=>g.text(14,42+i*85,l,23,'#202238',600,'start')+g.rect(219,16+85*i,326,36,'#eeedf6')+g.rect(219,16+85*i,3.26*n,36,c)+g.text(628,43+85*i,n+'%',24,'#202238',600,'end')).join('')+g.text(320,189,'ImageNet · correct first choices',21)},
 after:'For ImageNet, the authors combined 80 prompt templates per class. In Table 1, the best CLIP model got 76.2% of ImageNet images right on its first choice, compared with 11.5% for an earlier method. The systems differed in data, scale and architecture. The gap cannot tell us how much each change helped. Prompt wording and the list of possible answers also matter.'}
 ],check:{question:'What if the picture shows a sailboat, but the only options are “kite” and “sun”?',answer:'A forced choice still returns a winner. The higher score only means the image is closer to that description among the options offered. It does not establish that the word is correct.'}
}
