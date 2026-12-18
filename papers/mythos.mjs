export default {
  id: "mythos",
  title: "The Mythos of Model Interpretability",
  authors: "Zachary C. Lipton",
  source: "https://arxiv.org/abs/1606.03490v3",
  year: 2017,
  intro: "Two systems send the same frost alert. Can a grower tell which reading drove it, whether the equipment is working and what the score can support?",
  sections: [
{
  heading: "Two greenhouses get the same alert",
  text: "A grower receives two frost alerts. Both say “check tonight,” but only one means the thermometer is unusually low. The other may depend on a heater log or an image of wet leaves. A test of past alerts can tell her how many matched the morning inspection. It takes a different kind of evidence to tell her what to check now.\nSay the field notes show frost on ten mornings. A good alerting model might catch nine of the ten. Another might collect many points by correctly staying quiet on warm mornings, while missing several actual frost events. Both could display the same percentage correct. To choose what to rely on, the grower first needs the errors separated by outcome.",
  figure: {
  label: "Alert path",
  min: 1,
  max: 3,
  step: 1,
  value: 1,
  h: 218,
  alt: "Trace readings through a frost alert to a human decision. “A model predicts frost” appears after the observations.",
  note: "Fictional greenhouse alert. The grower adds local knowledge at the decision stage.",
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
  heading: "Work the point rule by hand",
  text: "Take one greenhouse and give it six minus the expected minimum temperature in degrees Celsius, plus one point if leaves are wet. The model issues a check alert at four points. At 2°C with wet leaves, it gives 4 + 1 = 5. At 4°C with wet leaves, it gives 2 + 1 = 3. Try sliding between those temperatures before looking at the action.\nTake the slider to 3°C and leave the wet-leaf flag set. Six minus three gives three temperature points, and moisture adds one. The total exactly meets the rule’s alert boundary. At 4°C the same wet leaves give one fewer point, so the action changes. You can check the boundary because limited inputs and computations fit into one trace.",
  figure: {
  label: "Overnight minimum (°C)",
  min: 0,
  max: 6,
  step: 1,
  value: 2,
  h: 211,
  alt: "A two-term frost score changes as overnight minimum changes while wet leaves stay fixed.",
  note: "Fictional point rule. A score of 4 or more means check the greenhouse. It is not a probability.",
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
  after: "A person can reproduce the prediction with the readings and the rule. Lipton calls this sort of whole-model tracing **simulatability**. A rule can also be decomposable if the features and operations each have a clear meaning.",
  aside: {
  title: "Open the toy rule",
  formula: "score = (6 − minimum °C) + wet-leaf indicator",
  body: "The indicator is one for wet leaves and zero otherwise. A temperature increase of one degree removes one point while the other input is fixed.",
  ref: "§3.1"
}
},
{
  heading: "A reason can come after the alert",
  text: "Suppose another model uses a full image and produces a frost score. A diagnostic view can ask which nearby pixel changes move that score most. Marking a region creates one kind of **post-hoc explanation**. The explanation comes from examining the fitted model at this particular image. It may help the grower check whether the camera was pointing at a leaf.\nThe selected region is perturbed, meaning it is edited slightly for a model probe. The chart lets you compare the score before and after touching that region. If editing one patch changes the score more than editing a neighboring patch, the model is locally sensitive to the first. The operation is performed on an input image, apart from changing greenhouse equipment or the weather.",
  figure: {
  label: "Perturbed image region",
  min: 1,
  max: 3,
  step: 1,
  value: 2,
  h: 198,
  alt: "A fictional leaf image has different local sensitivity at the leaf edge, center and background.",
  note: "Schematic inspired by Figure 2. This is a constructed score response to a small edit, not a plant image or an empirical heatmap.",
  draw: (v,g)=>{
 const {text,rect,path,circle}=g;
 const ops=[[151,98,.30],[235,90,.12],[333,47,.02]], [x,y,n]=ops[v-1];
 let art=rect(19,21,368,155,'#f4f1fa',10)+path('M64 143 Q140 26 310 68 Q279 133 114 139 L75 163 Z','#00796e',3,'#c8f2e6')+path('M95 144 Q170 112 290 75','#00796e',2.5);
 for(const [i,[a,b]] of ops.entries())art+=circle(a,b,i===v-1?16:8,i===v-1?'#ffdeeb':'#fff',i===v-1?'#ba3863':'#61667a',2.5);
 return art+text(511,54,'Score change',23,'#202238',700)+text(511,103,n.toFixed(2),34,'#ba3863',700)+text(511,151,['Leaf edge','Leaf center','Background'][v-1],22,'#202238',650);

},
  readout: v=>["The selected leaf-edge edit gives the largest toy score change.","This central edit changes the score less.","This background edit barely changes the score."][v-1]
},
  after: "The same edit can behave differently in another image. A bright highlight tells us where the score is locally sensitive. It cannot show that changing a real leaf in that spot would prevent frost."
},
{
  heading: "Try the alert in a changed greenhouse",
  text: "Staff already switch backup heaters on when they expect a risky night. In the fictional records, greenhouses with their heaters on often escape frost. A model might use the heater log as a protective clue. If someone unplugs that heater but the log still says “on,” the score can remain low as the greenhouse loses protection.\nA heater flag and a functioning heater are different fields of evidence. In the past logs, “on” usually accompanied a working intervention. After the unplugging, the model sees the familiar flag but the greenhouse no longer receives the corresponding heat. Compare those two cases in the panel and ask which observation would reveal the broken connection.",
  figure: {
  label: "Heater situation",
  min: 1,
  max: 2,
  step: 1,
  value: 1,
  h: 208,
  alt: "The heater log stays fixed while the heater’s actual condition and the action change.",
  note: "Fictional deployment change. A good prediction on earlier nights cannot establish a causal effect for its input fields.",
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
  heading: "Match the evidence to the grower’s question",
  text: "Lipton uses examples from medicine, recommendations and image recognition to separate two families of explanation. **Transparency** concerns how a model works. **Post-hoc interpretation** provides useful information after a model has been trained. A locally informative picture and a hand-checkable rule answer different questions. For deployment, the grower also needs prospective evidence about changing equipment, and a way to report an incorrect input.\nIf the question is “why did this photograph’s score change,” compare the same model’s responses to controlled local edits. If the question is “should I install a heater,” compare actual heating conditions and subsequent frost. If a reading is wrong, ask how it can be corrected. Each evidence choice follows from the decision you want to make.",
  figure: {
  label: "Question to answer",
  min: 1,
  max: 3,
  step: 1,
  value: 1,
  h: 162,
  alt: "Choose among three questions and see the distinct evidence needed for each.",
  note: "Teaching comparison based on Lipton’s taxonomy and motivating examples. The paper is a conceptual critique.",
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
  takeaway: "Name the decision an explanation should support, then check whether its evidence answers that question.",
  check: {
  question: "A frost model’s saliency map highlights the heater indicator. What would you ask for before concluding that installing a heater prevents frost?",
  answer: "The highlight shows local sensitivity of the score. A causal claim needs evidence about what happens when comparable greenhouses receive different heating, plus knowledge of whether and how their heaters operated.\nTrace whether the indicator records a command, physical heater operation or an actual temperature increase. A saliency map can highlight a field common in the historical data even if it is a poor guide after a repair. To estimate a causal effect, compare outcomes in conditions that separate actual heating from that recorded proxy."
}
};
