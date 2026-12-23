export default function learning(h,library=false){
 const {P,R,C,T,A,G,dot,arrow,vote,label,star,goldStar,robot,boat,wave,quilt,shell,bike,sheet,
   ink,pur,light,teal,coral,gold,blue,white,mint,lav,step,show,move,trace,pop}=h
 const o={}
 const tag=(x,y,w,s,c=white)=>label(x,y,s,c,21,w)
 o.dqn=[
   robot(93,84,.84)+P('M148 76H198L257 34H298M198 76L257 119H298','none',ink,4)+
   pop(.67,goldStar(353,36,.82))+pop(.88,C(353,117,17,white))+
   pop(1.75,tag(253,34,64,'8',gold))+pop(2.06,tag(253,117,64,'2'))+
   trace(3.24,.89,P('M148 76H198L230 52','none',pur,7))+pop(4.03,vote(182,35)),
   'One state, two possible moves','Estimate future reward for each','Choose the higher value']
 o.dreamer=[
   robot(77,87,.81)+C(136,74,7,white)+C(157,61,11,white)+
   R(178,14,204,123,white,35)+
   A(3,i=>pop(.35+.48*i,robot(215+i*60,76,.37)))+
   trace(1.72,.78,P('M212 105H338l-12-10m12 10-12 10','none',pur,4))+
   pop(2.39,goldStar(344,38,.56))+
   trace(3.23,.8,P('M205 124Q153 155 113 122l6 13m-6-13 15 1','none','#00796e',4)),
   'Imagine future states','Estimate rewards in that dream','Train the policy in imagination']
 {
   const worker=(x,y,c,t)=>pop(t,move(t,.85,215-x,74-y,dot(x,y,c,10)))+robot(x,y,.46)
   o.a3c=[
     P('M69 76H216L333 35M216 76L333 112','none',light,5)+
     worker(69,76,coral,.85)+worker(333,35,pur,1.96)+worker(333,112,teal,3.26)+
     robot(215,75,.82)+
     A(3,i=>pop(1.68+i*1.14,R(177+27*i,126,24,11,[coral,pur,teal][i],4))),
     'Workers learn in parallel','Each sends its own update','One shared policy keeps changing']
 }
 {
   const grid=R(33,14,128,123,'#ffce79',10)+A(5,i=>P('M49 '+(28+24*i)+'h96M'+(49+24*i)+' 28v96','none','#8e582a',1.6))
   o.alphago=[
     grid+A(6,i=>C([73,97,121,73,97,121][i],[52,52,76,76,100,100][i],10,i%2?white:ink))+
     pop(.54,C(97,76,10,teal))+pop(.91,C(121,52,10,light))+
     show(2,C(207,76,11,white))+
     A(2,i=>trace(1.6+i*.18,.58,P('M215 76L278 '+(41+i*70)+'h49','none',i?pur:'#00796e',i?3:6))+
       pop(2.3+i*.14,C(278,41+i*70,13,i?light:teal))+pop(2.67,T(357,49+i*70,i?'4':'12',21)))+
     pop(3.38,C(97,76,15,'none',pur,4))+pop(3.61,vote(301,76)),
     'Propose promising Go moves','Search and count visits','Play the most visited move']
 }
 o.matching=[
   quilt(78,74,teal,1.05)+step(1,T(77,140,'?',22))+step(2,T(77,140,'?',22))+
   quilt(329,38,pur,.72)+quilt(329,112,teal,.72)+
   trace(.65,.9,P('M124 74L293 38','none',pur,3))+
   trace(1.64,.9,P('M124 74L293 112','none','#00796e',7))+
   pop(1.82,tag(217,37,81,library?'10%':'1/3'))+pop(2.34,tag(217,111,81,library?'90%':'2/3',gold))+
   T(378,46,'A',22)+T(378,121,'B',22)+pop(3.24,vote(131,114))+pop(3.38,T(77,140,'B',22)),
   'Compare one example per class','Weight labels by similarity','The strongest vote goes to B']
 {
   const anchors=[[118,76,coral],[312,76,pur]]
   o.proto=[
     anchors.map(([x,y,c])=>C(x,y,65,c===pur?'#d5c7ff':'#ffd0aa','none')+
       A(4,i=>shell(x+[0,43,0,-43][i],y+[-43,0,43,0][i],.39,c,15*i))+
       A(4,i=>trace(1.62,.65,P('M'+x+' '+y+'l'+[0,43,0,-43][i]+' '+[-43,0,43,0][i],'none',white,3)))+
       pop(2.23,goldStar(x,y,.73))).join('')+
     pop(2.84,shell(239,43,.51,teal))+trace(3.3,.72,P('M260 47L296 69','none',pur,4))+pop(3.95,vote(245,104)),
     'Group labeled shells by class','Average each group into a point','Choose the nearest class center']
 }
 o.maml=[
   wave(0,118,1.08,'#a6ceff')+G(boat,217,62,.59)+T(218,137,'Start',20)+
   pop(.62,C(82,59,21,coral))+pop(.85,C(351,59,21,teal))+
   trace(1.73,1,P('M173 54H108l11-9m-11 9 11 9','none',ink,4))+
   trace(1.73,1,P('M261 54H325l-11-9m11 9-11 9','none',ink,4))+
   pop(3.22,vote(82,59))+pop(3.57,vote(351,59)),
   'Learn a common starting point','Take one step for each new task','Train for good results after it']
 o.l2l=[
   P('M49 32Q208 235 374 25','none',pur,5)+robot(228,58,.69)+
   dot(59,44,pur,11)+trace(.44,.64,P('M80 41l37 32m-5-13 5 13-14-1','none',ink,4))+
   pop(1.63,dot(118,99,pur,11))+pop(2.28,dot(169,125,pur,11))+
   trace(2.61,.56,P('M227 96L216 119','none',ink,4))+pop(3.27,vote(209,130)),
   'Observe the loss gradient','A learned rule chooses each step','Reward a lower loss over time']
 o['meta-lstm']=[
   A(2,i=>G(sheet(0,0),59+31*i,73+i*8,.67,i*13-10))+
   pop(.55,arrow(133,76,1.02))+
   R(175,26,107,100,white,12)+T(229,53,'LSTM',21)+
   A(3,i=>pop(1.64+.23*i,R(187,63+i*18,[72,46,84][i],12,[pur,teal,coral][i],4,'none')))+
   trace(2.54,.65,P('M283 76h38l-10-9m10 9-10 9','none',ink,4))+
   pop(3.24,tag(366,76,73,'Δw',gold)),
   'See a few labeled examples','Gates weigh memory and gradient','Update the learner’s weights']
 o.perceptron=[
   A(2,i=>P('M91 '+(40+i*70)+'L218 76','none',i?teal:pur,i?6:4)+(i?tag(69,110,82,'−2'):step(1,tag(69,40,82,'+1'))+step(2,tag(69,40,82,'+1'))))+
   C(218,76,37,white)+step(1,T(218,85,'−1',26))+step(2,T(218,85,'−1',26))+
   pop(.7,arrow(270,76))+step(1,tag(348,76,68,'−',coral))+
   step(2,tag(348,76,68,'+',gold)+T(347,128,'Target',20))+
   trace(2.06,.97,P('M340 50Q251 -10 114 32','none',pur,4))+
   show(3,tag(69,40,82,'+3',gold)+T(218,85,'+1',26)+vote(345,76)),
   'Sum the weighted inputs','A wrong sign triggers a correction','The new sum crosses zero']
 o.esl=[
   P('M48 16V126H390')+
   A(9,i=>pop(i*.1,dot(77+i*33,[110,88,101,65,59,77,32,47,25][i],pur,7)))+
   trace(1.61,1.1,P('M70 109L360 22','none',ink,4))+
   pop(3.23,dot(245,62,coral,11))+pop(3.56,G(bike,132,42,.54))+
   pop(3.83,vote(281,86)),
   'Use past bike rentals','Fit a trend to the training days','Test it on an unseen day']
 return o
}
