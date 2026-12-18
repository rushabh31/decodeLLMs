export default function vision(h){
 const {P,R,C,T,A,G,dot,arrow,vote,label,star,camera,mug,mountain,birdCard,boat,stack,digit,film,board,
   ink,pur,light,teal,coral,gold,blue,white,mint,lav,step,show,move,trace,pop}=h
 const o={}
 const tag=(x,y,w,s,c=white)=>label(x,y,s,c,21,w)
 o.resnet=[
   tag(64,86,66,'5')+trace(.35,.65,P('M102 86H158','none',ink,4))+
   pop(.78,stack(202,85,.79))+pop(1.62,tag(202,87,68,'+2',gold))+
   trace(1.7,1.12,P('M64 61V26H300V62M290 51L300 62L310 51','none',pur,5))+
   pop(2.67,arrow(243,86,1.15))+pop(2.85,C(300,86,20,white)+T(300,94,'+',26))+
   pop(3.43,tag(369,86,60,'7',pur)),
   'Start with a signal of 5','Learn a change and skip ahead','Add the shortcut back in']
 {
   const real=digit(80,69,.76,-8)+T(79,140,'Real',19)
   o.gan=[
     real+pop(.43,digit(208,69,.76,7)+T(208,140,'Generated',19))+
     trace(1.62,.66,P('M125 33Q209 -2 309 60M249 85L309 65','none',pur,4))+
     pop(2.2,C(340,67,32,gold)+T(340,78,'?',34))+
     trace(3.28,.85,P('M341 103Q318 141 254 108l8 13m-8-13 16-3','none','#00796e',5)),
     'Generate a look-alike digit','Judge real and generated samples','Send feedback to the generator']
 }
 o.nerf=[
   G(camera,65,77,.84,-6)+G(mug,231,88,.85)+
   trace(.36,1,P('M67 81L208 86','none',pur,4))+
   A(5,i=>pop(.72+i*.24,dot(98+i*26,82+i, i===4?coral:pur, i===4?11:6)))+
   show(2,T(139,48,'Ray samples',19))+
   trace(2.37,.7,P('M231 88L360 112','none',teal,4))+
   pop(3.24,G(camera,363,111,.73,12))+
   pop(3.58,R(296,14,65,65,white,10)+G(mug,315,51,.44)+star(345,29,pur,.57)),
   'Cast a ray through the scene','Query color and density','Render from a new viewpoint']
 {
   const colors=[blue,blue,blue,coral,gold,gold,teal,light,teal]
   o.vit=[
     G(birdCard,95,75,.86)+
     trace(.52,.91,P('M75 15V135M115 15V135M35 55H155M35 95H155','none',white,4))+
     A(9,i=>{
       const x=38+40*(i%3), y=18+40*Math.floor(i/3)
       return pop(1.6+i*.071,move(1.64+i*.079,.74,197+i*22-x,65-y,R(x,y,17,28,colors[i],4)))
     })+
     show(2,arrow(163,77,1.09))+
     A(3,i=>trace(3.22+.18*i,.55,P('M204 60Q'+(231+i*21)+' '+(5+i*10)+' '+(292+44*i)+' 60','none',pur,4))),
     'Split a picture into patches','Project patches into tokens','Let patches attend to others']
 }
 {
   const hoop=(x,a)=>G(R(-37,-51,74,102,white,10)+G(P('M0 -31C-25 -31 -25 31 0 31S25 -31 0 -31Z','none',pur,8),0,0,1,a),x,75)
   o.vae=[
     hoop(75,-12)+pop(.48,arrow(127,76))+
     pop(.72,C(218,75,55,'#cfbdfd','none'))+
     A(28,i=>pop(.72+i*.032,dot(218+Math.round(8*Math.sqrt(i)*Math.cos(i*2.4)),75+Math.round(8*Math.sqrt(i)*Math.sin(i*2.4)),pur,4)))+
     pop(1.99,dot(240,62,coral,11))+
     trace(2.7,.87,P('M256 62L307 75l-9-12m9 12-14 5','none',ink,4))+
     pop(3.42,hoop(361,18)),
     'Encode a range of likely codes','Sample one point in that range','Decode a new version of the digit']
 }
 o.clip=[
   R(34,20,113,112,'#a6dcff',12)+G(boat,89,86,.85)+
   tag(301,44,128,'a car')+tag(302,107,139,'a boat')+
   trace(.6,.9,P('M151 68L225 42','none','#8885ae',3))+
   trace(1.64,1,P('M151 84L225 108','none',pur,8))+
   pop(3.21,vote(194,97))+show(3,R(228,81,148,52,'none',14,'#00796e',4)),
   'Encode an image and two labels','Score each image–text pair','Select the closest label']
 {
   const colors=[gold,gold,coral,gold,gold,white,gold,gold,light,light,light,gold,pur,pur,pur,pur]
   o.latent=[
     G(mountain,79,75,.77)+pop(.39,arrow(141,76,.92))+
     pop(.67,board(219,75,.72))+
     A(16,i=>pop(1.6+(i*7%16)*.076,R(183+i%4*18,39+Math.floor(i/4)*18,18,18,colors[i],3,white,1)))+
     pop(3.22,arrow(274,76,.91))+pop(3.57,G(mountain,359,75,.77)),
     'Work in a smaller code space','Denoise the compact grid','Decode the grid into pixels']
 }
 o.alexnet=[
   film(31,28,98,teal)+
   move(.23,1.12,45,37,R(41,40,34,34,'none',4,pur,5))+
   A(3,i=>pop(1.6+i*.29,G(R(-28,-42,56,84,[light,blue,teal][i],7)+A(4,j=>P('M-19 '+(-26+j*17)+'l32 9','none',white,4)),188+i*28,65+i*10,1,-7)))+
   pop(3.21,arrow(283,74,.8))+pop(3.48,tag(352,75,85,'Hills',gold)),
   'Scan local patterns with filters','Combine features across layers','Predict an image class']
 {
   const dirs=[0,45,90,135,45,90,90,135,135,90,90,45,90,90,0,45]
   o.hog=[
     G(C(0,-47,13,ink)+P('M0 -28V8M-30 1L0 -20L30 1M-22 52L0 8L22 52','none',ink,12),76,76)+
     A(16,i=>pop(.32+i*.084,G(P('M-10 0H10L5-5M10 0L5 5','none',i%2?pur:ink,3),154+i%4*29,32+Math.floor(i/4)*29,1,dirs[i])))+
     P('M282 125H401')+
     A(4,i=>{
       const n=dirs.filter(d=>d===45*i).length
       return pop(1.78+i*.23,R(291+i*27,124-n*12,18,n*12,[teal,blue,pur,coral][i],4))
     })+
     pop(3.24,T(352,22,'90°',21,pur))+trace(3.32,.6,P('M341 29H365V124H341Z','none',ink,3)),
     'Measure local edge directions','Group gradients by orientation','Use those histograms as features']
 }
 o['faster-rcnn']=[
   film(55,14,123,teal)+
   trace(.38,.8,P('M65 59h65v67H65Z','none',pur,4))+
   trace(.59,.8,P('M107 24h60v53h-60Z','none','#ac3e0d',4))+
   trace(1.66,.84,P('M168 24L267 32M168 77L267 114','none',ink,3))+
   pop(2.35,R(267,32,95,82,white,10)+C(316,72,23,gold))+
   pop(3.34,T(314,140,'Sun',22))+pop(3.65,vote(368,108)),
   'Propose candidate regions','Pool features for one region','Classify and refine the box']
 return o
}
