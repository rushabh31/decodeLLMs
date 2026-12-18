import '../graphics.js'
import '../story.js'

// Layout and props, in reading order. Keep the objects specific to the
// everyday example, even when a paper's mechanism also fits another scene.
const subjects={
  3:'rail timetable unknown late',
  4:'bench ticket bike spanner',
  5:'island chart hidden revealed',
  8:'desk receipts sorted total',
  9:'loop minutes drafts winner',
 10:'bake loaf thermo forecast',
 11:'fork box search permit',
 14:'music measure melody concert',
 15:'fork seat ticketSeat seats',
 16:'fork library book masks',
 17:'desk book counter readers',
 18:'call short phone reply',
 19:'find folder files compare',
 20:'loop memo slots rotated',
 21:'fork ticket techA techB',
 22:'join digest pageNo checklist',
 23:'fork parcel queue counter',
 24:'loop seats floorplan tally',
 25:'fork librarian pin rota',
 26:'desk blank tutor bars',
 27:'bench basket maths receipt',
 28:'fork shelves crewA crewB',
 29:'fork editors binderA binderB',
 30:'join clockA clockB angle',
 31:'rail gateB weather gateC',
 32:'loop deskA deskB deskC',
 33:'find book tabs flip',
 34:'desk question replies approved',
 35:'call phone privacy contacts',
 37:'join shots average hoop',
 38:'loop rough compare revised',
 39:'grid perfect misses mixed',
 40:'desk billLow billHigh total',
 42:'desk question scratch tally',
 43:'park picnic shore shelter',
 44:'join baskets shelves total',
 46:'desk blank complaint departments',
 47:'fork layout shifted fresh',
 48:'loop scratch key study',
 50:'join manual notes spanner',
 51:'lamp beam tilted bright',
 52:'join style coffee listing',
 53:'fork form sticker marked',
 54:'bake dough oven cookies',
 56:'fork files search group',
 57:'find screw metal shelf',
 58:'join train trees briefing',
 59:'desk ramp notes reviewed',
 60:'park boat wave timetable',
 61:'find plaque claims register',
 62:'bench crates maths receipt',
 63:'loop pot egg recipe',
 64:'find question cabinet folder',
 65:'fork toaster thin normal',
 66:'find cabinet drawer screw',
 67:'fork groceries flow search',
 68:'loop invite calendar dinner',
 69:'bake dough fridge whisk',
 70:'join payment tax total',
 71:'bake recipes taste finalists',
 72:'bench toolbox blank spanner',
 73:'loop cake slice revised',
 75:'street street rack bike',
 76:'call message bracket sound',
 77:'find clues rental chosen',
 78:'join menu prices price',
 79:'grid cartons pointed verified',
 80:'fork chat message table',
 81:'park map street country',
 82:'join cake guests berries',
 83:'fork receipt calendar policy',
 84:'rail inbox train second',
 85:'fork calendar dates fixed',
 86:'fork guests shifted fresh',
 87:'loop wordA clock wordB',
 88:'grid border loose jigsaw',
 89:'find chess queen study',
 90:'loop crates recount tally',
 91:'join billDown billUp total',
 92:'bake spice scale rounded',
 93:'find pageNo tabs tray',
 94:'desk rough reviewed revised',
 95:'fork crossword wordA wordB',
 96:'find forum broom advice',
 97:'desk exams grade reports',
 98:'street car options techA',
 99:'bake recipe steps jar',
100:'grid quiltA quiltB quiltC'
}
export function tileDrawing(g,k){
 const {P,R,C,G,T,A,ink,white,pur,gold,coral,teal,blue,mint,lav,rose,peach,sun,sky,star,trace,pop,move,show,step,pink,light}=k
 const [,labels]=g.tile,n=g.row.n
 const [layout,...props]=(subjects[n]||'desk page search book').split(' ')
 const paper=[mint,rose,lav,sun,sky,peach][(n*5+g.row.topic)%6]
 const hues=[pur,gold,teal,coral,blue]
 const hue=i=>hues[(i+n)%hues.length]
 const line=(d,c=ink,w=4)=>P(d,'none',c,w)
 const panel=(x,y,w,h,f=white,r=6)=>R(x,y,w,h,f,r,ink,3.5)
 const ring=(x,y,r,c=white)=>C(x,y,r,c,ink,3.5)
 const fine=(x,y,w,c)=>R(x,y,w,5,c,2,'none')
 const mark=(x,y,r=13,c=teal)=>ring(x,y,r,c)+G(line('M-6 0l4 4 8-9',white,4),x,y,r/13)
 const cross=(x,y)=>ring(x,y,12,coral)+G(line('M-4-4l8 8m0-8-8 8',white,3),x,y)
 const badge=(txt,c=gold,x=26,y=25)=>ring(x,y,17,c)+T(x,y+7,txt,20)
 const card=(c=white)=>panel(-32,-42,64,84,c,7)+fine(-20,-27,28,pur)+fine(-20,-12,40,ink)+fine(-20,2,36,ink)+fine(-20,16,22,ink)
 const pack=()=>G(card(lav),-11,-4,.83,-11)+G(card(white),11,5,.83,9)
 const pin=(x,y,c=coral,s=1)=>G(P('M0 21Q-28-4-13-18Q0-29 13-18Q28-4 0 21Z',c,ink,3.5)+C(0,-7,6,white,'none'),x,y,s)
 const chart=()=>P('M-45-27L-15-38L13-27L44-39V28L13 39-15 28-45 39Z',sky,ink,4)+line('M-15-37V27M13-27V38',blue,3)+P('M-42-24L-18-33V-9L-42 7ZM17 35L41 25V2L17 13Z',teal,'none')+line('M-32 18L-6-12L14 6L30-18',pur)
 const seat=(x,y,s=1,c=pur)=>G(panel(-30,-36,60,54,c,14)+line('M-30 18V38M30 18V38',ink,6)+panel(-39,-10,15,34,gold)+panel(24,-10,15,34,gold)+panel(-25,4,50,20,light),x,y,s)
 const seats=()=>A(9,i=>seat(i%3*31-31,Math.floor(i/3)*30-30,.32,i===4?gold:pur))
 const calendar=(where,c=pur)=>panel(-40,-33,80,70)+R(-38,-31,76,16,coral,4,'none')+line('M-24-42V-25M24-42V-25',ink,6)+A(6,j=>R(-28+j%3*22,-6+Math.floor(j/3)*19,13,13,where.includes(j)?c:lav,2,'none'))
 const person=(shirt=teal,hat=false,skin='#ffca91')=>P('M-39 39Q-36-1 0 2Q36-1 39 39Z',shirt,ink,4)+ring(0,-10,25,skin)+P('M-25-9Q-32-40 2-39Q29-39 25-7L6-25Q-4-12-25-9Z',ink)+C(-9,-7,2.7,ink,'none')+C(9,-7,2.7,ink,'none')+line('M-5 2Q0 7 6 2',ink,3)+(hat?P('M-28-18Q-27-45 0-45Q27-45 28-18Z',shirt,ink,3.5)+panel(-30,-22,69,9,shirt,4):'')
 const crowd=(c=pur,hat=false)=>G(person(c,hat,'#b76943'),-19,-4,.65)+G(person(c,hat),17,8,.68)
 const reply=(good=false)=>PI.icon('message',0,0,.88)+(good?mark(27,21,17):'')
 const shelf=(books=false)=>panel(-44,-38,88,78,gold,5)+A(2,j=>G(panel(-37,-31,74,27,white,1)+(books?A(5,i=>R(-35+14*i,-27,12,22,[teal,pink,blue,pur,gold][(i+j)%5],1,ink,2)):A(3,i=>R(-34+i*23,-25,22,21,i===1?gold:coral,3,ink,2)+fine(-27+i*23,-21,9,white))),0,j*36))
 const desk=(c=lav)=>G(person(c),0,-12,.8)+panel(-42,3,84,36,gold,4)+panel(-22,12,44,15)+fine(-14,17,28,ink)
 const receipt=(text='=',c=teal)=>P('M-31-33L-21-41L-10-33L0-41L10-33L21-41L31-33V42H-31Z',white,ink,3.5)+fine(-21,-20,37,c)+fine(-21,-8,25,c)+line('M-21 3H21',ink,2.5)+T(0,31,text,26)
 const binder=(c,letter)=>panel(-32,-42,64,84,c)+panel(-20,-25,42,48)+line('M-42-22H-26M-42 0H-26M-42 22H-26')+T(1,8,letter,25)
 const clock=(a,b)=>ring(0,0,42)+A(12,i=>G(line('M0-35V-31',ink,2.8),0,0,1,30*i))+(b?G(line('M0 0V-28',coral,6),0,0,1,b):'')+G(line('M0 0V-28',pur,6),0,0,1,a)+ring(0,0,4,gold)
 const sign=(s,c=lav)=>line('M-22-22V-42M22-22V-42')+panel(-44,-25,88,55,c)+T(0,14,s,33)
 const clip=(count=3)=>panel(-35,-38,70,80)+panel(-16,-44,32,14,gold)+A(count,i=>G(line('M-22-12l4 4 7-8',teal,4)+fine(-4,-15,27,ink),0,18*i))
 const shelfSlots=(first,c)=>panel(-44,-33,88,66)+A(4,i=>panel(-38+i*20,-23,16,46,i===first?c:lav,2)+fine(-34+i*20,-15,8,ink))
 const bread=(s=1)=>G(P('M-29 34V-7C-60-54 60-54 29-7V34Z',gold,ink,4)+P('M-19 24V-10C-43-40 43-40 19-10V24Z','#fff1cd','none')+C(-9,-4,3,coral,'none')+C(9,12,3,coral,'none'),0,0,s)
 const basket=()=>P('M-32 3Q0-66 32 3','none',ink,6)+C(-18,-6,15,teal)+C(10,-7,19,coral)+C(29,-2,12,gold)+P('M-44-2L-30 35H30L44-2Z',gold,ink,4)+line('M-19 7L-14 25M0 7V25M19 7L14 25')
 const cake=()=>panel(-37,-7,74,40,gold,8)+fine(-34,14,68,white)+P('M-39 4V-8Q-40-25-22-24H24Q40-24 39-8V3Q31 12 23 2Q13-5 4 4Q-5 12-13 4Q-21-3-27 4Q-34 11-39 4Z',rose,ink,3)+line('M-44 36H44')+ring(0,-33,9,coral)
 const cookie=(x,y,s=1)=>G(ring(0,0,24,gold)+A(5,i=>C([1,12,5,-10,-9][i],[-13,0,12,5,-7][i],3,ink,'none')),x,y,s)
 const tree=()=>G(k.tree(0,0,.72,teal),0,24)
 const street=()=>P('M-44 35L-13-15H14L44 35Z',white,ink,3.5)+line('M0-6V4M0 17V29',gold,5)+G(tree(),-30,-15,.49)+G(tree(),31,-15,.5)
 const screw=()=>G(panel(-29,-32,58,15,blue,3)+P('M-13-16H13V20L0 41L-13 20Z',sky,ink,3.5)+line('M-17 0L17-10M-17 13L17 3M-14 24L17 15'),0,0,1,36)
 const flashlight=(a,c)=>G(P('M-6-10L33-24V24L-6 10Z',c,'none')+panel(-43,-10,32,20,pur,4)+P('M-17-12L0-21V21L-17 12Z',white,ink,3.5)+line('M36-27V27',ink,4),0,0,.95,a)
 // Keep the same cell boundaries in the illustration and the moving demo.
 let gridTime=null
 const cell=(i,count,art)=>gridTime==null?art:pop(gridTime+.07+.75*i/count,art)
 const grid=(cells,size=4)=>A(size*size,i=>{const u=84/size;return cell(i,size*size,R(i%size*u-42,Math.floor(i/size)*u-42,u,u,cells(i),1,ink,2.5))})
 const crossword=(dir,letter)=>grid(i=>[0,3,9,11,12].includes(i)?ink:dir&&(dir===1?[4,5,6,7]:[2,6,10,14]).includes(i)?gold:white)+(letter?T(10.5,-5,letter,17):'')
 const puzzle=mode=>grid(i=>mode!==2&&[5,6,9,10].includes(i)?(mode===1&&i===5?coral:white):[teal,blue,pur,gold][(i+Math.floor(i/4))%4])
 const quilt=(j)=>grid(i=>[white,hue(j),hue(j+1)][[0,1,2,1,2,1,2,1,0][(i+3*j)%9]],3)+A(3,i=>cell(i,9,line('M'+(-40+i*28)+' -40l24 24',white,2)))
 const plan=(a,b)=>panel(-43,-40,86,80,white,4)+A(4,i=>G(panel(-12,-9,24,18,i===a?coral:lav,3)+C(0,-13,4,teal,ink,2)+C(0,13,4,teal,ink,2),i%2?b:-22,i<2?-18:18,.95))
 const crates=()=>k.cube(-20,38,.48)+k.cube(20,38,.48)+k.cube(0,-1,.48)
 const shot=(v)=>A(4,i=>{const x=i%2*40-20,y=Math.floor(i/2)*40-20;return cell(i,4,ring(x,y,17,v[i]?mint:rose)+(v[i]?G(line('M-8 0l6 6 10-12',teal,5),x,y):G(line('M-6-6l12 12m0-12-12 12',coral,4),x,y)))})
 const cartons=(marks)=>A(5,i=>{
   const x=i<3?i*29-29:(i-3)*29-14,y=i<3?20:-19
   return cell(i,5,G(P('M-11 16V-8L-5-16H7L11-8V16Z','#ec634f',ink,3)+fine(-10,-8,20,white)+(marks?ring(0,6,5,gold):''),x,y))
 })
 const extras={
   timetable:()=>calendar([1,4],teal)+G(clock(110),26,21,.44),
   unknown:()=>G(card(),-8,-1,.92)+badge('?'),
   late:()=>clock(45)+badge('!',coral),
   ticket:()=>card()+G(screw(),23,14,.6),bike:()=>G(k.bike,-4,2,.72),
   spanner:()=>P('M-40 22L-7-9Q-15-40 17-41L7-26L21-14L37-28Q43 1 9 6L-22 39Q-39 44-40 22Z',blue,ink,4)+ring(-28,27,4),
   chart,hidden:()=>chart()+badge('?',gold,17,-12),revealed:()=>chart()+pin(26,-19,coral,.92),
   receipts:()=>G(card(mint),-10,-4,.8,-15)+G(receipt('$'),12,4,.91,12),
   sorted:()=>G(receipt('$'),-22,-8,.57)+G(receipt('$'),22,11,.57)+line('M-18 26H-4M8-25H20',teal,4),
   total:()=>receipt('$')+mark(28,20),minutes:()=>clip(),drafts:pack,winner:()=>card()+k.goldStar(22,17,.88),
   loaf:()=>P('M-43 12Q-43-29-7-29H13Q45-29 45 12Q45 29 24 29H-22Q-43 29-43 12Z',gold,ink,4)+line('M-11-27L-22-8M8-27L-2-8M27-24L18-7','#bd6624',6),
   thermo:()=>panel(-12,-42,24,68,white,12)+ring(0,25,18)+C(0,25,11,coral,'none')+line('M0-20V24',coral,9)+line('M19-29h10M19-12h6M19 4h10'),
   forecast:()=>line('M-39-37V34H42')+line('M-28 12Q-12-14 30-25',pur,5)+ring(-26,11,6,teal)+ring(-4,-9,6,teal)+ring(32,-26,8,gold),
   permit:()=>panel(-38,-40,76,80)+G(person(pur),-11,-12,.43)+fine(-25,18,36,pur)+mark(23,15,19),
   measure:()=>G(P('M-16-25L23-35V13H13V-17L-8-12V25H-16Z',ink)+C(-24,24,12,pur)+C(15,14,12,teal),0,0,1.08),
   melody:()=>A(5,i=>line('M-43 '+(-18+9*i)+'h86','#a799cd',2))+G(extras.measure(),-17,4,.56)+G(extras.measure(),20,-4,.55),
   concert:()=>G(extras.melody(),-2,-8,.9)+mark(19,24,18),
   seat:()=>seat(0,0),ticketSeat:()=>sign('D4',sun),seats,library:()=>shelf(true),
   masks:()=>G(P('M-23-25Q0-17 23-25V6Q0 45-23 6Z',pur,ink,3.5)+line('M-13-6h4M9-6h4M-7 11Q0 0 7 11',white),-18,-7,1,-20)+G(P('M-23-25Q0-17 23-25V6Q0 45-23 6Z',gold,ink,3.5)+line('M-13-6h4M9-6h4M-7 6Q0 17 7 6'),17,10,1,15),
   counter:()=>desk(teal),readers:()=>crowd(),short:()=>card(lav)+fine(-20,28,12,pur),
   phone:()=>panel(-27,-44,54,88,ink,9)+R(-21,-35,42,61,sky,5,'none')+C(0,35,4,white,'none')+G(reply(),10,-6,.53),
   reply:()=>reply(true),folder:()=>P('M-44 33V-31H-10L-1-20H44V33Z',gold,ink,4)+panel(-43,-11,86,45,sun,5)+fine(-31,1,30,coral),
   files:()=>G(extras.folder(),0,-11,.94)+G(extras.folder(),0,10,.94),
   compare:()=>G(pack(),-4,-6,.95)+k.lens(5,4,.61),
   memo:()=>card(sun),slots:()=>shelfSlots(0,pur),rotated:()=>shelfSlots(3,teal),
   techA:()=>person(blue,true),techB:()=>person(coral,true,'#b97448'),digest:()=>G(card(lav),0,0,.8),
   pageNo:()=>card()+badge('7',gold,24,18),checklist:()=>clip()+mark(24,21),queue:()=>crates()+G(clock(60),25,-23,.48),
   floorplan:()=>plan(0,22),tally:()=>panel(-42,-27,84,54)+line('M-24-15V15M-8-15V15M8-15V15M24-15V15M-32 13L31-13',pur,5),
   librarian:()=>person(pur)+badge('?'),pin:()=>pin(0,0,coral,1.8),rota:()=>calendar([0,2,3,5],teal),
   blank:()=>card()+panel(-24,-4,48,14,sun,3),tutor:()=>person(teal)+G(PI.icon('pen',0,0),24,19,.45),
   bars:()=>PI.icon('plot',0,0),basket,receipt:()=>receipt('$'),shelves:()=>shelf(),crewA:()=>crowd(blue,true),
   crewB:()=>crowd(teal,true),editors:()=>A(4,i=>G(person(hue(i)),i%2?21:-21,i>1?23:-18,.49)),
   binderA:()=>binder(pur,'A'),binderB:()=>binder(teal,'B'),clockA:()=>clock(150),clockB:()=>clock(210),
   angle:()=>clock(150,210)+P('M0 0L-12 20Q0 28 12 20Z',gold,ink,2),
   gateB:()=>sign('B7'),gateC:()=>sign('C2',mint),
   weather:()=>C(-13,-11,23,gold)+G(k.cloud,-40,19,1.18)+line('M-38 20H42',ink,3),
   deskA:()=>desk(blue),deskB:()=>desk(coral),deskC:()=>desk(teal),
   tabs:()=>card()+A(3,i=>panel(24,-27+i*21,19,15,hue(i),3)),flip:()=>pack()+G(k.arrow(0,0),4,18),
   replies:()=>G(reply(),-11,-13,.8)+G(reply(),15,10,.73),approved:()=>reply(true),
   privacy:()=>card()+PI.icon('lock',19,15,.57),contacts:()=>extras.phone()+mark(26,17),
   shots:()=>shot([true,false,false,true]),average:()=>panel(-43,-30,86,60)+line('M-33 0H33',pur,5)+A(4,i=>ring(i*16-24,[-12,14,10,-16][i],5,i===1||i===2?coral:teal)),
   hoop:()=>panel(-40,-37,80,50)+panel(-20,-25,40,28,peach)+line('M-25 5L-14 36H14L25 5M-19 6L4 36M19 6L-3 36')+line('M-30 4H30',coral,7)+ring(5,-15,15,coral),
   rough:()=>card()+cross(26,16),revised:()=>card()+mark(26,16,16),
   perfect:()=>shot([1,1,1,1]),misses:()=>shot([0,0,0,0]),mixed:()=>shot([1,0,1,0]),
   billLow:()=>receipt('−',coral)+cross(28,17),billHigh:()=>receipt('+',coral)+cross(28,17),
   scratch:()=>card()+PI.icon('pen',19,15,.58),picnic:()=>basket()+G(bread(),-17,-18,.58,-10),
   shore:()=>line('M0-27V34')+P('M-42-6Q-5-64 42-6Z',coral,ink,4)+P('M-17-6Q-5-60 17-6Z',white,ink,3)+line('M-34 34H36',gold,7),
   shelter:()=>line('M-31-2V34M31-2V34M-43 34H43')+P('M-43-4L0-39L43-4Z',teal,ink,4)+line('M-21 16H21M-15 17V34M15 17V34'),
   baskets:()=>G(basket(),-19,-9,.58)+G(basket(),17,10,.61),complaint:()=>reply()+badge('!',coral),
   departments:()=>line('M0-40V38M-16 40H16')+P('M-38-31H25L42-18L25-5H-38Z',gold,ink,3)+P('M39 2H-24L-41 15L-24 28H39Z',teal,ink,3),
   layout:()=>plan(0,6),shifted:()=>plan(0,21),fresh:()=>G(plan(2,20),0,0,.95,90),
   key:()=>clip()+mark(24,22,17),study:()=>PI.icon('book',0,0,.89)+mark(20,20,18),
   manual:()=>binder(lav,'?'),notes:()=>pack(),beam:()=>flashlight(20,white),tilted:()=>flashlight(-24,white),
   bright:()=>flashlight(-24,gold)+line('M33-28l6-8M40-17h6M40-5l6 4',ink,3),
   style:()=>panel(-40,-30,80,60,lav)+T(0,11,'Aa',34),coffee:()=>G(k.mug,-7,7,.64),
   listing:()=>card()+G(k.mug,17,12,.42),form:()=>clip(2),sticker:()=>clip(2)+G(panel(-18,-17,36,34,gold,2),18,18,1,10),
   marked:()=>clip(2)+G(PI.icon('pen',0,0),19,18,.56),dough:()=>C(-12,3,23,peach)+C(9,0,28,sun)+P('M-43-5Q-35 40 0 40Q35 40 43-5Z',teal,ink,4)+line('M-27 6Q-22 20-14 22',white,4),
   oven:()=>panel(-41,-41,82,82,blue)+panel(-33,-14,66,46,ink)+ring(-24,-27,6,gold)+ring(-5,-27,6,white)+fine(11,-30,21,white)+cookie(-13,13,.43)+cookie(12,13,.43),
   cookies:()=>cookie(-17,-11)+cookie(14,13),group:()=>A(6,i=>ring((i%3-1)*28,(i<3?-17:17),12,i<3?pur:teal)),
   screw,metal:()=>G(screw(),-11,-6,.89)+k.lens(9,7,.56),shelf:()=>shelf()+mark(21,14,18),
   parcel:()=>PI.icon('box',0,0)+G(panel(-10,-8,20,16,white,2)+fine(-5,-2,10,ink),-21,9,1,26),groceries:()=>basket()+badge('?',sun,23,-23),
   train:()=>panel(-35,-42,70,72,white,13)+panel(-26,-31,52,29,sky)+ring(-18,13,7,gold)+ring(18,13,7,gold)+line('M-19 30L-28 43M19 30L28 43M-24 38H24'),
   trees:()=>G(tree(),-17,2,.79)+G(tree(),14,-3,1.01),briefing:()=>pack()+PI.icon('network',15,13,.62),
   ramp:()=>P('M-39 29L36-22V29Z',gold,ink,4)+line('M-39 14L36-37M-39 14V28M36-37V-21'),
   reviewed:()=>G(card(),-7,-2,.96)+k.lens(4,2,.64),boat:()=>G(k.boat,0,9,.78),wave:()=>G(person(teal),-9,2,.89)+line('M26-18Q38-9 26 0M33-29Q53-11 33 9',pur,4),
   plaque:()=>panel(-42,-31,84,62,gold)+A(2,i=>fine(-25,-11+16*i,50,ink))+A(4,i=>C(i%2?34:-34,i<2?-22:22,3,ink,'none')),
   claims:()=>G(card(),-14,-6,.67,-12)+G(card(sun),15,10,.7,12),register:()=>binder(teal,'✓'),crates,
   pot:()=>R(-46,-9,92,12,ink)+panel(-35,-15,70,48,coral,14)+panel(-38,-20,76,10)+panel(-9,-28,18,9,gold)+line('M-19-31Q-24-36-18-44M18-31Q23-36 18-44'),
   egg:()=>ring(0,0,42)+ring(0,0,32,lav)+P('M-14-21Q10-37 17-16Q34-8 21 12Q12 31-12 22Q-33 9-19-5Z',white,ink,2)+C(1,-1,12,gold,'none'),
   recipe:()=>card()+G(extras.pot(),21,17,.47),cabinet:()=>panel(-37,-40,74,80,gold)+A(3,i=>panel(-31,-34+24*i,62,21,white,3)+fine(-9,-26+24*i,18,pur)),
   drawer:()=>P('M-41 4L-28-29H40V8L28 33Z',peach,ink,4)+panel(-41,3,69,30,gold)+fine(-16,14,21,ink)+line('M28 3L40-29'),
   toaster:()=>G(bread(),0,-17,.76)+panel(-40,-6,80,44,coral,11)+ring(21,17,8)+fine(-30,16,30,white)+line('M-26 38v4M26 38v4'),
   normal:()=>G(bread(),3,0,.88)+G(bread(),-4,0,.88),thin:()=>G(bread(),0,0,.79),flow:()=>PI.icon('network',0,0),invite:()=>panel(-41,-27,82,56,white)+line('M-41-27L0 6L41-27')+k.goldStar(0,3,.53),
   calendar:()=>calendar([4]),dinner:()=>G(person(pur),-20,-13,.56)+G(person(coral),20,-13,.56)+panel(-44,10,88,24,gold,9)+ring(0,8,11),
   fridge:()=>panel(-30,-43,60,86,mint)+line('M-29-10H30M-19-31V-21M-19 2V18'),
   whisk:()=>G(line('M0-39V0',pur,13)+P('M0-6Q-42 39 0 39Q42 39 0-6Z',white,ink,4)+line('M0-5Q-15 39 0 39Q15 39 0-5'),0,0,1,36),
   payment:()=>panel(-44,-28,88,56,teal)+R(-43,-18,86,14,ink,0,'none')+fine(-29,10,22,white),tax:()=>receipt('%',pur),
   recipes:()=>pack()+cookie(23,15,.68),taste:()=>G(person(gold),-6,-2,.92)+cookie(20,13,.75),finalists:()=>extras.cookies()+k.goldStar(20,-23,.78),
   toolbox:()=>panel(-18,-33,36,17)+panel(-43,-19,86,50,coral)+line('M-43-1H43')+panel(-9,-9,18,18,gold,2),
   cake,slice:()=>P('M-34 10L4-19L32-6V22L-34 34Z',gold,ink,4)+P('M-34 10L4-19L32-6L-34 10Z',rose,ink,4)+ring(4,-21,9,coral),street,rack:()=>A(4,i=>G(line('M-10 28V-8Q-10-32 10-13V28',ink,4),-30+20*i,1,.92))+line('M-42 30H42'),
   bracket:()=>P('M-28-35H-9V14H37V32H-28Z',blue,ink,4)+line('M-8-19L25 14',ink,5)+ring(-19,-24,3)+ring(25,23,3),
   sound:()=>A(7,i=>{const h=[6,17,31,23,41,16,9][i];return line('M'+(i*13-39)+' '+(-h)+'v'+(2*h),i%2?pur:teal,8)}),
   clues:()=>G(calendar([2],blue),-5,-5,.87)+k.lens(7,4,.58),rental:()=>receipt('R',blue),chosen:()=>receipt('R',blue)+mark(26,17,16),
   menu:()=>panel(-26,-43,52,86,ink)+fine(-17,-31,34,gold)+A(3,i=>fine(-14,-13+16*i,28,white)),
   prices:()=>panel(-45,-26,90,52)+line('M-45-8H45M-45 9H45M15-26V26',ink,2.5)+fine(-35,-20,36,teal)+fine(-35,-2,24,pur)+fine(-35,15,42,coral)+T(30,6,'$',16),
   price:()=>receipt('$',pur)+mark(26,21),cartons:()=>cartons(false),pointed:()=>cartons(true),verified:()=>cartons(true)+cell(5,6,badge('5',gold)),
   chat:()=>extras.replies()+k.lens(7,6,.53),table:()=>panel(-43,-21,86,15,gold,3)+line('M-29-4L24 34M29-4L-24 34',ink,6),
   country:()=>P('M-40-8L-29-35L-7-23L5-39L41-19L19 9L28 28L-10 41L-24 18L-42 13Z',teal,ink,4)+line('M-21-13L0 4L17-16',white,4)+pin(16,-22,gold,.75),
   guests:()=>crowd(pur),berries:()=>A(3,i=>G(ring(0,0,17,i===1?coral:pink)+line('M0-16Q-3-28 9-30',ink,3),[-22,2,24][i],[18,-5,17][i])),
   policy:()=>binder(lav,'$'),inbox:()=>G(extras.receipts(),0,-7,.85)+panel(-41,5,82,35,blue)+fine(-21,17,42,white),
   second:()=>G(extras.train(),-7,0,.91)+badge('2'),dates:()=>calendar([0,2,3]),fixed:()=>calendar([3],teal)+mark(28,21,17),
   wordA:()=>crossword(1,'T'),wordB:()=>crossword(2,'A'),crossword:()=>crossword(0),
   border:()=>puzzle(0),loose:()=>puzzle(1),jigsaw:()=>puzzle(2),
   chess:()=>grid(i=>(i+Math.floor(i/4))%2?lav:ink),queen:()=>P('M-30 17L-39-24L-15-5L0-37L16-5L39-24L28 17Z',gold,ink,4)+panel(-32,20,64,14,gold,4),
   recount:()=>G(crates(),0,-8,.82)+line('M36 36H-35l8-8M-35 36l8 8',pur,4),
   billDown:()=>receipt('↓',coral),billUp:()=>receipt('↑',teal),spice:()=>panel(-25,-23,50,61,coral)+panel(-27,-38,54,16,gold)+panel(-25,-7,50,30),
   scale:()=>panel(-40,10,80,29,teal)+ring(0,-4,33)+line('M0-3L17-19',pur,5)+ring(0,-3,4,gold),
   rounded:()=>G(extras.scale(),0,0,.94)+mark(23,19,18),tray:()=>extras.drawer()+badge('7',gold,21,-10),
   forum:()=>extras.replies(),broom:()=>G(line('M0-41V12',ink,7)+P('M-13 0H13L26 33H-26Z',gold,ink,4)+line('M-7 19L-10 32M8 19L10 32'),0,0,1,32),
   advice:()=>reply(true),exams:()=>pack(),grade:()=>clip()+badge('A'),reports:()=>PI.icon('plot',0,0)+mark(26,22),
   options:()=>G(extras.sound(),-14,-10,.69)+badge('?'),car:()=>P('M-43 19V-6L-24-11L-12-29H16L30-9L42-3V19Z',coral,ink,4)+P('M-14-11L-8-23H11L20-11Z',white,'none')+ring(-22,21,12)+ring(23,21,12),
   steps:()=>clip()+badge('3',gold),jar:()=>panel(-28,-30,56,66,mint,12)+panel(-28,-38,56,14,gold)+mark(0,4,17),
   quiltA:()=>quilt(0),quiltB:()=>quilt(1),quiltC:()=>quilt(2)
 }
 const outside=['island','street','rail','park'].includes(layout)
 const art=(i,x,y,s=1,a=0)=>G(extras[props[i]]?.()||PI.icon(props[i],0,0),x,y,s,a)
 const label=(i,x,y,w=122)=>T(x,y,PI.escape(labels[i]),Math.min(22,Math.floor(w/Array.from(labels[i]).reduce((v,c)=>v+(/[MW]/.test(c)?.99:/[itrlIj., ]/.test(c)?.34:/[A-Z]/.test(c)?.77:.61),0))),ink)
 const shadow=(x,y,r)=>'<ellipse cx="'+x+'" cy="'+y+'" rx="'+r+'" ry="6" fill="#36306422"/>'
 const arrow=(x,y,x2,y2,c=ink)=>line('M'+x+' '+y+'L'+x2+' '+y2,c,3.5)+G(line('M-8-8L0 0L-8 8',c,3.5),x2,y2,1,Math.atan2(y2-y,x2-x)*180/Math.PI)
 const ray=(i,d,c=ink)=>trace(1.6*i+.27,.53,line(d,c,3.6))
 const arrive=(i,items,dx=0,dy=5)=>pop(i*1.6+.1,move(i*1.6+.1,.5,dx,dy,G(items,-dx,-dy)))
 const sparkle=(x,y,c)=>star(x,y,c,1.18)+star(x+19,y-11,white,.72)
 const dash=d=>'<g stroke-dasharray="6 9">'+line(d,'#8378bd',3)+'</g>'
 // Begin at the centre. Make space for new information only as it arrives.
 const from=(t,dx,dy,art)=>move(t,.38,-dx,-dy,G(art,dx,dy))
 const row=(i,art)=>i===2?art:from(3.2,72,0,i===1?art:from(1.6,73,0,art))
 // New locations share a horizon, while desks and counters keep the task
 // materials in the foreground.
 function scene(type){
   if(outside){
     const ground=P('M0 138Q105 86 204 133Q344 93 440 128V200H0Z','#b7e4d3','none')
     const skyArt=(n===31?'':C(146,32,21,gold,'none'))+G(k.cloud,14,48,.72)+G(k.cloud,type==='park'?239:328,47,.64)
     if(type==='street')return skyArt+ground+R(0,151,440,49,'#adaed5',0,'none')+A(6,i=>fine(19+i*73,175,38,white))
     if(type==='rail')return skyArt+ground+R(0,152,440,48,'#c3bfe8',0,'none')+A(13,i=>line('M'+(14+i*34)+' 165l-8 28','#8879b3',6))+line('M0 170H440M0 188H440',ink,4)
     if(type==='island'||n===60)return skyArt+R(0,130,440,70,'#a7d9f4',0,'none')+A(5,i=>G(line('M0 0q9 9 18 0q9 9 18 0',white),21+87*i,164+12*(i%2)))
     return skyArt+ground+P('M0 177Q150 139 253 177Q316 187 440 159V200H0Z','#8dd1af','none')+A(3,i=>G(line('M-5 0l-4-5M-1 0l3-7','#438569',3),40+111*i,178+i*2))
   }
   if(type==='bake')return R(0,143,440,57,'#fee1c3',0,'none')+A(11,i=>R(i*40,143,20,57,'#ff916944',0,'none'))+R(0,163,440,18,'#ff916944',0,'none')+line('M0 143H440','#e0ac8d',3)
   if(type==='desk')return G(R(-216,-85,432,170,'#fffefa88',14,'none')+A(9,i=>line('M-215 '+(-62+16*i)+'h430','#3b54951a',2))+line('M-187-85V85','#b151742e',3),220,100,.96,n%2?3:-3)
   if(type==='bench')return R(0,145,440,55,'#a99fdf55',0,'none')+line('M0 145H440M0 167H440','#32274a45',3)+A(5,i=>ring(28+96*i,156,3,white))
   if(type==='music')return A(5,i=>line('M0 '+(65+i*16)+'Q155 '+(117+i*16)+' 440 '+(49+i*16),'#342b5939',3))
   if(type==='grid')return G(R(-197,-72,394,144,'#fffefa88',13,'none')+A(8,i=>C(-171+49*i,-70,6,white,'none')),220,102,1,-2)
   if(type==='find')return C(218,99,83,'#fffefa99','none')+dash('M95 100Q202-37 347 95')
   return ''
 }
 let poster=scene(layout),preview=''
 if(['fork','park','join'].includes(layout)){
   const join=layout==='join',main=join?2:0,sides=join?[0,1]:[1,2],x=join?310:130,X=join?100:340
   if(!outside){
     poster+=sparkle(218,32,white)+star(222,168,hue(1),.82)+star(join?393:47,50,hue(0),.8)
     if(n%3===1)poster+=C(x,99,86,'#ffffff66','none')
     if(n%3===0)poster+=G(R(-80,-79,160,158,'#fffefa8c',22,'none'),x,100,1,join?-8:8)
   }
   const hubX=join?333:103
   let stack=''
   for(const [j,i] of sides.entries()){
     const y=j?149:51,yy=j?109:39,dir=join?1:-1
     poster+=join?arrow(150,y,221,100+(j?14:-14)):arrow(219,100+(j?14:-14),290,y)
     poster+=shadow(X,y+41,39)+art(i,X,y,.9)
     // On a join, draw both paths *toward* the answer. On a fork,
     // grow the paths separately as each option is introduced.
     const path=join?'M198 '+yy+'H210Q222 '+yy+' 222 '+(yy-10*(j?1:-1))+'V73H261l-9-9m9 9-9 9':
       'M166 73H208Q218 73 218 '+(j?83:63)+'V'+yy+'H242l-8-8m8 8-8 8'
     preview+=ray(join?2:i,path)
     let item=arrive(i,art(i,join?48:392,yy,.67),dir*6,0)+pop(i*1.6+.37,label(i,join?137:303,yy+7,100))
     if(n===30){
       // Faint hands preserve the original time on both faces. Each
       // highlighted sweep covers exactly four hours.
       item+=show(i+1,G(line('M0 0L10-17','#ac9ce3',2.5)+trace(i*1.6+.5,.71,line('M10-17A20 20 0 0 1 10 17',coral,3)),48,yy,.8,60*i))
     }
     stack+=join&&i===0?from(1.6,0,35,item):item
   }
   preview+=join?from(3.2,118,0,stack):stack
   poster+=shadow(x,173,70)+art(main,x,100,1.54)
   const hero=arrive(main,art(main,hubX,61,1.08))+pop(main*1.6+.32,label(main,hubX,135,161))
   preview+=join?hero:from(1.6,117,0,hero)
 }else{
   const loop=layout==='loop',gridLayout=layout==='grid',find=layout==='find',desk=layout==='desk'
   const xs=[75,220,365],ys=loop?[117,67,117]:gridLayout?[104,100,96]:find?[128,95,128]:desk?[92,110,94]:[109,96,109]
   const sizes=gridLayout?[1.16,1.16,1.16]:loop?[.96,1.11,.96]:find?[.96,1.52,.96]:desk?[1.06,1.11,1.07]:[1,1.34,1]
   if(!outside)poster+=sparkle(25,34,hue(0))+star(413,25,white,1.2)+C(392,34,4,hue(1),'none')
   if(loop){
     poster+=line('M328 164Q220 214 112 164l5 12M112 164l14-2',pur)+C(220,189,5,gold,ink,2)
     preview+=ray(2,'M319 92Q220 119 121 92l7 10M121 92l11-5',pur)
   }else if(layout==='call')poster+=dash('M79 98Q222-39 357 98')+line('M194 22q26-14 52 0M204 33q16-9 32 0',pur,4)
   else if(!outside&&layout!=='bench'&&layout!=='bake')poster+=star(395,178,hue(2),.85)+star(43,171,white,.89)
   for(let i=0;i<3;i++){
     const x=xs[i],y=ys[i],s=sizes[i],tilt=[0,-7,7][(n+i)%3]
     if(i&&!gridLayout){
       if(loop)poster+=arrow(x-93,i===1?88:79,x-62,i===1?70:100)
       else if(desk)poster+=arrow(x-82,100,x-63,100)
     }
     poster+=shadow(x,y+s*42,41*s)+art(i,x,y,s,desk?tilt:0)
     const size=loop?.82:find&&i!==1?.81:.96
     let panelArt=''
     if(i&&!gridLayout){
       const left=x-93,direction='M'+left+' 60h39l-9-9m9 9-9 9'
       panelArt+=ray(i,direction)
       const packet=n===32?G(card(),left,60,.23):ring(left,60,5,hue(i))
       panelArt+='<g class="cue beat" style="--at:'+(1.6*i+.27)+'s;--span:.66s">'+move(1.6*i+.27,.63,33,0,packet)+'</g>'
     }
     if(gridLayout){
       // A stitched panel, a puzzle, a set of drills or five cartons.
       // Reveal each cell individually in its original place.
       gridTime=i*1.6
       panelArt+=art(i,x,58,size)
       gridTime=null
     }else panelArt+=arrive(i,art(i,x,58,size),outside?10:0,outside?0:5)
     if(find)panelArt+=step(i+1,G(ray(i,'M-48-28V-46H-28M28-46H48V-28M48 28V46H28M-28 46H-48V28',pur),x,58,1))
     panelArt+=pop(1.6*i+.34,label(i,x,135))
     preview+=row(i,panelArt)
   }
 }
 return {poster,preview,background:outside?sky:paper}
}
