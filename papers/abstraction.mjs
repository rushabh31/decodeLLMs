export default {
  id: "abstraction",
  title: "Fairness and Abstraction in Sociotechnical Systems",
  authors: "Andrew D. Selbst et al.",
  source: "https://sorelle.friedler.net/papers/sts_fat2019.pdf",
  year: 2018,
  intro: "A library’s new booking rule awards the same number of rooms through two routes. Why might the resulting access still be unequal, and what should the library examine?",
  sections: [
{
  heading: "What counts as part of the system?",
  text: "A library proposes software to allocate eight room slots. A narrow review might ask whether the software awards the same number to web and desk applicants. The people who use the service also have to reach a request channel, confirm a slot and enter the building. Move the boundary and see which events become part of the review.\nStart at the center of the diagram. You could verify the rule without knowing how anyone submitted a request. Widen the boundary once and the application stage comes into view. Widen it again and the question changes from “was a slot awarded?” to “could the borrower get into the room?” Each step changes the evidence a reviewer would need.",
  figure: {
  label: "Boundary of the review",
  min: 1,
  max: 3,
  step: 1,
  value: 1,
  h: 211,
  alt: "A movable boundary expands from the booking rule to applications and the practical use of awarded rooms.",
  note: "Fictional library process. An equal allocation is measured inside one boundary, while access depends on stages outside it.",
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
  after: "The paper calls it a **framing trap** when the technical boundary excludes parts of the social process that matter to the outcome."
},
{
  heading: "Follow four awards past the dashboard",
  text: "The booking rule gives four slots to requests made online and four to requests made at the desk. Both routes look even on the dashboard. In this fictional week, three visits follow web requests and one follows desk requests. Confirmation and building hours can create a new barrier after the award.\nOf four awards, three web-route recipients make a visit, giving 3 ÷ 4 = 75%. The desk route converts 1 ÷ 4 = 25% of awards to visits. Move the control and count which dots disappear. The observed gap tells us where to investigate next. The animation does not reveal how the missed visits happened.",
  figure: {
  label: "Stage being counted",
  min: 1,
  max: 2,
  step: 1,
  value: 1,
  h: 211,
  alt: "Equal numbers of room awards yield different attendance counts after a later access barrier.",
  note: "Fictional aggregate counts. “Web” and “Desk” refer to request routes. The denominator stays four awards per route.",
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
 return art+text(320,194,v===1?'The rule awards four slots through each route':'The later step changes who can use a slot',22,'#202238',700);

},
  readout: v=>v===1?"Both routes receive four awards.":"Three web-route visits and one desk-route visit are completed."
},
  after: "Equal awards answer one question. Actual room access requires additional evidence about the process that produced and followed those awards."
},
{
  heading: "Take the same rule to another branch",
  text: "Both branches give 48 hours to confirm a Friday notice. One desk opens every day. The other closes Saturday and Sunday. A booking policy that seemed routine in the first branch now makes a different demand on someone who needs to confirm in person. This is the **portability trap**.\nFollow the line from Friday’s notice to Sunday’s deadline. At the daily branch, a patron can ask a question on Saturday and still confirm in time. At the closed branch, turning up Monday is already too late. Checking the written duration alone misses how many usable hours a person actually had.",
  figure: {
  label: "Branch policy",
  min: 1,
  max: 2,
  step: 1,
  value: 1,
  h: 211,
  alt: "The same 48-hour confirmation rule meets two different opening schedules.",
  note: "Fictional policy and opening windows. Both branches issue notices at the same time.",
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
  after: "The software and rule stayed fixed. The institutional schedule changed what the rule meant in practice."
},
{
  heading: "Give fairness more than one test",
  text: "Counting awards captures a narrow idea of even allocation. People who need an accessible room or a way to correct a cancellation could care about timely entry or contestability. **Formalism** becomes a trap when one precise rule is treated as the full value everyone is trying to protect.\nPick an objective and name the evidence that would let a patron challenge the claim. For equal awards, inspect allocation records. For access, trace who completed a visit. For appeals, count how many disputed reservations were resolved before their slots passed. Good results on one measure leave the other questions open.",
  figure: {
  label: "What the library values",
  min: 1,
  max: 3,
  step: 1,
  value: 1,
  h: 162,
  alt: "Compare three fairness goals and the different observations needed to support them.",
  note: "Fictional reasoning exercise based on §2.3. These measures could be examined together.",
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
][v-1].map(([a,b])=>a+" — "+b).join(". ")+ "."
},
  aside: {
  title: "What does a fairness test apply to?",
  body: "Specify the actor, decision, people affected, time period and available remedy. An award rate and an entry rate have different denominators and events.",
  ref: "§2.1 and §2.3"
}
},
{
  heading: "Watch behavior after the rule arrives",
  text: "Suppose a rule rewards frequent reservations. People may reserve a slot even when they are unsure they can come. Reported awards stay the same, but empty rooms rise. The paper calls such changes in behavior or institutional power a **ripple effect**. Observe use after launch rather than assuming the old records describe the new process.\nMove from the earlier setting to the later one and inspect how many awarded rooms stand empty. The result could reflect people trying to preserve future access under the reward rule. It could also reflect a change in demand or scheduling. Records of when reservations were made, released, and used would help distinguish those accounts.",
  figure: {
  label: "Unused awards per week",
  min: 0,
  max: 4,
  step: 1,
  value: 2,
  h: 211,
  alt: "As speculative reservations rise, a dashboard still counts all awards while the number of occupied slots falls.",
  note: "Fictional response to a new rule that rewards repeat bookings. The system awards eight slots in every setting.",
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
  heading: "Consider whether a score is needed",
  text: "The library could change the hours, offer a second confirmation route or try a simple lottery for comparable requests. A software intervention is one choice among others. The authors call it **solutionism** to skip the question of whether a technical fix serves the social goal. Their paper draws on Science and Technology Studies and pretrial decision examples to propose a process of inquiry.\nBefore comparing options, state the desired outcome in everyday terms. Maybe patrons should be able to meet in a room they can reach at the time they need it. If confirmation is the barrier, longer desk hours or a phone option directly change that stage. A sorting score leaves that barrier where it was.",
  figure: {
  label: "Option under review",
  min: 1,
  max: 3,
  step: 1,
  value: 1,
  h: 218,
  alt: "Compare service changes before proposing a new scoring model.",
  note: "Fictional options. The paper recommends comparing technical interventions with changes to the surrounding process.",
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
  takeaway: "Evaluate a tool inside the real decision process, where people, rules and feedback shape the outcome.",
  check: {
  question: "A booking model gives the same share of invitations to requests at two branches, but one branch stops accepting confirmations by phone. Which traps should the library investigate?",
  answer: "Check portability because the branches have different confirmation conditions, and framing because an invitation is only one step toward entering the room. If the change alters how people reserve or contest slots, also monitor ripple effects.\nStart with invitation, successful confirmation and completed visit as three separate outcomes. If the branches match at the first stage and diverge at the next, ask who used the phone before and which alternatives are available now. Changing the confirmation policy could be more effective for that gap than retuning the allocation model."
}
};
