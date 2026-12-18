import fs from 'node:fs'
import catalog from './catalog.mjs'
const ink='#29254a',pur='#7253e5',light='#b39af8',teal='#25b69b',coral='#ff8755',gold='#ffcd58',pink='#f383ac',blue='#6399ec',white='#fffefa',night='#393564'
const pal=[pur,teal,coral,blue,gold,pink]
const P=(d,f='none',s=ink,w=3)=>`<path d="${d}" fill="${f}" stroke="${s}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`
const R=(x,y,w,h,f,r=10,s=ink,l=2.5)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${f}" stroke="${s}" stroke-width="${l}"/>`
const C=(x,y,r,f,s=ink,l=2.5)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" stroke="${s}" stroke-width="${l}"/>`
const T=(x,y,txt,size=20,f=ink)=>`<text x="${x}" y="${y}" font-family="Arial, sans-serif" font-weight="bold" fill="${f}" text-anchor="middle" font-size="${size}">${txt}</text>`
const G=(str,x=0,y=0,scale=1,theta=0,op=1)=>`<g transform="translate(${x} ${y}) rotate(${theta}) scale(${scale})" opacity="${op}">${str}</g>`
const A=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('')
const star=(x,y,f=white,k=1)=>G(P('M0 -12Q1 -1 10 0Q1 1 0 12Q-1 1 -10 0Q-1 -1 0 -12Z',f,'none'),x,y,k)
const accents=(c=pur)=>star(42,65,white,1.4)+star(66,44,c,.68)+star(395,147,c,.83)+star(355,166,white,1.25)+star(97,164,white,.84)+C(332,36,3,c,'none')+C(38,136,3,c,'none')
const arrow=(x,y,k=1,color=ink)=>G(P('M0 0H24M15 -8L24 0L15 8','none',color,3.5),x,y,k)
const svg=(bg,s)=>`<svg xmlns="http://www.w3.org/2000/svg" width="440" height="200" viewBox="0 0 440 200"><rect width="440" height="200" fill="${bg}"/>${s}</svg>`
const backgrounds=new Map()
const save=(id,bg,s)=>{
 backgrounds.set(id,bg)
 fs.writeFileSync('assets/'+id+'.svg',svg(bg,s))
}
let bands=[[62,262,86,'#aa86f0'],[262,146,124,pur],[183,349,90,pink],[262,349,67,blue],[146,183,60,teal]]
let words=[['The',65,50],['cat',139,51],['chased',223,92],['its',301,42],['tail',367,55]]
let att=accents('#9379ee')
for(let [i,j,top,col,width] of [[0,2,102,light,4],[1,3,150,pur,7],[2,4,94,'#ed7aa2',5],[3,4,64,blue,4],[1,2,67,teal,4]]){
 let x=words[i][1],y=words[j][1]
 att+=P(`M${x} 118 C${x} ${118-top*.81} ${y} ${118-top*.81} ${y} 118`,'none',col,width)
}
att+=words.map(([txt,x,w],i)=>G(R(-w/2,5,w,40,'#afa0e2',9,'none')+R(-w/2,0,w,40,[white,'#7954de',white,'#ffc65e',white][i],9,ink,2.2)+T(0,27,txt,20,i===1?white:ink),x,112)).join('')
att+=star(309,42,'#7556df')+P('M112 109L100 99M123 99L119 87','none',pur,3)
save('attention','#ebe5ff',att)
const run=JSON.parse(fs.readFileSync('pilot/runs.json'))[0]
const foxSvg=Function(fs.readFileSync('pilot/fox.js','utf8').split('function canvas')[0]+';return foxSvg(0)')()
const fox=foxSvg.replace(/^.*?<rect[^>]*>/s,'').replace('</svg>','')
const tile=(x,t,j)=>`<clipPath id="sq${j}"><rect x="${x}" y="54" width="95" height="95" rx="14"/></clipPath>`+R(x,59,95,95,'#a5c2ec',14,'none')+`<g clip-path="url(#sq${j})">`+(t?`<image href="${run.state[t]}" x="${x}" y="54" width="95" height="95"/>`:R(x,54,95,95,'#f0e9ff',12,'none')+G(fox,x,54,95/260))+'</g>'+R(x,54,95,95,'none',14,night,2.4)
save('diffusion','#ddecff',accents(blue)+tile(37,1000,1)+tile(172.5,175,2)+tile(308,0,3)+arrow(140,103)+arrow(275,103)+star(278,37,'#5394e4',.85)+P('M334 38l-5-12M347 39l3-13M359 45l8-8','none',blue,3))
const tree=(x,y,k,f)=>G(P('M0 -92L-26 -53H-14L-35 -24H-21L-42 6Q0 12 42 6L21 -24H35L14 -53H26Z',f)+P('M0 -92L26 -53H14L35 -24H21L42 6Q20 10 0 8Z','#183c581f','none')+P('M0 -49V27M0 -21L-13 -33M0 -11L14 -23M0 2L-17 -9','none',ink,3.5),x,y,k)
const vote=(x,y)=>G(C(0,0,14,white,ink,2.4)+P('M-6 0l4 5 9-11','none','#0c9375',3.5),x,y)
const cloud=P('M0 0Q-1-13 13-13C17-38 46-37 49-16Q65-19 69 0Z',white,'none')
save('forest','#d2f4e7',C(286,63,38,'#ffcf62','none')+G(cloud,50,80,.8)+G(cloud,331,83,.59)+P('M0 155Q85 97 240 134Q362 104 440 143V200H0Z','#afe4d1','none')+P('M0 162Q115 129 229 157T440 145V200H0Z','#78ceb5','none')+A(6,i=>G(tree(0,0,i%2?.51:.62,'#60bea6'),[10,54,84,353,390,431][i],144,1,0,.3))+tree(130,136,.93,'#4ec9a2')+tree(314,135,.91,'#35bea1')+tree(222,135,1.11,'#16a687')+vote(130,58)+vote(221,41)+vote(315,56)+star(55,114)+star(366,109)+P('M79 172l-5-8m5 8 6-8m197 9-5-9m5 9 6-8m70 4-4-7m4 7 6-9','none','#227d68',3))
const peach='#ffead9',mint='#d4f5eb',sky='#d9eaff',rose='#ffe1ed',lav='#ebe4ff',sun='#fff1bf'
const dot=(x,y,c=pur,r=8)=>C(x,y,r,c,white,2)
const sheet=(x,y,k=1,angle=0,clr=white)=>G(R(-48,-64,96,128,clr,8)+R(-34,-46,43,10,pur,3,'none')+A(6,i=>R(-34,-22+i*12,i%3===2?38:69,5,'#aaa3c7',2,'none')),x,y,k,angle)
const lens=(x,y,k=1)=>G(P('M24 25L55 56','none',ink,19)+P('M29 30L55 56','none',coral,12)+C(0,0,38,white,ink,4)+C(0,0,31,'#bce5fb',ink,2)+P('M-21-4Q-18-19-5-21','none',white,6),x,y,k)
const cube=(x,y,w,c=gold,a='#e7994f',b='#ffd885')=>G(P('M0 0l-40-20V-61L0-42Z',a)+P('M0 0l40-20V-61L0-42Z',c)+P('M0-42L-40-61L0-82L40-61Z',b)+P('M-18-73L22-53V-36L10-30V-47L-29-66Z',white,'none'),x,y,w)
const robot=(x,y,k=1)=>G(P('M0-36V-58')+C(0,-62,7,coral)+R(-55,-14,110,34,pur,10)+R(-46,-35,92,74,white,19)+R(-34,-19,68,36,night,13)+C(-14,-3,5,'#68ebd2','none')+C(14,-3,5,'#68ebd2','none')+P('M-7 26Q0 31 7 26')+R(-29,39,58,11,light,4),x,y,k)
const mag=G(C(0,0,24,white)+P('M0-12V1L9 7','none',pur,4),0,0)
const goldStar=(x,y,k=1)=>G(P('M0-24L8-9L25-6L13 7L15 24L0 16L-15 24L-13 7L-25-6L-8-9Z',gold),x,y,k)
const stars=(f=pur)=>accents(f)+star(138,30,white,1.2)+star(376,96,white,.71)
const dashed=d=>'<g stroke-dasharray="5 9">'+P(d,'none','#8378bd',3)+'</g>'
save('rag',peach,stars(coral)+sheet(145,104,1,-15,'#b5a7f2')+sheet(191,97,1,6)+lens(255,88,1.23)+C(253,89,22,gold,'none')+G(P('M-29 6Q12 15 30-9','none','#6c56c5',5),255,88,1.12,-14)+star(315,48,pur,1.2))
const bike=G(C(-32,12,25,white,ink,4)+C(42,12,25,white,ink,4)+P('M-32 12L0 11 23-21H-9L-32 12M0 11L-14-32M-24-33H-7M42 12L18-37H34','none','#6a4fd4',6),0,0)
save('yolo',sky,P('M0 118L80 50L176 117L310 49L440 115V153H0Z','#bddaf2','none')+C(110,49,24,gold,'none')+G(cloud,252,53,.95)+P('M0 131Q110 102 238 132T440 119V200H0Z','#b0e3c4','none')+P('M0 156H440V200H0Z','#b8b8d8','none')+A(6,i=>R(i*80,177,38,5,white,2,'none'))+tree(127,130,.72,teal)+tree(81,128,.43,'#68c499')+G(bike,267,118,1.17)+R(86,54,81,103,'none',3,'#087660',3)+R(177,66,183,93,'none',3,pur,3)+R(84.5,29,66,26,'#087660',4,'none')+T(117,48,'tree',18,white)+R(175.5,41,66,26,pur,4,'none')+T(208,60,'bike',18,white))
save('ppo',lav,stars(pur)+P('M75 161H364','none',night,4)+R(148,114,114,31,pur,10)+C(170,151,11,white)+C(239,151,11,white)+cube(204,113,.84)+P('M276 44Q330 46 338 110','none','#fb9052',3)+G(arrow(0,0,1,ink),337,88,1,77)+G(arrow(0,0,1.35,ink),92,127)+dashed('M268 131H359')+G(mag,328,63,1.05))
const radio=R(-70,-46,140,99,gold,16)+P('M27-46L63-97','none',ink,5)+C(64,-98,6,coral)+R(-59,-34,117,22,white,5)+P('M13-33V-13','none',coral,4)+C(-23,18,24,ink)+A(5,i=>P('M-36 '+(7+i*5)+'h26','none',white,2))+C(33,18,15,coral)+P('M33 18L40 10')
save('shannon',sun,stars(coral)+G(radio,211,119,.99)+G(cloud,80,70,.86)+G(P('M0 0q16 18 0 36M13-11q28 29 0 58M28-21q39 39 0 78','none',pur,4),299,78)+G(T(0,0,'0 1 0',23),126,116,1,-90))
function graph(nodes,edges,colors){
 return edges.map(([a,b])=>P('M'+nodes[a].slice(0,2).join(' ')+'L'+nodes[b].slice(0,2).join(' '),'none','#7b719d',3.2)).join('')+nodes.map(([x,y,r],i)=>C(x,y,r||14,colors[i%colors.length])).join('')
}
const neural=(from=0,colors=[white,pur,teal,coral])=>{
 let ns=[],es=[]
 for(let j=0;j<3;j++)for(let i=0;i<(j===1?4:3);i++){let n=ns.length;ns.push([118+102*j,48+i*52-(j===1?26:0),13]);if(j>0)for(let z=0;z<(j===1?3:4);z++)es.push([n,(j===1?0:3)+z])}
 return graph(ns,es,colors)
}
save('backprop',peach,accents(coral)+neural()+P('M367 115Q383 190 263 166Q223 157 154 169L73 154M98 141L73 154 86 178','none','#f26840',6))
const dots=(x,y,c)=>G(A(8,i=>C([23,58,24,8,-25,-12,-52,-33][i],[18,3,-15,-49,-14,30,20,60][i],9,c)),x,y,1)
save('svm',mint,stars(teal)+G(R(-31,-111,62,222,'#ffffffab',0,'none')+P('M0-95V95','none',ink,4)+dashed('M-31 -95V95M31 -95V95'),220,100,1,25)+G(dots(0,0,coral),128,94,.97,0)+G(dots(0,0,teal),312,94,.95,170)+C(184,94,13,'none',white,3)+C(256,94,13,'none',white,3))
const sprout=(x,y,k=1,c=teal)=>G(P('M0-50V-16H-32V17M0-16H32V17M32 17H58V39M32 17H9V39')+C(0,-50,13,c)+C(-32,17,14,c)+C(32,17,11,white)+C(9,39,10,gold)+C(58,39,10,c),x,y,k)
save('xgboost',rose,stars(pink)+sprout(89,125,.68,coral)+sprout(204,105,.91,pur)+sprout(324,82,1,teal)+P('M143 133h19m-9-9v18M256 110h19m-9-9v18','none',ink,4))
const stack=(x,y,k=1)=>G(A(3,i=>G(P('M0 -25L43 0 0 24 -43 0Z',[teal,light,pur][i]),0,22-i*22)),x,y,k)
save('resnet',sky,stars(blue)+stack(108,114)+stack(220,114)+stack(332,114)+arrow(153,115,.88)+arrow(265,115,.88)+P('M108 55V44Q108 25 124 25H316Q332 25 332 44V56M322 46L332 56L342 46','none',pur,4))
const digit=(x,y,k=1,theta=-5)=>G(R(-43,-58,86,116,white,12)+P('M-18 -27H24L-12 29M-8-5H15','none',pur,10),x,y,k,theta)
save('gan',lav,stars(pur)+digit(116,103,.93,-10)+digit(314,100,.93,9)+C(217,104,30,gold)+T(217,114,'?',33)+P('M172 105H184M250 105H263','none',ink,3))
const label=(x,y,str,fill=white,sz=20,w=str.length*12+26)=>G(R(-w/2,-21,w,42,fill,11)+T(0,7,str,sz,fill===pur?white:ink),x,y)
save('bert',peach,stars(coral)+label(90,101,'river')+label(213,101,'?',pur,26,68)+label(342,101,'water')+P('M93 68Q144 9 203 65M188 64L203 65L200 51M337 135Q284 194 225 138M238 138L225 138L227 152','none',pur,4))
save('word2vec',mint,stars(teal)+P('M78 33V161H365M69 46L78 33 87 46M351 151L365 161 351 171')+dashed('M137 61L216 88L308 121')+label(141,60,'dogs',white)+label(241,90,'cats','#c5b8ff')+label(333,124,'run','#ffd182')+dot(165,96,teal)+dot(233,126,teal)+dot(328,88,coral))
const ice=cube(0,0,1,'#c6edff','#86b8fd','#eefaff')
const mug=G(P('M38 -20C87 -29 70 33 37 24','none',ink,12)+P('M38 -20C87 -29 70 33 37 24','none',white,6)+P('M-42 -30Q-43 40 -18 42H18Q43 40 42 -30Z',coral)+P('M-32-19Q-30 8-23 19','none','#ffd7bc',6)+P('M-28-45Q-14-56-26-70M0-45Q14-56 2-70M24-45Q38-56 26-70','none',night,3),0,0)
save('glove',sky,stars(blue)+G(ice,119,141,1.16)+G(mug,312,114,.98)+dashed('M178 102H257')+C(218,102,24,white)+T(218,109,'×',29))
save('elmo',rose,stars(pink)+P('M116 59H169Q216 59 216 100V123M326 59H268Q216 59 216 100','none',ink,3)+label(107,59,'baseball',white)+label(332,59,'theater',white)+label(216,138,'play',pur,24,112))
const board=(x,y,k=1)=>G(R(-56,-56,112,112,white,14)+A(16,i=>R(-45+23*(i%4),-45+23*Math.floor(i/4),20,20,[light,pur,'#ded4ff','#efebff',teal,blue][(i*7+Math.floor(i/4))%6],3,'none')),x,y,k)
save('lora',mint,stars(teal)+board(130,101,1.1)+P('M208 100H235M221 86V114','none',ink,5)+R(255,42,30,118,pur,6)+R(296,43,28,117,coral,6)+R(333,43,28,117,blue,6)+star(293,147,gold,1.1))
save('gpt3',sun,stars(coral)+G(label(0,0,'sun',white)+arrow(58,0,.95)+label(159,0,'soleil',white),143,49,.96)+G(label(0,0,'cat',white)+arrow(58,0,.95)+label(159,0,'chat',white),143,100,.96)+G(label(0,0,'fox',white)+arrow(58,0,.95)+label(159,0,'?',pur,24,70),143,151,.96))
const camera=R(-40,-21,80,52,white,10)+R(-13,-30,26,10,night,4)+C(0,5,19,pur)+C(5,0,5,white,'none')+C(28,-11,4,coral,'none')
save('nerf',peach,stars(coral)+dashed('M88 95C135-11 368 28 361 106S140 214 89 105Z')+G(mug,217,107,1.06)+G(camera,92,94,.8,-10)+G(camera,322,54,.65,17)+G(camera,339,145,.83,12)+P('M229 139l-7 12 14 2','none',pur,3))
const bird=C(-3,2,40,gold)+C(17,-20,30,gold)+P('M45-23l21 10-21 6Z',coral)+C(23,-23,5,ink)+P('M4-2Q-31 27-68 8Q-51 48-5 29Q21 18 4-2Z',coral)+P('M-6 42v13h11M10 41v14h10')
const birdCard=R(-70,-70,140,140,'#a8dafe',13)+P('M-58 38H56','none','#5c805e',7)+G(bird,0,-4,.76)
save('vit',sky,stars(blue)+G(birdCard,129,100)+P('M59 77H199M59 123H199M105 30V170M152 30V170','none',white,4)+arrow(216,103,1.1)+A(9,i=>R(261+33*(i%3),52+33*Math.floor(i/3),27,27,[blue,'#87c5ed',gold,coral,gold,'#ffb375',teal,'#96d6f5',blue][i],4)))
const oval=(x,y,k=1,theta=-14)=>G(R(-38,-50,76,100,white,9)+`<ellipse cx="0" cy="0" rx="18" ry="34" transform="rotate(${theta})" fill="none" stroke="${pur}" stroke-width="8"/>`,x,y,k)
save('vae',lav,stars(pur)+oval(88,102)+oval(355,101,1,22)+arrow(136,99,.85)+arrow(286,99,.85)+C(221,99,53,'#d3c1fc','none')+A(39,i=>dot(221+Math.round(7*Math.sqrt(i)*Math.cos(i*2.4)),99+Math.round(7*Math.sqrt(i)*Math.sin(i*2.4)),i%5?pur:coral,4))+dot(217,90,coral,10))
const boat=P('M-52 14L52 14 33 37H-28Z',pur)+P('M2 9V-63L-42 9ZM9-42V9H40Z',white)+P('M2-62L25-56 2-49Z',coral)
save('clip',mint,stars(teal)+R(56,33,129,133,white,13)+R(62,39,117,106,'#a6dcff',10,'none')+G(boat,120,104,.86)+P('M65 129Q90 123 120 131T175 129','none',blue,6)+dashed('M191 99H266')+vote(227,99)+G(R(-66,-26,132,52,white)+P('M-42 24V40L-23 25',white)+T(0,7,'a sailboat',21),333,98))
const mountain=R(-66,-66,132,132,'#ffd896',13)+C(25,-26,22,coral,'none')+P('M-65 33L-22-43 12 6 25-12 65 42V52Q65 65 53 65H-53Q-65 64-65 52Z',light)+P('M-37-17L-22-43-5-18-22-25Z',white)+P('M-65 31Q-15 48 16 30T65 28V52Q65 65 53 65H-53Q-65 65-65 52Z',pur)
save('latent',rose,stars(pink)+G(mountain,94,100,.8)+G(mountain,346,100,.8)+arrow(157,100,.79)+arrow(264,100,.79)+board(220,100,.58))
save('dqn',sun,stars(coral)+robot(115,102,1.06)+P('M181 101H244Q272 101 272 76V48H322M244 101Q272 101 272 126V152H322','none',ink,4)+goldStar(351,48)+C(350,151,19,white)+P('M343 144l14 14m-14 0 14-14','none',coral,4))
save('dreamer',sky,stars(blue)+robot(116,122,.91)+G(cloud,221,132,2.43)+C(179,119,9,white,'none')+C(198,104,14,white,'none')+G(mug,307,97,.54)+star(258,57,pur,.78)+star(352,80,gold,1.2))
const sheetCheck=sheet(0,0,1,0)+R(-32,-17,61,60,white,0,'none')+P('M-30 39H34M-28 37V22H-14V37M-6 36V4H9V36M18 36V-12H33V36',teal)
save('cards',lav,stars(pur)+G(sheetCheck,130,101,.96,-12)+G(sheetCheck,222,96,1.18)+G(sheetCheck,318,104,.98,11)+G(vote(0,0),268,142,1.54))
save('datasheets',peach,stars(coral)+G(birdCard,151,99,.88,-7)+G(sheetCheck,280,100,1.02,7)+G(lens(0,0),305,117,.75))
save('shades',mint,stars(teal)+R(89,33,236,132,white,17)+A(5,i=>R(113+39*i,143-[63,84,28,80,98][i],26,[63,84,28,80,98][i],[teal,blue,pink,pur,teal][i],5,'none'))+P('M109 143H302')+G(lens(0,0),243,106,1.26)+R(234,90,18,40,pink,4,'none')+C(243,80,4,pink,'none'))
const quilt=(x,y,f,k)=>G(R(-36,-36,72,72,white,6)+P('M0-30L30 0L0 30L-30 0Z',f)+C(0,0,10,white),x,y,k)
save('matching',lav,stars(pur)+quilt(106,53,teal,.85)+quilt(106,143,pur,.85)+quilt(316,54,pur,.84)+quilt(316,145,teal,.84)+P('M148 54C243 52 198 146 275 146','none',teal,5)+P('M148 145C222 144 199 55 275 55','none',pur,5))
const wave=(x,y,k=1,c=white)=>G(P('M0 0Q28-32 56 0T112 0T168 0T224 0T280 0T336 0T392 0T448 0V105H0Z',c,'none'),x,y,k)
save('maml',sky,C(133,66,35,gold,'none')+G(cloud,232,55,.89)+wave(0,126,1.05,'#96c3fe')+G(boat,228,105,1.17)+wave(-11,149,1.1,'#5c92e3')+wave(-54,178,1.2,'#4f67bb')+dashed('M24 87Q114 14 199 87T380 87')+dot(199,87,pur,7)+dot(115,52,pur,7)+star(343,121))
const shell=(x,y,k,f,rot=0)=>G(P('M-11 23L-36 0Q-43-12-30-20Q-29-33-14-33Q0-46 14-33Q28-34 30-20Q44-10 35 0L10 23L15 31H-15Z',f)+P('M0 21V-32M-6 22L-25-15M6 22L25-15M-11 23H10','none',ink,2),x,y,k,rot)
save('proto',peach,stars(coral)+C(137,100,74,'#f8cbb1','none')+C(303,100,74,'#ccc0f8','none')+A(4,i=>shell([102,137,177,132][i],[80,54,109,146][i],.52,coral,i*24))+A(4,i=>shell([275,324,343,284][i],[71,57,120,142][i],.53,pur,42-i*13))+goldStar(137,100,.76)+goldStar(303,100,.76))
const nodes=[[85,112],[144,50],[156,149],[227,97,22],[288,45],[310,145],[363,85]]
const edges=[[0,1],[0,2],[1,2],[1,3],[2,3],[3,4],[3,5],[4,6],[5,6],[4,5]]
save('gcn',mint,stars(teal)+graph(nodes,edges,[teal,white,teal,pur,blue,coral,white])+G(sheet(0,0),225,99,.32,7))
save('sage',rose,stars(pink)+graph(nodes,edges.filter(([i,j])=>j!==6),[white,coral,light,pur,pink,teal,white])+dashed('M288 45L364 85L310 145')+C(363,85,22,pur)+T(363,93,'+',31,white))
const st=[[101,57],[101,142],[212,34],[212,166],[338,141],[338,57]]
save('gat',lav,stars(pur)+st.map(([x,y],i)=>P(`M${x} ${y}L219 100`,'none',[light,pur,teal,pink,blue,coral][i],[3,12,4,8,4,9][i])+C(x,y,16,pal[i])).join('')+C(219,100,31,white)+C(219,100,20,pur)+star(219,100))
const film=(x,y,w,c)=>R(x,y,w,w,white,8)+C(x+w*.69,y+w*.29,w*.12,gold,'none')+P(`M${x+6} ${y+w-9}l${w*.3} -${w*.5}l${w*.25} ${w*.33}l${w*.13} -${w*.14}L${x+w-6} ${y+w-9}Z`,c,ink,2)
const feel=(x,y,c)=>C(x,y,29,c)+eyes(x,y-5)
const eyes=(x,y)=>C(x-8,y,3,ink)+C(x+8,y,3,ink)+G(P('M-6 7Q0 13 6 7','none',ink,2),x,y)

// Original covers for the remaining works in the reading list.
{
const chip=(x,y,w,label,c=white,size=19)=>R(x-w/2,y-22,w,50,'#453862',11,'none')+R(x-w/2,y-25,w,48,c,11)+T(x,y+6,label,size)
const axes=P('M72 36V158H371','none',ink,4)+P('M80 116H367M80 70H367','none','#ffffff',2)
const spark=(id,bg,art)=>save(id,bg,accents(pur)+art)
const paper=(x,y,c=white)=>R(x,y,99,120,c,8)+A(4,i=>R(x+13,y+17+i*14,72-i*5,6,'#beb9db',3,'none'))
spark('perceptron',lav,A(3,i=>P(`M110 ${45+55*i}L228 100`,'none',ink,3+i*1.6)+C(110,45+i*55,19,[blue,teal,gold][i]))+C(230,100,45,white)+T(230,111,'Σ',35)+arrow(286,100,1.45)+vote(357,100))
spark('dartmouth',peach,G(paper(0,0),125,47,1,-10)+G(paper(0,0,'#fff7d9'),185,31,1.05,8)+G(robot(0,0),302,115,.79,6)+star(168,122,pur,1.45)+G(T(0,10,'?',47,pur),294,43,1,13))
spark('esl',mint,axes+A(22,i=>dot(93+12*i,133-3.7*i+17*Math.sin(4*i),i%4?pur:coral,6))+P('M90 146Q160 87 215 96T357 42','none',ink,4)+G(lens(0,0),255,87,.84,-13))
const net=(x,y,pruned)=>G(A(9,i=>pruned&&![0,2,4,6].includes(i)?'':P('M0 '+(i%3*49)+'L111 '+(Math.floor(i/3)*49),'none',pruned?pur:'#80799d',3))+A(6,i=>C(i<3?0:111,i%3*49,14,i%3===1?gold:pruned?teal:white)),x,y)
spark('lottery',sun,net(57,50,false)+net(269,50,true)+arrow(200,99,1.58)+star(335,98,white,1.6))
spark('alexnet',sky,film(42,53,98,teal)+A(5,i=>G(R(-32,-47,64,94,[pur,light,white,blue,teal][i],6)+A(4,j=>P('M-30 '+(-27+18*j)+'h60','none',ink,1)),184+29*i,100,1-i*.11,-7))+arrow(334,100)+G(tree(0,0,1,teal),386,116,.55))
spark('gpt2',lav,chip(92,111,91,'The')+chip(201,111,95,'sky')+chip(290,111,60,'is')+chip(369,111,65,'?',gold,25)+P('M113 70Q210 6 364 75','none',pur,4)+G(arrow(0,0),345,65,.9,28)+star(283,34,pink))
spark('illustrated',sky,P('M45 145H399M39 158H407','none',ink,4)+A(14,i=>R(55+25*i,144,9,15,ink,2))+G(R(0,0,245,77,pur,22)+A(4,i=>R(12+46*i,14,36,29,white,6))+R(197,12,35,64,gold,6)+A(3,i=>C(38+i*80,80,12,ink,white)),91,51)+G(cloud,57,46,.54)+star(359,61,gold,1.25))
spark('scaling',rose,axes+P('M84 40Q106 136 343 146','none',pur,6)+A(5,i=>G(cube(0,0,1,i%2?coral:gold),130+i*49,85+12*i,.27+i*.117)))
spark('chinchilla',sky,P('M220 40V165M170 165H270M85 85L355 60','none',ink,6)+C(220,72,10,gold)+P('M85 85L48 131H122ZM355 60L318 107H392Z','none',ink,2)+G(cube(0,0,1,pur),85,130,.59)+G(sheet(0,0),356,76,.52,8)+P('M38 131H132Q85 189 38 131M308 107H402Q355 165 308 107',teal))
spark('cot',sun,A(3,i=>R(52+i*114,147-i*39,106,36+i*39,[light,teal,coral][i],10)+chip(105+114*i,107-39*i+10,85,['3 × 2','6 + 1','7'][i]))+star(376,48,pur,1.1))
spark('react',mint,P('M111 76Q216 -12 330 73M329 128Q223 210 107 127','none',pur,5)+G(arrow(0,0),205,30,1.2,0,pur)+G(arrow(0,0),235,167,1.2,180,pur)+G(robot(0,0),112,102,.86)+G(lens(0,0),305,93,.95)+T(220,110,'?',31))
spark('dpo',peach,G(paper(0,0),93,45,1,-8)+G(paper(0,0),248,31,1,8)+vote(167,125)+C(280,123,15,white)+P('M273 116l14 14m-14 0 14-14','none',pink,5)+G(arrow(0,0),230,110,.83,180))
const person=G(C(0,-48,14,ink)+P('M0 -30V12M-29 1L0 -21L29 0M-21 55L0 12L21 55','none',ink,14),112,105)
spark('hog',sky,person+arrow(173,102,1.55)+A(16,i=>G(P('M-13 0H12M6 -6L12 0L6 6','none',i%2?pur:'#176e6b',3),255+(i%4)*31,52+Math.floor(i/4)*33,1,[0,45,125,180,48,90,90,128,118,90,90,37,108,90,24,40][i])))
spark('faster-rcnn',mint,film(75,30,140,teal)+R(105,78,64,66,'none',3,pur,3)+R(142,47,58,61,'none',3,coral,3)+P('M201 49L272 59M201 109L272 142','none',ink,2)+R(272,59,89,83,white,5)+C(316,100,25,gold))
spark('flamingo',rose,film(50,64,82,light)+chip(188,105,74,'a')+G(P('M-9 7V60M9 5L39 23L18 39','none',ink,4)+P('M-48 -4Q-14 26 22 7Q36 -2 21 -37Q10 -70 38 -65Q53 -61 44 -42L32 -46Q25 -41 38 -11Q51 33 -12 21Z',pink)+P('M45 -58L67 -47L49 -41Z',ink)+C(36,-57,3,ink),289,105)+star(365,107,pur))
spark('a3c',lav,G(robot(0,0),220,101,.86)+A(3,i=>G(P('M58 0H112','none',ink,3)+G(arrow(0,0),84,0,1,180)+C(142,0,25,[pink,teal,gold][i]),220,101,1,[190,337,22][i])))
const board=R(94,17,252,166,'#ffc97d',10)+A(7,i=>P('M112 '+(34+22*i)+'h216','none','#906033',1.5))+A(10,i=>P('M'+(112+24*i)+' 34v132','none','#906033',1.5))
spark('alphago',peach,board+[[3,1],[2,3],[6,5],[6,4],[4,2],[5,4],[4,3],[7,4],[3,3],[6,3],[2,2],[5,2],[3,2],[5,3]].map(([x,y],i)=>C(112+24*x,34+22*y,10,i%2?white:ink,ink,1.4)).join('')+C(208,122,10,teal)+C(208,122,16,'none',pur,2))
spark('mythos',sun,G(cube(0,0,1,night,ink,light),183,152,1.37)+T(180,124,'?',39,white)+G(lens(0,0),274,86,1.08)+G(eyes(0,0),274,84))
spark('abstraction',mint,A(5,i=>P('M220 100L'+(70+75*i)+' '+(i%2?39:159),'none',ink,3)+feel(70+75*i,i%2?39:159,[coral,light,white,gold,blue][i]))+R(156,67,128,62,white,12,pur,4)+T(220,106,'Model',21))
spark('l2l',sky,P('M62 60Q208 254 364 45','none',pur,5)+A(4,i=>C([83,118,157,192][i],[86,117,142,151][i],9,white))+G(robot(0,0),258,70,.69)+P('M258 110L238 142','none',ink,3)+vote(215,156))
spark('meta-lstm',rose,A(3,i=>G(sheet(0,0),94+i*16,91+i*5,.69,i*8-14))+arrow(180,96,1.3)+R(230,46,124,109,white,12)+A(3,i=>R(243,57+i*31,[95,66,84][i],19,[pur,teal,coral][i],5))+G(arrow(0,0),367,97))
const patch=(x,y,n)=>G(A(5,i=>G(P('M0 0H57','none',ink,3)+C(57,0,11,i<n?teal:white),0,0,1,72*i))+C(0,0,17,gold),x,y)
spark('patchy-san',lav,patch(111,100,3)+arrow(194,100,1.5)+A(9,i=>R(259+34*(i%3),50+34*Math.floor(i/3),30,30,[white,teal,teal,teal,gold,white,white,white,white][i],6)))
spark('gin',sun,patch(108,100,2)+T(220,113,'≠',38)+patch(332,100,3))
}
import {newGuides} from './src/collection.mjs'
import {tileDrawing} from './src/previews/collection.mjs'
import {motion} from './src/previews/motion.mjs'
const previews=new Map()
for(const [id,g] of newGuides){
 const {poster,preview,background}=tileDrawing(g,{P,R,C,T,G,A,arrow,star,vote,sheet,lens,robot,cloud,ink,pur,light,teal,coral,gold,pink,blue,white,night,mint,lav,peach,sky,rose,sun,pal,sprout,mag,cube,stack,mug,board,camera,boat,film,feel,eyes,sheetCheck,goldStar,bike,tree,...motion})
 save(id,background,poster)
 previews.set(id,preview)
}
for (let {id} of catalog)if(!fs.existsSync('assets/'+id+'.svg'))throw new Error('Missing '+id)

// Posters and their short demonstrations share the same artwork.
export const coverArt={backgrounds,previews,svg,P,R,C,T,G,A,arrow,star,tree,vote,sheet,lens,bike,radio,fox,robot,cloud,
 ink,pur,light,teal,coral,gold,pink,blue,white,night,mint,lav,peach,sky,rose,sun,pal,noise:t=>run.state[t],
 sprout,mag,cube,dot,stack,digit,label,ice,mug,board,camera,birdCard,boat,mountain,quilt,shell,film,feel,eyes,
 dashed,sheetCheck,goldStar,graph,wave}
