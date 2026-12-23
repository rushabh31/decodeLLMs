export default [
{
  label: "Boundary of the review",
  min: 1,
  max: 3,
  step: 1,
  value: 1,
  h: 211,
  alt: "A movable boundary expands from the booking rule to applications and the practical use of awarded rooms.",
  note: "Invented inquiry after §2.1. Follow how each wider frame adds evidence, from the rule’s recorded decision to the applicant and their eventual room access.",
  draw: (v,g)=>{
 const {text,rect,flow}=g;
 const starts=[22,231,440],labels=['Applications','Booking rule','Use the room'];
 let art='';
 for(const [i,x] of starts.entries()){
  art+=rect(x,57,176,63,i===1?'#e6ddff':'#dceaff',8)+text(x+88,96,labels[i],23,i===1?'#6141c8':'#235cb4',700);
  if(i<2)art+=flow(x+178,88,x+207,88,'#6141c8',2);
 }
 const a=[223,14,14][v-1],w=[192,401,610][v-1];
 return art+rect(a,41,w,95,'none',8,'#6141c8',3)
  +text(320,179,['Check the allocation','Include who can apply','Include who can use a slot'][v-1],24,'#202238',700);

},
  readout: v=>["Review the rule’s own assignments.","Add access to the request process.","Trace people, scheduling and the actual outcome."][v-1],
  section: 1,
  refs: [

]
},
{
  label: "Branch policy",
  min: 1,
  max: 2,
  step: 1,
  value: 1,
  h: 211,
  alt: "The same 48-hour confirmation rule meets two different opening schedules.",
  note: "Invented branch schedules. The notice and elapsed deadline are identical, and the usable days to confirm in person differ.",
  draw: (v,g)=>{
 const {text,rect,line,circle}=g;
 const open=v===1?[1,1,1,1]:[1,0,0,1];
 let art=text(320,29,v===1?'Branch A · opens daily':'Branch B · weekend desk closed',24,'#202238',700);
 for(const [i,lab] of ['Fri','Sat','Sun','Mon'].entries()){
  const x=23+i*150,live=open[i];
  art+=rect(x,60,143,64,live?'#c8f2e6':'#f6edf4',7)+text(x+71,101,lab,25,live?'#00796e':'#ba3863',700);
 }
 return art+line(57,151,395,151,'#6141c8',3)+circle(57,151,6,'#6141c8')+circle(395,151,6,'#6141c8')
  +text(48,191,'Notice',21,'#6141c8',700,'start')+text(395,191,'48h deadline',21,'#6141c8',700);

},
  readout: v=>v===1?"The branch is open between notice and deadline.":"A weekend closure can remove the in-person chance to confirm.",
  section: 2,
  refs: [

]
},
{
  label: "Stakeholder question",
  min: 1,
  max: 3,
  step: 1,
  value: 1,
  h: 162,
  alt: "Stakeholders in the same booking system ask different questions about fairness.",
  note: "Invented questions following §3.3. Switch viewpoints to see which records are needed to measure each value.",
  draw: (v,g)=>{
  const {text,rect,line,circle}=g;
  const heads=[
"Desk staff",
"Room users",
"Library board"
], rows=[
[
[
"Goal",
"Fewer processing delays"
],
[
"Evidence",
"Time to review an award"
]
],
[
[
"Goal",
"Access and correction"
],
[
"Evidence",
"Successful entry and appeals"
]
],
[
[
"Goal",
"Practical service coverage"
],
[
"Evidence",
"Both measures and their limits"
]
]
];
  const colors=['#235cb4','#6141c8','#00796e','#ba3863'], bg=['#dceaff','#e6ddff','#c8f2e6','#ffdeeb'];
  let art=text(320,30,heads[v-1],24,'#202238',700);
  const y=62+rows[v-1].length*46;
  art+=line(249,y,391,y,'#e6ddff',3);
  for(let i=0;i<heads.length;i++)art+=circle(249+i*142/(heads.length-1),y,5,i+1===v?'#6141c8':'#e6ddff','#6141c8',1.5);
  for(const [i,[left,right]] of rows[v-1].entries()){
    const y=53+i*46;
    art+=text(210,y+25,left,21,'#202238',650,'end')+rect(230,y,384,36,bg[i],6)+text(422,y+25,right,22,colors[i],700);
  }
  return art;

},
  readout: v=>[
[
[
"Goal",
"Fewer processing delays"
],
[
"Evidence",
"Time to review an award"
]
],
[
[
"Goal",
"Access and correction"
],
[
"Evidence",
"Successful entry and appeals"
]
],
[
[
"Goal",
"Practical service coverage"
],
[
"Evidence",
"Both measures and their limits"
]
]
][v-1].map(([a,b])=>a+" — "+b).join(". ")+ ".",
  section: 3,
  refs: [

]
},
{
  label: "Unused awards per week",
  min: 0,
  max: 4,
  step: 1,
  value: 2,
  h: 211,
  alt: "As speculative reservations rise, a dashboard still counts all awards while the number of occupied slots falls.",
  note: "Fictional pilot of repeat-booking priority. All settings make eight awards. Completed visits can move even while that total stays fixed.",
  draw: (v,g)=>{
 const {text,rect}=g;
 let art=text(18,33,'Eight room awards',24,'#202238',700,'start');
 for(let i=0;i<8;i++){
  const x=19+i*76, unused=i>=8-v;
  art+=rect(x,55,65,56,unused?'#ffdeeb':'#c8f2e6',7)+text(x+32,91,unused?'Idle':'Used',19,unused?'#ba3863':'#00796e',700);
 }
 return art+text(320,174,(8-v)+' slots used · '+v+' slots idle',25,'#202238',700);

},
  readout: v=>8-v+" of 8 awarded slots are actually used. The dashboard still records eight awards.",
  section: 4,
  refs: [

]
},
{
  label: "Decide what to test",
  min: 1,
  max: 3,
  step: 1,
  value: 1,
  h: 218,
  alt: "Decision process examines the goal, alternative interventions and the evidence needed.",
  note: "Schematic §3.5 inquiry. Start with a stage contributing to lost access and compare how the offered options change it.",
  draw: (v,g)=>{
  const {text,rect,circle,line}=g;
  const heads=["Social goal", "Alternatives", "Evaluation"], captions=["Improve usable access to rooms", "Compare new hours and allocation changes", "Measure entry, corrections and burden"];
  const n=heads.length, left=100, cell=(640-2*left)/(n-1);
  let art=line(left,101,640-left,101,'#e6ddff',6)+line(left,101,left+(v-1)*cell,101,'#6141c8',6);
  for(let i=0;i<n;i++){
    const x=left+i*cell, color=i+1<=v?'#6141c8':'#a8a2b6';
    art+=text(x,43,heads[i],21,'#202238',700)+circle(x,101,19,i+1<=v?'#e6ddff':'#f4f1f8',color,3);
    if(i+1===v)art+=circle(x,101,8,color);
  }
  return art+rect(25,149,590,47,'#dceaff',8)+text(320,180,captions[v-1],21,'#235cb4',700);

},
  readout: v=>["Improve usable access to rooms", "Compare new hours and allocation changes", "Measure entry, corrections and burden"][v-1],
  section: 5,
  refs: [

]
},
{
  label: "When staff review an appeal",
  min: 1,
  max: 3,
  step: 1,
  value: 2,
  h: 238,
  alt: "A review arrives before or after a booked slot. Only an on-time correction can restore access to that event.",
  note: "Fictional library procedure. Both cases use the same initial allocation rule and denial count. Contestability depends on process and timing as well as on a readable reason.",
  draw: (v,g)=>{

  const {text,line,circle,rect}=g;
  const x=[170,325,550][v-1], before=v<3;
  let art=text(320,27,'One booking denial under review',24,'#202238',700)+line(57,105,599,105,'#d3c5f0',5)
    +line(440,75,440,158,'#235cb4',2.5)+text(440,66,'Reserved time',22,'#235cb4',700);
  art+=line(57,105,x,105,before?'#00796e':'#ba3863',6)
    +circle(57,105,12,'#6141c8')+circle(x,105,15,before?'#00796e':'#ba3863');
  return art+text(57,147,'Denied',21,'#6141c8',700)+text(x,183,'Review',21,before?'#00796e':'#ba3863',700)
    +text(320,218,before?'An on-time correction can reopen the slot':'A later review comes after the slot',21,'#202238',700);

},
  readout: v=>v<3?"The process still gives staff time to reconsider the denial before the room is needed.":"Resolving the dispute later cannot restore access to the original time slot.",
  section: 3,
  refs: [

]
}
];
