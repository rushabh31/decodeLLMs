// Keep the prompt on screen so the answer and the evidence can be compared.
export default function language(h){
 const {P,R,C,T,A,G,arrow,vote,label,dot,star,ice,mug,board,lens,sheet,robot,
   ink,pur,light,teal,coral,gold,blue,white,mint,lav,step,show,move,trace,pop}=h
 const o={}
 const tag=(x,y,w,text,c=white)=>label(x,y,text,c,22,w)

 o.bert=[
   tag(84,78,85,'river')+tag(348,78,96,'water')+
   step(1,tag(215,78,105,'?',pur))+step(2,tag(215,78,105,'?',pur))+
   trace(.45,.87,P('M85 48Q143 -14 212 47l-13 -1m13 1-3 -13','none',pur,5))+
   trace(1.75,.9,P('M349 110Q284 165 218 110l14 1m-14 -1 4 13','none','#00796e',5))+
   pop(3.2,tag(215,78,105,'bank',gold)),
   'Hide one word','Read clues on both sides','Predict the missing word']
 {
   const point=(x,y,name,c)=>dot(x,y,c,10)+T(x,y-18,name,21)
   o.word2vec=[
     P('M43 23V127H396','none',ink,3)+point(104,99,'dogs',pur)+point(358,57,'run',coral)+
     trace(.6,.86,P('M107 102Q225 143 307 98','none',light,3))+
     move(1.64,1.18,-119,-30,point(298,99,'cats',pur))+
     show(3,P('M111 92L171 74','none',teal,4)+star(138,48,pur)),
     'Dogs and cats both chase things','Similar contexts shape vectors','Related words can land nearby']
 }
 {
   const row=(y,name,n,c)=>T(68,y+7,name,21)+A(n,i=>pop(1.62+i*.11,R(121+i*22,y-11,17,22,c,4,ink,1.5)))+pop(2.55,T(326,y+7,n,22))
   o.glove=[
     G(ice,57,72,.62)+G(mug,56,117,.49)+T(205,28,'Near “solid”',22)+
     row(64,'',8,blue)+row(112,'',2,coral)+
     show(3,A(4,i=>trace(3.2+i*.16,.2,P('M'+(120+44*i)+' 47v-7h40v7','none',pur,3))))+pop(3.8,C(380,86,26,white)+T(380,95,'4×',24,pur)),
     'Count shared contexts','8 ice pairs and 2 steam pairs','Fit vectors to log counts']
 }
 o.elmo=[
   tag(75,75,87,'play',pur)+
   trace(.4,.8,P('M119 75L164 40M119 75L164 110','none',ink,3))+
   pop(.9,tag(227,40,122,'baseball'))+pop(1.66,tag(227,110,122,'theater'))+
   A(2,j=>A(4,i=>pop(3.21+i*.13,R(307+23*i,23+70*j,18,34,[pur,teal,gold,light][(i+j*2)%4],4)))),
   'Start with the word “play”','Read each sentence around it','Same word, different vectors']
 {
   const strip=(x,y,col)=>A(4,i=>R(x,y+i*19,16,16,col[i],3,'none'))
   o.lora=[
     board(75,72,.85)+T(74,142,'Frozen',20)+
     show(2,T(152,79,'+',28)+strip(178,35,[pur,light,teal,blue])+
       G(strip(0,0,[gold,coral,blue,teal]),288,64,1,90)+T(201,76,'×',20))+
     trace(2.58,.54,P('M299 73h25l-8-8m8 8-8 8','none',ink,3))+
     A(16,i=>pop(3.25+Math.floor(i/4)*.16,R(339+i%4*18,37+Math.floor(i/4)*18,15,15,[light,pur,teal,gold][(i+i%4*Math.floor(i/4))%4],3,ink,1)))+
     show(3,T(372,142,'Adapted',20)),
     'Keep the base weights fixed','Train two thin matrices','Add their product to the base']
 }
 {
   const pair=(y,x,z)=>G(tag(114,0,103,x)+arrow(193,0,1.5)+tag(310,0,136,z,z==='renard'?gold:white),17,y,.9)
   o.gpt3=[
     pair(28,'sun','soleil')+pop(.51,pair(75,'cat','chat'))+step(2,pair(122,'fox','?'))+
     pop(3.21,pair(122,'fox','renard'))+pop(3.61,vote(392,122)),
     'Show two French translations','Ask for another in the prompt','Answer without retraining']
 }
 o.gpt2=[
   tag(65,85,72,'The')+pop(.32,tag(154,85,78,'sky'))+pop(.66,tag(232,85,50,'is'))+
   trace(1.63,1,P('M65 50Q197 -18 335 48l-16 1m16-1-8-15','none',pur,5))+
   step(2,tag(337,85,108,'?',gold))+pop(3.2,tag(337,85,108,'blue',pur))+
   trace(3.72,.5,P('M44 125H386','none',teal,5)),
   'Read the prefix in order','Use only the words so far','Append a predicted word']
 o.cot=[
   tag(79,100,116,'3 × 4',white)+
   trace(.75,.6,P('M144 99h15V67h19','none',pur,4))+
   pop(1.64,tag(232,67,110,'12 + 2',gold))+
   trace(2.55,.5,P('M295 67h17V38h14','none',pur,4))+
   pop(3.24,tag(364,38,70,'14',pur))+pop(3.78,vote(362,106)),
   'Three packs of four, plus two','Write the intermediate total','Use 12 to finish the sum']
 o.react=[
   robot(84,83,.77)+trace(.48,.75,P('M132 58Q177 3 246 33l-13-10m13 10-14 3','none',pur,4))+
   pop(1.09,tag(301,36,100,'Look'))+show(2,sheet(332,106,.49,7)+lens(347,91,.55))+
   trace(2.1,.93,P('M300 117Q208 158 135 104l6 13m-6-13 16-1','none',teal,5))+
   pop(3.22,tag(210,81,126,'New clue',gold)),
   'Decide what to look up','Search and observe the result','Let the clue guide the next act']
 {
   const bar=(y,x,c)=>R(134,y,215,23,white,6)+
     '<g class="cue stretch" style="--span:1.2s;--at:1.72s;--ratio:'+x+'">'+R(134,y,105,23,c,6,'none')+'</g>'
   o.dpo=[
     T(76,55,'Reply A',21)+T(76,116,'Reply B',21)+bar(36,1.7,pur)+bar(98,.5,teal)+
     pop(.5,vote(378,47))+show(2,T(230,25,'Relative to reference',18)+'<g stroke-dasharray="3 6">'+P('M239 30V129','none',ink,2)+'</g>')+
     trace(3.24,.82,P('M192 89V76H311V89m-7-6 7 6 7-6','none',ink,3)),
     'A reviewer prefers reply A','Compare against a fixed model','Widen the gap in favor of A']
 }
 o.flamingo=[
   G(h.birdCard,79,78,.77)+tag(193,104,73,'a')+
   trace(.8,1.3,P('M92 32Q222 -12 306 68l-14-3m14 3-3-14','none',pur,4))+
   show(2,A(4,i=>pop(1.68+i*.14,C(155+i*30,48,10,[blue,teal,gold,coral][i]))))+
   pop(3.21,tag(310,104,117,'bird',gold)),
   'Read an image and a word','Attend to the image features','Use both to predict “bird”']
 return o
}
