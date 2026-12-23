export default {
  id: "mythos",
  title: "The Mythos of Model Interpretability",
  authors: "Zachary C. Lipton",
  source: "https://arxiv.org/abs/1606.03490v3",
  year: 2017,
  intro: "Two alerts can say the same thing and give a grower different reasons to act. Lipton’s survey helps distinguish what you can check in the score from what still needs evidence about the greenhouse.",
  sections: [
{
  heading: "What does a correct-alert count answer?",
  text: "Compare alerts from two greenhouses. One rule uses the lowest temperature, and another also uses a heater log and a picture of the leaves. Check both against morning inspections. Count missed frost and false alarms separately. If frost rarely happens, mostly saying “all clear” can look accurate and still miss nearly every frozen morning.\nThose counts say how the alerts matched past outcomes. The grower may also need to know which measurement to check or whether covering the plants would help.",
  figure: {
  label: "Alert path",
  min: 1,
  max: 3,
  step: 1,
  value: 1,
  h: 218,
  alt: "Trace readings through a frost alert to a human decision. “A model predicts frost” appears after the observations.",
  note: "Invented greenhouse workflow. Compare the prediction with the action a grower takes after receiving it.",
  draw: (v,g)=>{
  const {text,rect,circle,line}=g;
  const heads=["Conditions", "Alert", "Action"], captions=["Temperature, leaf wetness and heater log", "A model predicts frost", "A grower decides which greenhouse to check"];
  const n=heads.length, left=100, cell=(640-2*left)/(n-1);
  let art=line(left,101,640-left,101,'#e6ddff',6)+line(left,101,left+(v-1)*cell,101,'#6141c8',6);
  for(let i=0;i<n;i++){
    const x=left+i*cell, color=i+1<=v?'#6141c8':'#a8a2b6';
    art+=text(x,43,heads[i],21,'#202238',700)+circle(x,101,19,i+1<=v?'#e6ddff':'#f4f1f8',color,3);
    if(i+1===v)art+=circle(x,101,8,color);
  }
  return art+rect(25,149,590,47,'#dceaff',8)+text(320,180,captions[v-1],21,'#235cb4',700);

},
  readout: v=>["Temperature, leaf wetness and heater log", "A model predicts frost", "A grower decides which greenhouse to check"][v-1]
}
},
{
  heading: "Can you reproduce the score at the boundary?",
  text: "Try the whole calculation yourself. Subtract the overnight temperature from 6 and add one if the leaves are wet. At 2°C with wet leaves, 6 − 2 + 1 = 5. At 3°C the result is 4, our dividing score, so it still alerts. At 4°C the result is 3 and the rule returns to routine checks. The two inputs and this rule are enough to reproduce the score. A separate check can establish whether those inputs are reliable.",
  figure: {
  label: "Overnight minimum (°C)",
  min: 0,
  max: 6,
  step: 1,
  value: 2,
  h: 211,
  alt: "A two-term frost score changes as overnight minimum changes while wet leaves stay fixed.",
  note: "Invented point rule and threshold at four. The points are an internal score.",
  draw: (v,g)=>{
 const {text,rect,flow}=g;
 const t=6-v,w=1,total=t+w;
 return text(140,31,'Temperature term',22,'#235cb4',700)+text(381,31,'Wet-leaf term',22,'#00796e',700)
   +rect(24,56,232,38,'#dceaff',6)+rect(24,56,232*t/6,38,'#235cb4',6)+text(140,127,'6 − '+v+' = '+t,24,'#235cb4',700)
   +rect(306,56,148,38,'#c8f2e6',6)+text(380,84,'+ 1',23,'#00796e',700)
   +flow(461,74,497,74)+rect(509,49,105,54,'#e6ddff',8)+text(562,86,total,31,'#6141c8',700)
   +text(320,183,total>=4?'Check the greenhouse':'Keep routine monitoring',24,'#202238',700);

},
  readout: v=>((7-v)+" points. "+(7-v>=4?"Check the greenhouse.":"Keep routine monitoring."))
},
  after: "If you can do every step yourself and get the same alert, you can replay the whole rule. Lipton calls that **simulatability**. He uses **decomposability** for being able to say what each separate piece means, such as why a temperature reading adds points.",
  aside: {
  title: "Open the toy rule",
  formula: "score = (6 − minimum °C) + wet-leaf indicator",
  body: "Wet leaves is a binary field. At fixed wetness, an increase of one degree subtracts one point from the decision score.",
  ref: "§3.1"
}
},
{
  heading: "What does highlighting a leaf tell us?",
  text: "Now suppose a program that reads pictures gives the same kind of alert. Edit a small patch and see how much its score changes. A patch near the leaf edge gives the largest change in the invented example, so a display highlights that region. This **post-hoc** probe tells us how the fitted model responds around this input.\nTry a nearby patch. A smaller change means less local sensitivity there under that perturbation. These edits happen to the input picture, so they estimate no effect of changing the physical leaf.",
  figure: {
  label: "Perturbed image region",
  min: 1,
  max: 3,
  step: 1,
  value: 2,
  h: 198,
  alt: "A fictional leaf image has different local sensitivity at the leaf edge, center and background.",
  note: "Constructed score response inspired by Figure 2. The highlighted region is schematic rather than an empirical heatmap.",
  draw: (v,g)=>{
 const {text,rect,path,circle}=g;
 const ops=[[151,98,.30],[235,90,.12],[333,47,.02]], [x,y,n]=ops[v-1];
 let art=rect(19,21,368,155,'#f4f1fa',10)+path('M64 143 Q140 26 310 68 Q279 133 114 139 L75 163 Z','#00796e',3,'#c8f2e6')+path('M95 144 Q170 112 290 75','#00796e',2.5);
 for(const [i,[a,b]] of ops.entries())art+=circle(a,b,i===v-1?16:8,i===v-1?'#ffdeeb':'#fff',i===v-1?'#ba3863':'#61667a',2.5);
 return art+text(511,54,'Score change',23,'#202238',700)+text(511,103,n.toFixed(2),34,'#ba3863',700)+text(511,151,['Leaf edge','Leaf center','Background'][v-1],22,'#202238',650);

},
  readout: v=>["The selected leaf-edge edit gives the largest toy score change.","This central edit changes the score less.","This background edit barely changes the score."][v-1]
},
  after: "A different image or perturbation can change what the probe highlights. The result is evidence about the specified input and model."
},
{
  heading: "What happens when the heater log stops tracking heat?",
  text: "Historically, staff turn on backup heaters before frosty nights, and greenhouses with working heaters often escape frost. The model might learn to reduce the alert when it sees “on” in the log. Now unplug the heater while leaving the logged setting on. The prediction receives the old proxy without the corresponding physical heating.\nCompare the equipment state with the data field. A good score in the historical workflow would not by itself expose this new mismatch.",
  figure: {
  label: "Heater situation",
  min: 1,
  max: 2,
  step: 1,
  value: 1,
  h: 208,
  alt: "The heater log stays fixed while the heater’s actual condition and the action change.",
  note: "Invented change of deployment condition. The recorded field stays fixed while heater operation changes.",
  draw: (v,g)=>{
  const {text,rect,line,circle}=g;
  const heads=[
"Ordinary operation",
"Power interruption"
], rows=[
[
[
"Log",
"Heater on"
],
[
"Actual heat",
"Present"
],
[
"Expected check",
"Inspect cold areas"
]
],
[
[
"Log",
"Heater on"
],
[
"Actual heat",
"Absent"
],
[
"Expected check",
"Verify heater power"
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
"Log",
"Heater on"
],
[
"Actual heat",
"Present"
],
[
"Expected check",
"Inspect cold areas"
]
],
[
[
"Log",
"Heater on"
],
[
"Actual heat",
"Absent"
],
[
"Expected check",
"Verify heater power"
]
]
][v-1].map(([a,b])=>a+" — "+b).join(". ")+ "."
}
},
{
  heading: "Which question calls for which evidence?",
  text: "If a grower wants to understand the score for one image, a test can compare scores before and after a deliberate change to one part of the image. If she wants to verify the point rule, use the recorded fields to replay it. If she wants to detect why the same model fails after a deployment change, test it under the changed conditions. To estimate the effect of installing a heater, measure actual heating rather than just its proxy.\nThe paper contrasts transparency and post-hoc interpretation and asks what practical objective either serves in areas such as medical risk and recommendations. It is a conceptual analysis, with no experiment that endorses one explanation for all readers.",
  figure: {
  label: "Question to answer",
  min: 1,
  max: 3,
  step: 1,
  value: 1,
  h: 162,
  alt: "Choose among three questions and see the distinct evidence needed for each.",
  note: "Teaching comparison using Lipton’s taxonomy. Each evidence choice answers one concrete question.",
  draw: (v,g)=>{
  const {text,rect,line,circle}=g;
  const heads=[
"Reproduce one score",
"Use an image clue",
"Check deployment"
], rows=[
[
[
"Need",
"Compute the alert"
],
[
"Evidence",
"Readings and the rule"
]
],
[
[
"Need",
"Inspect a local cue"
],
[
"Evidence",
"Test a small image edit"
]
],
[
[
"Need",
"Detect shifts"
],
[
"Evidence",
"Test under changed conditions"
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
"Need",
"Compute the alert"
],
[
"Evidence",
"Readings and the rule"
]
],
[
[
"Need",
"Inspect a local cue"
],
[
"Evidence",
"Test a small image edit"
]
],
[
[
"Need",
"Detect shifts"
],
[
"Evidence",
"Test under changed conditions"
]
]
][v-1].map(([a,b])=>a+" — "+b).join(". ")+ "."
}
}
],
  takeaway: "To check an alert, replay the rule. To see whether a heater prevents frost, collect readings of actual heating and check what happens to the plants.",
  check: {
  question: "The saliency map highlights the heater indicator. How could the grower test whether it matters to the score, and what would it take to show turning on a real heater changes frost risk?",
  answer: "For the first question, compare model scores with the indicator changed while holding the other input fields fixed. To study frost risk, verify whether the heaters actually operate and compare outcomes under differing heating with comparable conditions. A field recording a command can be predictive without accurately measuring delivered heat."
}
};
