export default {
  id:'cards',
  title:'Model Cards for Model Reporting',
  authors:'Margaret Mitchell et al.',
  source:'https://arxiv.org/abs/1810.03993v2',
  year:2018,
  intro:"A dent score can send a parcel for review. To see whether that helps, compare the rule with an inspector’s actual decisions. A model card tells a new warehouse where those comparisons came from.",
  sections:[
    {
      heading:"What decision does a dent score support?",
      text:"An invented parcel gets a score of 0.78 from the camera system. Our rule says send it to an inspector if the score is 0.50 or higher. The dividing score is a **threshold**. A worker then checks the actual box for a dent. A **model card**, as proposed by Mitchell and colleagues, records the model’s version, its intended role, and the equipment and cases used to test it. That gives the warehouse a way to judge which evidence belongs with this decision.",
      figure:{
        alt:'A parcel enters a camera station. A score sends it toward a worker’s review or the shipping belt.',
        label:'Parcel score (%)',min:40,max:90,step:1,value:78,
        h:230,
        draw:(v,g)=>{
          const {rect,text,circle,path,line,flow}=g;
          const review=v>=50;
          let svg=rect(15,144,291,13,'#202238',5);
          for(let i=0;i<9;i++) svg+=circle(27+32*i,166,8,'#e6ddff','#6746ce',2);
          svg+=path('M43 95 L88 72 L139 95 L139 141 H43 Z','#c34e0e',2,'#ffe1bd');
          svg+=path('M43 95 H79 L88 101 L99 95 H139 M88 72 V86','#c34e0e',2);
          svg+=path('M186 130 V49 Q186 38 198 38 H250 V52 H200 V130','#285db5',6);
          svg+=rect(225,46,50,36,'#dceaff',6,'#285db5',2)+circle(248,64,8,'#285db5')+path('M236 82 L220 127 L275 127 L260 82','#285db5',1.5,'#dceaff');
          svg+=flow(297,117,361,117);
          svg+=circle(399,117,29,'#e6ddff','#6746ce',2)+text(399,124,(v/100).toFixed(2),22,'#4935a0',700)+rect(382,131,34,4,'#fff',2)+rect(382,131,34*v/100,4,'#6141c8',2);
          svg+=path('M428 117 H452 Q465 117 465 100 V74 H492',review?'#6141c8':'#d8d1e3',review?5:2.5);
          svg+=path('M428 117 H452 Q465 117 465 134 V159 H492',review?'#d8d1e3':'#235cb4',review?2.5:5);
          svg+=path('M507 35 H561 L569 45 V91 H507 Z','#00796e',2,'#c8f2e6');
          svg+=path('M518 63 l 8 7 l 12 -14 M541 64 h 18 M518 80 h 41','#00796e',2.5);
          svg+=path('M500 144 H583 V165 H500 Z M583 149 H603 L614 156 V165 H583 Z','#285db5',2,'#dceaff');
          svg+=circle(519,169,7,'#285db5')+circle(599,169,7,'#285db5');
          return svg+text(88,208,'Parcel',23)+text(248,208,'Camera',23)+text(400,208,'Score',23)+text(542,118,'Review',22,'#00796e',700)+text(560,208,'Ship',23,'#285db5',700);
        },
        note:"Invented parcel scoring rule. The review flag routes a person’s work.",
        readout:v=>v>=50?'A score of '+v+'%. That clears the 50% cutoff, so a worker checks it.':'A score of '+v+'% sends the parcel to shipping at the fixed 50% threshold.'
      }
    },
    {
      heading:"Which parcels cross the review line?",
      text:"Give ten boxes scores from the model and separate dent labels from the inspector. Five boxes actually have dents. At a threshold of 0.50, 0.78 goes to review and 0.45 goes to shipping. Move the threshold to 0.60 and see which boxes switch routes.\nRanking boxes from most to least likely is one job. Matching the reported score to how often a dent actually occurs is another. That match is called **calibration**. If parcels scoring near 0.70 have dents about 70% of the time, that score is well calibrated. Check the route chosen for each box against the inspector’s label.",
      figure:{
        alt:'Two rows of parcel scores and a movable threshold. Changing the threshold changes the number of false flags and missed dents.',
        label:'Flag at this score or higher (%)',min:10,max:90,step:5,value:50,h:219,
        draw:(v,g)=>{
          const {text,rect,arrow,line}=g;
          const x=n=>171+4.15*n;
          let svg=rect(x(v),40,x(100)-x(v),116,'#f0eaff',0)+line(x(v),33,x(v),159,'#6746ce',3);
          svg+=text(18,87,'Dented',23,'#202238',650,'start')+text(18,139,'Intact',23,'#202238',650,'start');
          svg+=text(171,28,'Score',22,'#202238',650,'start')+text(586,28,'Flagged zone',22,'#4935a0',650,'end');
          for(const [i,scores] of [[22,51,64,78,88],[12,30,45,55,74]].entries()){
            const y=66+i*52;
            svg+=line(x(0),y+12,x(100),y+12,'#c6c2db',2);
            for(const score of scores){
              const mistake=(i===0&&score<v)||(i===1&&score>=v);
              svg+=rect(x(score)-9,y+2,18,19,mistake?'#ffdeeb':'#c8f2e6',3,mistake?'#b52e62':'#00796e',2);
              svg+=line(x(score)-4,y+8,x(score)+4,y+8,mistake?'#b52e62':'#00796e',2);
            }
          }
          svg+=arrow(x(0),166,x(100),166);
          return svg+text(x(0),194,'0',22)+text(x(50),194,'50',22)+text(x(100),194,'100',22);
        },
        note:"Pink marks a box the program sent for an unnecessary check or passed even though it had a dent.",
        readout:v=>[22,51,64,78,88].filter(score=>score<v).length+' of 5 dented parcels missed · '+[12,30,45,55,74].filter(score=>score>=v).length+' of 5 intact parcels flagged.'
      }
    },
    {
      heading:"Is raising the threshold worth the trade-off?",
      text:"At 0.50, review catches four of five confirmed dents. Its **false negative rate** is 1/5 = 20%. Two of five intact parcels are reviewed unnecessarily, so its **false positive rate** is 2/5 = 40%. Raising the cutoff to 0.60 gives false negative rate 2/5 = 40% and false positive rate 1/5 = 20%.\nOne fewer intact parcel reaches review, but one more dent goes to shipping. A warehouse that can tolerate two unnecessary inspections and one missed dent would choose 0.50 in this toy. More evidence would be needed to set a production threshold.",
      figure:{
        alt:'A confusion matrix shows how the same ten parcels are routed at the 50 and 60 percent thresholds.',
        label:'Threshold for this tally (%)',min:50,max:60,step:10,value:50,
        h:239,
        draw:(v,g)=>{
          const {rect,text,line}=g;
          let svg=text(294,34,'Review',24,'#4935a0',700)+text(511,34,'Ship',24,'#285db5',700);
          for(const [i,name] of ['Dented','Intact'].entries()){
            const y=55+i*76;
            svg+=text(114,y+39,name,24,'#202238',700,'end');
            for(let j=0;j<2;j++){
              const x=165+j*217,count=(v===50?[[4,1],[2,3]]:[[3,2],[1,4]])[i][j],miss=i!==j,ink=miss?'#b52e62':'#00796e';
              svg+=rect(x,y,207,63,miss?'#ffdeeb':'#c8f2e6',7);
              for(let k=0;k<count;k++){
                svg+=rect(x+13+k*27,y+21,22,19,'#fff',3,ink,2)+line(x+24+k*27,y+21,x+24+k*27,y+30,ink,2);
              }
              svg+=text(x+186,y+41,count,26,ink,700,'end');
            }
          }
          return svg+text(318,221,v+'% threshold · all ten test parcels',22,'#686982',600);
        },
        note:"Invented confusion matrix. Each column is a routing decision and each row a known inspection result, so both actual-class denominators are five.",
        readout:v=>v===50?'Four dents go to review. One dent is missed and two intact parcels are flagged.':'Three dents go to review. Two dents are missed and one intact parcel is flagged.'
      },
      after:"Use the same two rates if you retest a new threshold. A single accuracy percentage can hide that one kind of mistake went up and the other went down."
    },
    {
      heading:"Where did the missed dents come from?",
      text:"At 0.60, split the five actual dents by lighting. Bright photos account for three dents and zero misses. Dim photos account for two dents and both misses. Pooling hides that the failures are concentrated in the setting where the camera struggles. A warehouse mostly working in dim light would need relevant evidence from that condition.\nThe card can include the counts alongside uncertainty estimates and the method for computing them. Zero of three and zero of 300 both round to zero percent but carry very different evidence.",
      figure:{
        alt:'Missed dents broken down by bright and dim lighting, with the number of dented test parcels in each group.',
        label:'Flag at this score or higher (%)',min:25,max:90,step:5,value:60,h:220,
        draw:(v,g)=>{
          const {text,rect,circle,path,line}=g;
          let svg=text(142,30,'Test lighting',23,'#202238',700)+text(535,30,'Missed dents',23,'#202238',700);
          for(const [i,[label,scores]] of [['Bright',[64,78,88]],['Dim',[22,51]]].entries()){
            const y=75+67*i;
            if(i===0){
              svg+=circle(67,y,12,'#ffe1bd','#c34e0e',2);
              svg+=path('M67 '+(y-25)+' v7 M67 '+(y+18)+' v7 M42 '+y+' h7 M85 '+y+' h7','#c34e0e',2);
            }else{
              svg+=path('M76 '+(y-16)+' q -21 1 -21 17 q 0 16 22 15 q -13 -14 -1 -32 Z','#285db5',2,'#dceaff');
            }
            svg+=text(111,y+7,label,24,'#202238',650,'start');
            for(const [j,n] of scores.entries()){
              const x=234+j*67,miss=n<v,ink=miss?'#b52e62':'#00796e';
              svg+=rect(x,y-19,53,39,miss?'#ffdeeb':'#c8f2e6',5,ink,2)+text(x+26,y+8,n,23,ink,700);
            }
            svg+=text(535,y+9,scores.filter(n=>n<v).length+' of '+scores.length,28,'#202238',700);
          }
          return svg+line(235,178,431,178,'#ded5ee',3)+circle(235+196*v/100,178,6,'#6141c8')+text(332,210,'Threshold '+v+'%',22,'#686982',600);
        },
        note:"The same invented five dented parcels, now partitioned by light. Pink shows a known dent below the selected threshold.",
        readout:v=>[64,78,88].filter(n=>n<v).length+' of 3 dents missed in bright light · '+[22,51].filter(n=>n<v).length+' of 2 dents missed in dim light.'
      },
      aside:{
        title:'Give the denominator for each error',
        formula:'False negative rate = missed positives ÷ actual positives',
        body:"The false negative denominator includes only actual dents. The false positive denominator includes only intact parcels. To interpret a group result, show its counts as well as its rates.",
        ref:'Section 4.4'
      }
    },
    {
      heading:"How does a version change reach the card?",
      text:"A new camera model can change the scores of the same boxes. Retest both mistakes and the dim-light group before carrying over the threshold. Record the new version and the basis for the renewed decision.\nFigure 3 compares versions 1 and 5 of Perspective API’s toxicity model on comments built from templates, with varied identity mentions. Pinned AUC measures ranking of toxic and non-toxic comments for each identity term together with a background set. Several terms with poorer results in version 1 improve in version 5. A card can document that comparison and explain the limits of scripted comments.",
      after:"The paper’s example names assistance for human moderators as an intended use and places fully automated moderation outside that scope.",
      figure:{
        alt:'A set of comment templates is applied to both toxicity model versions and reported on the same card.',
        label:'Which version is traced?',min:1,max:2,step:1,value:1,
        h:198,
        draw:(v,g)=>{
          const {text,rect,line,path,flow,circle}=g;
          let svg='';
          for(let i=0;i<3;i++){
            const y=20+i*45;
            svg+=path('M22 '+y+' H181 V'+(y+31)+' H42 L28 '+(y+38)+' V'+(y+31)+' H22 Z','#285db5',2,'#dceaff');
            svg+=line(41,y+15,71,y+15,'#285db5',3)+rect(79,y+8,51,14,'#6746ce',3)+line(138,y+15,164,y+15,'#285db5',3);
          }
          svg+=path('M193 78 H216 Q228 78 228 63 V43 H247',v===1?'#6141c8':'#d3cade',v===1?4:2)+path('M193 78 H216 Q228 78 228 91 V115 H247',v===2?'#6141c8':'#d3cade',v===2?4:2);
          svg+=rect(253,21,123,42,'#ffdeeb',9,v===1?'#6141c8':'none',3)+text(314,50,'Version 1',22,'#b52e62',700);
          svg+=rect(253,94,123,42,'#c8f2e6',9,v===2?'#6141c8':'none',3)+text(314,123,'Version 5',22,'#00796e',700);
          svg+=path('M383 42 H406 Q421 42 421 60 V80 H450 M383 115 H406 Q421 115 421 100 V80','#6746ce',3);
          svg+=flow(437,80,480,80);
          svg+=rect(491,15,125,132,'#f6f2ff',6,'#6746ce',2)+line(508,47,595,47,'#6746ce',3)+line(508,63,578,63,'#6746ce',3);
          svg+=circle(515,92,5,'#b52e62')+line(528,92,591,92,'#b52e62',3)+circle(515,118,5,'#00796e')+line(528,118,591,118,'#00796e',3);
          return svg+text(101,179,'Templates',23)+text(321,179,'Same test',23)+text(552,179,'Model card',23);
        },
        note:"Schematic of Figure 3. The measured pinned AUC summarizes ranking across thresholds and is distinct from the warehouse cutoff example.",
        readout:v=>v===1?'Follow the shared templates through version 1. The test data and metric stay fixed for version 5.':'Follow the same templates through version 5. The model version changes, so the card records its results separately.'
      }
    }
  ],
  takeaway:"A model card reports which version was tested, under which conditions and for which decision. It connects evaluation to the work a reader intends to do.",
  check:{
    question:"The team buys an infrared camera and wants to flag water damage. Can it start from the published 0.50 result? What test would justify a threshold for the new job?",
    answer:"The 0.50 result covers visible dents under the original test. For water damage, collect infrared images with an independent inspection reference that distinguishes damaged and intact boxes. At candidate thresholds, measure both missed damage and unnecessary reviews, including groups with different packaging or camera conditions."
  }
};
