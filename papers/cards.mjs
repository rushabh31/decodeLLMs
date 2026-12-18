export default {
  id:'cards',
  title:'Model Cards for Model Reporting',
  authors:'Margaret Mitchell et al.',
  source:'https://arxiv.org/abs/1810.03993v2',
  year:2018,
  intro:'A parcel scanner says a box looks damaged. Before using that score to send boxes for inspection, what would you want to know about the model and how it was tested?',
  sections:[
    {
      heading:'Write down the job the model was tested for',
      text:'At a warehouse, a camera gives each parcel a score from 0 to 1. The larger the score, the more strongly the model flags a visible dent. The warehouse wants to send likely dents to a worker, who can inspect and decide what to do. The model’s job is to prioritize that queue.\n\nA **model card** gives the team the information it needs to make that choice. It names the model version, explains the job it was built for, gives test results and says where those results apply. Here the card needs to help the warehouse pick a score at which a parcel goes to review.\nStart by naming the action. A score of .78 places one parcel above a proposed routing line. The next step is a human look at the box, not an automatic claim about every kind of damage.',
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
        note:'Fictional parcel workflow. The toy workflow routes scores of 50% or higher to a person for review.',
        readout:v=>v>=50?'A score of '+v+'% triggers worker review at the fixed 50% threshold.':'A score of '+v+'% sends the parcel to shipping at the fixed 50% threshold.'
      }
    },
    {
      heading:'Move the line between two decisions',
      text:'A **decision threshold** is the score at or above which the model flags a parcel. At 50%, the fictional model flags the 0.78 example and ships a parcel scored 0.45 without review. A score may rank parcels well without being a reliable probability of a dent.\n\nAn inspector checked ten parcels for the test. The upper row shows the five genuinely dented parcels. The lower row shows the five intact parcels. Drag the threshold from 50% up to 60%. How many dents now go straight to shipping, and how many intact parcels enter the review queue?\nAt 60%, a marker between 50% and 60% drops out of the review queue. Check which row contains it, since moving a dented parcel and moving an intact one have different consequences.',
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
      heading:'Count both mistakes at the chosen threshold',
      text:'At 50%, four of five dented parcels go to review, and one goes straight to shipping. That is one missed dent out of five, or a 20% **false negative rate**. Two of five intact parcels also go to review, a 40% **false positive rate**. These rates start from the inspector’s finding. Each denominator counts the parcels of that actual kind.\nThe missed-dent count grows from one to two, so the rate rises from 1 ÷ 5 = 20% to 2 ÷ 5 = 40%. Read those fractions before deciding whether the saved inspection is worth it.',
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
        note:'Fictional confusion matrix. Every parcel lands in one cell, and each row contains five parcels.',
        readout:v=>v===50?'Four dents go to review. One dent is missed and two intact parcels are flagged.':'Three dents go to review. Two dents are missed and one intact parcel is flagged.'
      },
      after:'At 60%, two dents are missed and one intact parcel goes to review. Raising the threshold saved one unnecessary inspection, at the cost of shipping one more dent. A team that can tolerate two unnecessary inspections but only one missed dent would pick 50% on this toy test. Ten parcels would be too few to set a production threshold.'
    },
    {
      heading:'Report where the misses happen',
      text:'Now inspect the same two misses at 60%. In bright light the model missed zero of three dents. In dim light it missed both. Lighting is a **factor** because it could change the model’s performance. Camera angle or the kind of box might matter too. If the warehouse mostly operates in dim light, the pooled result would conceal the part of the test it most needs to inspect.\n\nThe group sizes matter. A result of zero misses out of three gives much less evidence than zero misses out of 300. The paper asks for estimates of uncertainty and how those estimates were computed.\nWatch the denominator when you switch groups. The zero bright-light misses describe only three confirmed dents, while the dim-light result describes two. Include the counts so a later reviewer can see the difference in evidence.',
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
      text:'If the warehouse puts a new model version behind its camera, its scores may change even on the same parcels. Retest the chosen threshold, including the dim-light examples, before carrying over the old routing rule. The card should identify the new version and record the evidence for the new choice.\n\nFigure 3 of the paper compares versions 1 and 5 of Perspective API’s toxicity model. The authors put different identity terms into the same scripted comments and compared how well each version ranked toxic and non-toxic comments using each term against a background of comments with other terms.\nSeveral terms with poorer results in version 1 had better results in version 5. That controlled test illuminates particular errors, while the card explains that the comment templates cover a limited set of patterns.\nCompare the snapshots under the same test and ask whether a new score would put different boxes in review. A version number makes this comparison traceable if software continues changing after the card is released.',
      after:'The card lists assisting human moderators as an intended use. It lists fully automated moderation as out of scope.',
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
        note:'Illustration of the evaluation design in Figure 3. The paper’s ranking measure, pinned AUC, summarizes this separation across decision thresholds.',
        readout:v=>v===1?'Follow the shared templates through version 1. The test data and metric stay fixed for version 5.':'Follow the same templates through version 5. The model version changes, so the card records its results separately.'
      }
    }
  ],
  takeaway:'Use the card to choose a model version and threshold by checking who or what was tested, under which conditions, and how each kind of mistake was counted.',
  check:{
    question:'A warehouse wants to use the parcel model to detect water damage with a new infrared camera. What evidence should it look for?',
    answer:'Ask for results from infrared photos of water-damaged and intact parcels. Count missed damage and unnecessary reviews at the proposed threshold. The visible-dent results would support keeping that original workflow while testing the new one.\nChoose an inspection reference independent of the infrared model and record which packages are actually water-damaged. Compare the model’s decisions with those findings in the new setting. A threshold that worked for visible dents has no measured water-damage error rate until you carry out a test of that job.'
  }
};
