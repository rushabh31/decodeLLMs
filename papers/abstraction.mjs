export default {
  id: "abstraction",
  title: "Fairness and Abstraction in Sociotechnical Systems",
  authors: "Andrew D. Selbst et al.",
  source: "https://sorelle.friedler.net/papers/sts_fat2019.pdf",
  year: 2018,
  intro: "The library dashboard reports eight room bookings. Count how many people actually enter the rooms and the two booking routes can look quite different. This paper asks why the difference matters to a fairness review.",
  sections: [
{
  heading: "Where should the review stop?",
  text: "Look first at the rule that gives out eight bookings. Then widen your view. Who could send in a request? Who saw the confirmation in time? Who could get to the room? The rule is one part of a larger set of procedures. A **framing trap** happens when a fairness check draws its boundary so tightly that it misses a step that can change who gets to use the room.",
  figure: {
  label: "Boundary of the review",
  min: 1,
  max: 3,
  step: 1,
  value: 1,
  h: 211,
  alt: "A movable boundary expands from the booking rule to applications and the practical use of awarded rooms.",
  note: "Invented library workflow. The boundary changes which stages enter the review.",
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
  readout: v=>["Review the rule’s own assignments.","Add access to the request process.","Trace people, scheduling and the actual outcome."][v-1]
},
  after: "An equal split of awards can be real while the people who receive them encounter very different conditions."
},
{
  heading: "What happened to the eight awards?",
  text: "Both routes start with four awards. Three of the four people who booked online reach the room, so that route shows 75% follow-through. One of the four who booked at the desk reaches the room, or 25%. These counts tell us where to start asking questions. To identify the cause, check details such as whether people could confirm, when the building opened and whether the room was accessible.",
  figure: {
  label: "Stage being counted",
  min: 1,
  max: 2,
  step: 1,
  value: 1,
  h: 211,
  alt: "The two routes have the same number of room awards and different numbers of completed visits.",
  note: "Invented aggregate counts. Each route’s denominator stays at four awards.",
  draw: (v,g)=>{
 const {text,rect,circle}=g;
 const values=v===1?[4,4]:[3,1];
 let art=text(320,30,v===1?'Room awards':'Completed visits',24,'#202238',700);
 for(const [i,name] of ['Web requests','Desk requests'].entries()){
  const y=58+i*57;
  art+=text(171,y+27,name,22,'#202238',650,'end');
  for(let j=0;j<4;j++){
   const x=198+j*88, on=j<values[i];
   art+=rect(x,y,73,39,on?'#c8f2e6':'#eee8ff',7);
   if(on)art+=circle(x+36,y+19,7,'#00796e');
  }
  art+=text(620,y+27,values[i]+' of 4',24,'#235cb4',700,'end');
 }
 return art+text(320,194,v===1?'The rule awards four slots through each route':'Completed visits differ by route',22,'#202238',700);

},
  readout: v=>v===1?"Both routes receive four awards.":"Three web-route visits and one desk-route visit are completed."
},
  after: "Those counts locate a stage to investigate. The bars alone do not say why any individual visit failed."
},
{
  heading: "Does a 48-hour rule travel between branches?",
  text: "Both branches send notices on Friday and close confirmations 48 hours later. One opens on Saturday and Sunday, and another stays closed all weekend. A patron who must confirm in person can use Saturday at the first branch. At the second branch, the Monday opening comes too late. The **portability trap** lies in importing the rule while ignoring what the branch schedule changes.",
  figure: {
  label: "Branch policy",
  min: 1,
  max: 2,
  step: 1,
  value: 1,
  h: 211,
  alt: "The same 48-hour confirmation rule meets two different opening schedules.",
  note: "Invented branch opening windows and deadlines. Both start the clock at the same time.",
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
  readout: v=>v===1?"The branch is open between notice and deadline.":"A weekend closure can remove the in-person chance to confirm."
},
  after: "Compare usable in-person hours alongside elapsed time when reviewing either branch."
},
{
  heading: "Which value does a metric represent?",
  text: "For equal awards, compare the allocation counts. For actual access, follow whether people could enter the room when needed. For contestability, measure whether a dispute could be resolved before the booking expired. The **formalism trap** treats a precise measure as the complete value the institution is trying to protect.\nPick a goal and name what evidence would count if a patron wanted to challenge the library’s claim.",
  figure: {
  label: "What the library values",
  min: 1,
  max: 3,
  step: 1,
  value: 1,
  h: 162,
  alt: "Compare three fairness goals and the different observations needed to support them.",
  note: "Invented fairness objectives based on §2.3. The records needed for each can differ.",
  draw: (v,g)=>{
  const {text,rect,line,circle}=g;
  const heads=[
"Equal awards",
"Usable access",
"Contestability"
], rows=[
[
[
"Measure",
"Four awards through each route"
],
[
"Ask",
"Were applications reachable?"
]
],
[
[
"Measure",
"Completed visits"
],
[
"Ask",
"Did schedules permit entry?"
]
],
[
[
"Measure",
"Corrections heard in time"
],
[
"Ask",
"Who can reconsider a decision?"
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
"Measure",
"Four awards through each route"
],
[
"Ask",
"Were applications reachable?"
]
],
[
[
"Measure",
"Completed visits"
],
[
"Ask",
"Did schedules permit entry?"
]
],
[
[
"Measure",
"Corrections heard in time"
],
[
"Ask",
"Who can reconsider a decision?"
]
]
][v-1].map(([a,b])=>a+" — "+b).join(". ")
},
  aside: {
  title: "What does a fairness test apply to?",
  body: "Identify the actor, decision, people affected, time period, denominator and available remedy. Invitations, entries and appeals measure different events.",
  ref: "§2.1 and §2.3"
}
},
{
  heading: "How could patrons change how they book?",
  text: "Suppose the allocation begins favoring frequent reservers. A patron may then hold a slot before knowing whether they can attend. Empty rooms can increase while the same number of awards appears on the dashboard. **Ripple effects** include the changes in behavior and institutional relationships a new system can prompt.\nA coincidental fall in demand could also leave more rooms empty. Look at reservations, cancellations and entry times to distinguish the explanations.",
  figure: {
  label: "Unused awards per week",
  min: 0,
  max: 4,
  step: 1,
  value: 2,
  h: 211,
  alt: "As speculative reservations rise, a dashboard still counts all awards while the number of occupied slots falls.",
  note: "Invented weekly response to a repeat-booking rule. Eight slots are awarded in every view.",
  draw: (v,g)=>{
 const {text,rect}=g;
 let art=text(18,33,'Eight room awards',24,'#202238',700,'start');
 for(let i=0;i<8;i++){
  const x=19+i*76, unused=i>=8-v;
  art+=rect(x,55,65,56,unused?'#ffdeeb':'#c8f2e6',7)+text(x+32,91,unused?'Idle':'Used',19,unused?'#ba3863':'#00796e',700);
 }
 return art+text(320,174,(8-v)+' slots used · '+v+' slots idle',25,'#202238',700);

},
  readout: v=>8-v+" of 8 awarded slots are actually used. The dashboard still records eight awards."
}
},
{
  heading: "Which intervention reaches the barrier?",
  text: "If people miss confirmations, the library can extend hours or accept a phone call. A lottery addresses competition among eligible requests. A model can change the allocation ranking while leaving the confirmation bottleneck in place. **Solutionism** skips asking whether the technical intervention serves the desired social outcome.\nThe paper draws on Science and Technology Studies and pretrial decision examples to propose examining the institution around a technical system.",
  figure: {
  label: "Option under review",
  min: 1,
  max: 3,
  step: 1,
  value: 1,
  h: 218,
  alt: "Compare service changes before proposing a new scoring model.",
  note: "Invented interventions. Compare what each one would change between applying for a room and using it.",
  draw: (v,g)=>{
  const {text,rect,circle,line}=g;
  const heads=["Extend hours", "Add a route", "Use a lottery"], captions=["Give more people a chance to confirm", "Let staff take corrections by phone", "Choose among comparable requests by chance"];
  const n=heads.length, left=100, cell=(640-2*left)/(n-1);
  let art=line(left,101,640-left,101,'#e6ddff',6)+line(left,101,left+(v-1)*cell,101,'#6141c8',6);
  for(let i=0;i<n;i++){
    const x=left+i*cell, color=i+1<=v?'#6141c8':'#a8a2b6';
    art+=text(x,43,heads[i],21,'#202238',700)+circle(x,101,19,i+1<=v?'#e6ddff':'#f4f1f8',color,3);
    if(i+1===v)art+=circle(x,101,8,color);
  }
  return art+rect(25,149,590,47,'#dceaff',8)+text(320,180,captions[v-1],21,'#235cb4',700);

},
  readout: v=>["Give more people a chance to confirm", "Let staff take corrections by phone", "Choose among comparable requests by chance"][v-1]
}
}
],
  takeaway: "Check who can use the library room as well as who gets a booking. That can mean looking at branches’ hours, how people confirm, and what staff do after a booking expires.",
  check: {
  question: "Two branches give equal invitations, but one closes its phone confirmation route. How would you decide whether that change affected access?",
  answer: "Compare invitation, confirmation and visit records at both branches. Track who used the phone and which other options remain available. A gap after an equal invitation result points to a problem that an allocation-only review would miss."
}
};
