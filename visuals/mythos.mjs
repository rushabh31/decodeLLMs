export default [
{
  label: "Path through the test",
  min: 1,
  max: 3,
  step: 1,
  value: 1,
  h: 218,
  alt: "Predictions and observations feed a performance metric.",
  note: "Figure 1 distinguishes ordinary predictive evaluation from an added demand for interpretation.",
  draw: (v,g)=>{
  const {text,rect,circle,line}=g;
  const heads=["Predictions", "Known outcomes", "Metric"], captions=["The alert model gives one label per night", "Morning inspections supply reference labels", "Matches can be counted without opening the model"];
  const n=heads.length, left=100, cell=(640-2*left)/(n-1);
  let art=line(left,101,640-left,101,'#e6ddff',6)+line(left,101,left+(v-1)*cell,101,'#6141c8',6);
  for(let i=0;i<n;i++){
    const x=left+i*cell, color=i+1<=v?'#6141c8':'#a8a2b6';
    art+=text(x,43,heads[i],21,'#202238',700)+circle(x,101,19,i+1<=v?'#e6ddff':'#f4f1f8',color,3);
    if(i+1===v)art+=circle(x,101,8,color);
  }
  return art+rect(25,149,590,47,'#dceaff',8)+text(320,180,captions[v-1],21,'#235cb4',700);

},
  readout: v=>["The alert model gives one label per night", "Morning inspections supply reference labels", "Matches can be counted without opening the model"][v-1],
  section: 1,
  refs: [
[
"1",
2
]
]
},
{
  label: "Transparency property",
  min: 1,
  max: 3,
  step: 1,
  value: 1,
  h: 162,
  alt: "Compare three distinct meanings of model transparency.",
  note: "Teaching comparison for §3.1. Separate tracing a result, interpreting a component and reasoning about the training algorithm.",
  draw: (v,g)=>{
  const {text,rect,line,circle}=g;
  const heads=[
"Simulatability",
"Decomposability",
"Algorithmic transparency"
], rows=[
[
[
"Inspect",
"Can I run it by hand?"
],
[
"Failure case",
"Too many branches"
]
],
[
[
"Inspect",
"Does each feature make sense?"
],
[
"Failure case",
"Anonymous input coordinates"
]
],
[
[
"Inspect",
"What is known about training?"
],
[
"Failure case",
"Fit behavior is unproved"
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
"Inspect",
"Can I run it by hand?"
],
[
"Failure case",
"Too many branches"
]
],
[
[
"Inspect",
"Does each feature make sense?"
],
[
"Failure case",
"Anonymous input coordinates"
]
],
[
[
"Inspect",
"What is known about training?"
],
[
"Failure case",
"Fit behavior is unproved"
]
]
][v-1].map(([a,b])=>a+" — "+b).join(". ")+ ".",
  section: 2,
  refs: [

]
},
{
  label: "Agent output inspected",
  min: 1,
  max: 2,
  step: 1,
  value: 1,
  h: 230,
  alt: "A schematic road scene switches between the regions emphasized for state value and action advantage.",
  note: "Figure 2 reproduces Wang et al.’s game-frame saliency maps. This schematic keeps their two contrasted outputs and approximate focus regions. It reuses no game imagery or measured scores.",
  draw: (v,g)=>{
 const {text,rect,path,circle}=g;
 let art=rect(26,28,359,170,'#dceaff',8)+rect(26,94,359,104,'#c8f2e6',0)+path('M76 188 L175 99 H230 L342 188 Z','#235cb4',3,'#edf2ff');
 art+=path('M199 104 l-2 15 m-3 10 l-2 19 m-3 8 l-3 24','#6141c8',2.5)+rect(224,150,25,15,'#235cb4',4);
 art+=circle(v===1?202:237,v===1?109:157,25,'#ffdeeb','#ba3863',3);
 art+=circle(v===1?202:237,v===1?109:157,11,'#ba3863');
 return art+text(506,61,v===1?'State value':'Action advantage',22,'#202238',700)
   +text(506,118,v===1?'Farther ahead':'Near vehicle',22,'#ba3863',700)
   +text(506,167,'Same scene',21,'#61667a',650);

},
  readout: v=>v===1?"Value estimates the state’s overall prospects.":"Advantage compares an action with the state’s baseline value.",
  section: 3,
  refs: [
[
"2",
6
]
]
},
{
  label: "Deployment stage",
  min: 1,
  max: 3,
  step: 1,
  value: 1,
  h: 218,
  alt: "A logged intervention can change over a prediction and deployment sequence.",
  note: "Toy analogue of the treatment-and-risk example in §2.3.",
  draw: (v,g)=>{
  const {text,rect,circle,line}=g;
  const heads=["Record", "Decision", "Consequence"], captions=["Past workers turn heaters on during risky nights", "A later model uses the recorded heater state", "A new policy can change what the log predicts"];
  const n=heads.length, left=100, cell=(640-2*left)/(n-1);
  let art=line(left,101,640-left,101,'#e6ddff',6)+line(left,101,left+(v-1)*cell,101,'#6141c8',6);
  for(let i=0;i<n;i++){
    const x=left+i*cell, color=i+1<=v?'#6141c8':'#a8a2b6';
    art+=text(x,43,heads[i],21,'#202238',700)+circle(x,101,19,i+1<=v?'#e6ddff':'#f4f1f8',color,3);
    if(i+1===v)art+=circle(x,101,8,color);
  }
  return art+rect(25,149,590,47,'#dceaff',8)+text(320,180,captions[v-1],21,'#235cb4',700);

},
  readout: v=>["Past workers turn heaters on during risky nights", "A later model uses the recorded heater state", "A new policy can change what the log predicts"][v-1],
  section: 4,
  refs: [

]
},
{
  label: "Claim to verify",
  min: 1,
  max: 3,
  step: 1,
  value: 1,
  h: 162,
  alt: "Different interpretability claims require different artifacts and tests.",
  note: "Teaching exercise for the recommendations in §4.",
  draw: (v,g)=>{
  const {text,rect,line,circle}=g;
  const heads=[
"Replay a score",
"Challenge a reading",
"Check transfer"
], rows=[
[
[
"Artifact",
"Rule plus the two readings"
],
[
"Test",
"Recompute the score"
]
],
[
[
"Artifact",
"Source and time of sensor log"
],
[
"Test",
"Correct the reading and rerun"
]
],
[
[
"Artifact",
"Trial with new equipment"
],
[
"Test",
"Measure errors in that setting"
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
"Artifact",
"Rule plus the two readings"
],
[
"Test",
"Recompute the score"
]
],
[
[
"Artifact",
"Source and time of sensor log"
],
[
"Test",
"Correct the reading and rerun"
]
],
[
[
"Artifact",
"Trial with new equipment"
],
[
"Test",
"Measure errors in that setting"
]
]
][v-1].map(([a,b])=>a+" — "+b).join(". ")+ ".",
  section: 5,
  refs: [

]
},
{
  label: "Which model made the mistakes?",
  min: 1,
  max: 2,
  step: 1,
  value: 1,
  h: 231,
  alt: "Two models make eight correct predictions out of ten. One misses both frost nights and the other flags two additional clear nights.",
  note: "Fictional audit. Pink crosses mark mistakes, with the inspection labels held fixed. The trade-off matters if a missed frost night is costlier than an unnecessary check.",
  draw: (v,g)=>{

  const {text,rect,line}=g;
  let art=text(320,29,'8 correct of 10 · both models',24,'#202238',700);
  for(let i=0;i<10;i++){
    const x=19+61*i,mistake=v===1?i===2||i===3:i<2,ink=mistake?'#ba3863':'#00796e';
    art+=rect(x,53,52,65,i<2?'#dceaff':'#f6f5fb',6,mistake?ink:'none',2);
    if(mistake)art+=line(x+15,77,x+37,95,ink,3)+line(x+37,77,x+15,95,ink,3);
    else art+=g.path('M'+(x+16)+' 86 l7 8 l14 -16',ink,3);
  }
  return art+line(21,139,134,139,'#235cb4',2)+line(146,139,617,139,'#61667a',2)
    +text(78,168,'Frost',22,'#235cb4',700)+text(385,168,'Clear nights',22,'#61667a',700)
    +text(320,209,v===1?'Two extra checks, no frost missed':'No extra checks, both frost nights missed',23,'#202238',700);

},
  readout: v=>v===1?"Model A catches both frost nights and wrongly flags 2 of 8 clear nights.":"Model B clears all eight clear nights and misses 2 of 2 frost nights.",
  section: 1,
  refs: [

]
}
];
