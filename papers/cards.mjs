export default {
  id:'cards',
  title:'Model Cards for Model Reporting',
  authors:'Margaret Mitchell et al.',
  source:'https://arxiv.org/abs/1810.03993',
  year:2018,
  intro:'A parcel scanner says a box looks damaged. Before using that score to send boxes for inspection, what would you want to know about the model and how it was tested?',
  sections:[
    {
      heading:'Write down the job the model was tested for',
      text:'Imagine a warehouse camera that scores visible dents. A high score sends the parcel to a worker for a closer look. A **model card** is a short report that travels with a trained model. It identifies the version, intended users and uses, the conditions it was tested under, and foreseeable uses that fall outside the tests.',
      figure:{
        alt:'A parcel enters a camera station. A score sends it toward a worker’s review or the shipping belt.',
        h:230,
        draw:(v,g)=>{
          const {rect,text,circle,path,line,flow}=g;
          let svg=rect(15,144,291,13,'#202238',5);
          for(let i=0;i<9;i++) svg+=circle(27+32*i,166,8,'#e6ddff','#6746ce',2);
          svg+=path('M43 95 L88 72 L139 95 L139 141 H43 Z','#c34e0e',2,'#ffe1bd');
          svg+=path('M43 95 H79 L88 101 L99 95 H139 M88 72 V86','#c34e0e',2);
          svg+=path('M186 130 V49 Q186 38 198 38 H250 V52 H200 V130','#285db5',6);
          svg+=rect(225,46,50,36,'#dceaff',6,'#285db5',2)+circle(248,64,8,'#285db5')+path('M236 82 L220 127 L275 127 L260 82','#285db5',1.5,'#dceaff');
          svg+=flow(297,117,361,117);
          svg+=circle(399,117,29,'#e6ddff','#6746ce',2)+text(399,125,'0.78',22,'#4935a0',700);
          svg+=path('M428 117 H452 Q465 117 465 100 V74 H492','#6746ce',3);
          svg+=path('M428 117 H452 Q465 117 465 134 V159 H492','#686982',2.5);
          svg+=path('M507 35 H561 L569 45 V91 H507 Z','#00796e',2,'#c8f2e6');
          svg+=path('M518 63 l 8 7 l 12 -14 M541 64 h 18 M518 80 h 41','#00796e',2.5);
          svg+=path('M500 144 H583 V165 H500 Z M583 149 H603 L614 156 V165 H583 Z','#285db5',2,'#dceaff');
          svg+=circle(519,169,7,'#285db5')+circle(599,169,7,'#285db5');
          return svg+text(88,208,'Parcel',23)+text(248,208,'Camera',23)+text(400,208,'Score',23)+text(542,118,'Review',22,'#00796e',700)+text(560,208,'Ship',23,'#285db5',700);
        },
        note:'Fictional parcel workflow. The intended use is to prioritize human inspection for visible dents.'
      }
    },
    {
      heading:'Move the line between two decisions',
      text:'A **decision threshold** is the score at which the model flags a parcel. A lower threshold can send more intact parcels to the reviewer. A higher threshold can let more damaged parcels pass. A card needs the threshold and a description of which mistake matters for the intended use.',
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
        note:'Ten fictional test parcels. Pink marks a mistake against the inspection labels.',
        readout:v=>[22,51,64,78,88].filter(score=>score<v).length+' of 5 dented parcels missed · '+[12,30,45,55,74].filter(score=>score>=v).length+' of 5 intact parcels flagged.'
      }
    },
    {
      heading:'Report where the misses happen',
      text:'A **factor** is a condition that could affect performance, such as lighting or camera angle. At a 60% threshold, the parcel demo misses two of five dents. Both misses come from the dim-light photos. Reporting the count and the number tested in each group lets someone judge whether their warehouse resembles the evaluation. Small groups also make the estimated error more uncertain.',
      figure:{
        alt:'Missed dents broken down by bright and dim lighting, with the number of dented test parcels in each group.',
        label:'Flag at this score or higher (%)',min:25,max:90,step:5,value:60,h:220,
        draw:(v,g)=>{
          const {text,rect,circle,path}=g;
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
          return svg+text(320,206,'Scores for dented parcels',22,'#686982',600);
        },
        note:'Five dented parcels from the same fictional test. Pink marks scores below the threshold.',
        readout:v=>[64,78,88].filter(n=>n<v).length+' of 3 dents missed in bright light · '+[22,51].filter(n=>n<v).length+' of 2 dents missed in dim light.'
      },
      aside:{
        title:'Give the denominator for each error',
        formula:'False negative rate = missed positives ÷ actual positives',
        body:'Here a positive is a real dent. The false positive rate instead divides intact parcels sent to review by the number of intact parcels tested. Which rate matters depends on what happens after the decision.',
        ref:'Section 4.4'
      }
    },
    {
      heading:'Refresh the report for each version',
      text:'The paper’s Figure 3 compares versions 1 and 5 of Perspective API’s toxicity model. The authors swapped identity terms into templated comments and measured how well each model separated toxic from non-toxic comments for each identity term, against a background of comments with other terms. Several terms that performed poorly in version 1 scored better in version 5. This evaluation used a small set of synthetic comment patterns, so the card described its coverage limits.',
      after:'The card lists assisting human moderators as an intended use. It lists fully automated moderation as out of scope.',
      figure:{
        alt:'A set of comment templates is applied to both toxicity model versions and reported on the same card.',
        h:198,
        draw:(v,g)=>{
          const {text,rect,line,path,flow,circle}=g;
          let svg='';
          for(let i=0;i<3;i++){
            const y=20+i*45;
            svg+=path('M22 '+y+' H181 V'+(y+31)+' H42 L28 '+(y+38)+' V'+(y+31)+' H22 Z','#285db5',2,'#dceaff');
            svg+=line(41,y+15,71,y+15,'#285db5',3)+rect(79,y+8,51,14,'#6746ce',3)+line(138,y+15,164,y+15,'#285db5',3);
          }
          svg+=path('M193 78 H216 Q228 78 228 63 V43 H247 M193 78 H216 Q228 78 228 91 V115 H247','#6746ce',3);
          svg+=rect(253,21,123,42,'#ffdeeb',9)+text(314,50,'Version 1',22,'#b52e62',700);
          svg+=rect(253,94,123,42,'#c8f2e6',9)+text(314,123,'Version 5',22,'#00796e',700);
          svg+=path('M383 42 H406 Q421 42 421 60 V80 H450 M383 115 H406 Q421 115 421 100 V80','#6746ce',3);
          svg+=flow(437,80,480,80);
          svg+=rect(491,15,125,132,'#f6f2ff',6,'#6746ce',2)+line(508,47,595,47,'#6746ce',3)+line(508,63,578,63,'#6746ce',3);
          svg+=circle(515,92,5,'#b52e62')+line(528,92,591,92,'#b52e62',3)+circle(515,118,5,'#00796e')+line(528,118,591,118,'#00796e',3);
          return svg+text(101,179,'Templates',23)+text(321,179,'Same test',23)+text(552,179,'Model card',23);
        },
        note:'Illustration of the evaluation design in Figure 3. The paper’s ranking measure, pinned AUC, summarizes this separation across decision thresholds.'
      }
    }
  ],
  check:{
    question:'A warehouse wants to use the parcel model to detect water damage with a new infrared camera. What evidence should it look for?',
    answer:'Look for tests that cover water damage and the infrared camera, plus results at the planned decision threshold. The visible-dent test with the old camera cannot answer how that setup will perform.'
  }
};
