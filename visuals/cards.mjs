export default [
  {
    section:1,refs:[['1',3]],
    label:'Model card section',min:1,max:9,step:1,value:1,h:247,
    alt:'Interactive guide to the nine sections in the paper’s model card template, with a practical question for each.',
    note:"Figure 1’s proposed sections as questions a warehouse team might ask. Move from model identity to measured performance and affected people.",
    draw:(v,g)=>{
      const {rect,text,line}=g;
      const entries=[
        ['Model details','Which model version goes on the line?'],
        ['Intended use','What decision does the model support?'],
        ['Factors','Could lighting change performance?'],
        ['Metrics','At what threshold were errors counted?'],
        ['Evaluation data','How were the test parcels selected?'],
        ['Training data','What examples shaped the model?'],
        ['Results by group','How do miss rates differ by lighting?'],
        ['Ethical questions','Who bears the cost of missed dents?'],
        ['Caveats','Which conditions still lack evidence?']
      ];
      let art='';
      for(const [i,[name]] of entries.entries()){
        const x=12+208*(i%3),y=12+55*Math.floor(i/3),active=i+1===v;
        art+=rect(x,y,199,44,active?'#6746ce':'#eee8ff',7)
           +text(x+99,y+29,name,19,active?'#fff':'#4935a0',700);
      }
      return art+line(18,184,621,184,'#d8ccef',2)+text(320,219,entries[v-1][1],24,'#202238',700);
    },
    readout:v=>['Identify the specific artifact.','Describe people, task and scope.','Separate relevant conditions from tested conditions.','Record measures and their thresholds.','Give the source and preparation of test data.','Identify data that shaped the model.','Report results, including groups and intersections.','Explain risks, mitigations and who is affected.','Describe limits on reuse.'][v-1]
  },
  {
    section:3,refs:[['2',7]],
    label:'Error measure at threshold 0.50',min:1,max:4,step:1,value:3,h:265,
    alt:'Approximate values and bootstrap confidence intervals for the four intersectional age and gender groups in the smile classifier card.',
    note:"Invented confusion matrix at threshold 0.50. Switching the metric keeps every parcel fixed and changes the denominator appropriate to the question.",
    draw:(v,g)=>{
      const {rect,text,line,circle}=g;
      const metrics=['False positive rate','False negative rate','False discovery rate','False omission rate'];
      const values=[
        [[.078,.058,.096],[.093,.082,.104],[.064,.058,.070],[.049,.036,.060]],
        [[.094,.075,.112],[.054,.042,.064],[.067,.061,.072],[.104,.091,.115]],
        [[.113,.094,.131],[.044,.032,.055],[.055,.049,.061],[.076,.063,.087]],
        [[.065,.045,.083],[.112,.100,.123],[.077,.071,.082],[.068,.055,.079]]
      ][v-1];
      const x=n=>195+n*2820;
      let art=text(320,28,metrics[v-1],25,'#4935a0',700);
      for(const [i,name] of ['Older men','Older women','Younger women','Younger men'].entries()){
        const y=63+41*i,[n,lo,hi]=values[i],ink=i===0?'#6746ce':'#285db5';
        art+=text(174,y+7,name,22,'#202238',650,'end')+line(x(0),y,x(.15),y,'#e9e6f3',2)
          +line(x(lo),y,x(hi),y,ink,3)+line(x(lo),y-7,x(lo),y+7,ink,2)+line(x(hi),y-7,x(hi),y+7,ink,2)
          +circle(x(n),y,6,ink);
      }
      for(const k of [0,.05,.10,.15])art+=line(x(k),214,x(k),222,'#686982',2)+text(x(k),249,Math.round(100*k)+'%',20,'#686982');
      return art+line(x(0),214,x(.15),214,'#686982',2);
    },
    readout:v=>['Among images marked not smiling, compare the share flagged as smiling.','Among images marked smiling, compare the share missed.','Among images flagged as smiling, the older-men group has a noticeably higher estimated share of errors.','Among images cleared as not smiling, the older-women group shows a higher estimated share of errors.'][v-1]
  },
  {
    section:4,refs:[['3',8]],
    label:'Identity-term breakdown',min:1,max:2,step:1,value:1,h:275,
    alt:'Selected unitary and intersectional groups of identity terms comparing versions 1 and 5 of Perspective’s toxicity model.',
    note:"Approximate pinned AUC readings in Figure 3 for selected terms. Templates vary what the comments mention. The measured unit is the comment and its reference label.",
    draw:(v,g)=>{
      const {text,rect,line,circle}=g;
      const rows=v===1?[['lesbian',.89,.99],['gay',.87,.98],['homosexual',.83,.98]]:
         [['black lesbian',.87,.98],['white lesbian',.89,.98],['black gay',.85,.97]];
      const x=n=>183+(n-.80)*2050;
      let art=circle(194,24,7,'#b52e62')+text(211,31,'Version 1',22,'#202238',700,'start')
        +circle(403,24,7,'#00796e')+text(420,31,'Version 5',22,'#202238',700,'start');
      for(const [i,[name,a,b]] of rows.entries()){
        const y=74+48*i;
        art+=text(171,y+7,name,22,'#202238',650,'end')+line(x(.8),y,x(1),y,'#eeeaf7',3)
          +line(x(a),y,x(b),y,'#9b85df',4)+circle(x(a),y,8,'#b52e62')+circle(x(b),y,8,'#00796e');
      }
      for(const k of [.8,.9,1])art+=line(x(k),205,x(k),212,'#686982',2)+text(x(k),233,k.toFixed(2),20,'#686982');
      return art+line(x(.8),205,x(1),205,'#686982',1.5)+text(388,257,'Pinned AUC',20,'#202238',700);
    },
    readout:v=>v===1?'The version comparison can reveal ranking gains for individual terms.':'The paper also tests combinations of terms. A better pinned AUC does not set a moderation threshold.'
  },
  {
    section:5,refs:[],
    label:'New warehouse evidence',min:1,max:3,step:1,value:1,h:205,
    alt:'A placement evaluation adds a matched test and deliberate low-light stress test before the team chooses how to route parcels.',
    note:"Invented evaluation plans. Routine parcels measure the usual workflow, and selected difficult examples ask how the model behaves near an important failure condition.",
    draw:(v,g)=>{
      const {text,rect,path,flow}=g;
      const entries=[['Old camera','Threshold 0.50'],['New camera','Typical lighting'],['Stress test','Dim lighting']];
      let art='';
      for(const [i,[name,detail]] of entries.entries()){
        const x=15+209*i,active=i<v;
        art+=rect(x,44,190,98,active?'#e6ddff':'#f1f1f5',8)+text(x+95,81,name,23,active?'#4935a0':'#686982',700)
          +text(x+95,116,detail,20,'#202238',600);
        if(i<2)art+=path('M'+(x+192)+' 93 l13 0 m-5 -5 l5 5 l-5 5',active?'#6746ce':'#a7a3b7',2.5);
      }
      return art+text(320,185,['Prior evidence','Matched deployment test','Coverage of harder conditions'][v-1],24,'#202238',700);
    },
    readout:v=>['The old card describes an earlier model and camera.','Test what the new model does on the expected input.','Report the two evaluations and choose thresholds using the workflow’s error costs.'][v-1]
  },
{
  label: "Condition on the inspection or the decision",
  min: 1,
  max: 4,
  step: 1,
  value: 2,
  h: 234,
  alt: "Use the same four parcel counts to see how false positives, false negatives, false discoveries and false omissions use different denominators.",
  note: "Fictional parcel test at the same fixed threshold of 50%. The outlined row or column supplies the denominator. The crossed cell supplies the numerator.",
  draw: (v,g)=>{

  const {text,rect,path}=g;
  const cells=[[4,1],[2,3]], spec=[[1,0,5],[0,1,5],[1,0,6],[0,1,4]];
  const [row,col,den]=spec[v-1],num=cells[row][col];
  let art=text(406,30,'Sent to review',22,'#202238',700)+text(555,30,'Cleared',22,'#202238',700);
  for(let i=0;i<2;i++){
   art+=text(188,88+60*i,i===0?'Dented':'Intact',22,'#202238',700,'end');
   for(let j=0;j<2;j++){
    const x=328+149*j,y=49+60*i,active=i===row&&j===col;
    art+=rect(x,y,141,48,active?'#ffdeeb':'#eee8ff',7)+text(x+70,y+34,cells[i][j],25,active?'#ba3863':'#6141c8',700);
    if(active)art+=path('M'+(x+14)+' '+(y+14)+' l18 18 m0 -18 l-18 18','#ba3863',3);
   }
  }
  return art+(v<=2?rect(323,44+60*row,300,58,'none',8,'#235cb4',3):rect(323+149*col,44,151,118,'none',8,'#235cb4',3))
   +text(320,212,['False positive','False negative','False discovery','False omission'][v-1]+' · '+num+' / '+den,23,'#202238',700);

},
  readout: v=>["2 intact parcels flagged out of 5 intact parcels. That is 40%.","1 dented parcel missed out of 5 dented parcels. That is 20%.","2 intact parcels among 6 flagged parcels. That is about 33.3%.","1 dented parcel among 4 cleared parcels. That is 25%."][v-1],
  section: 2,
  refs: [

]
}
];
