export default {
  id:'shades',
  title:'Gender Shades: Intersectional Accuracy Disparities in Commercial Gender Classification',
  authors:'Joy Buolamwini and Timnit Gebru',
  source:'https://proceedings.mlr.press/v81/buolamwini18a.html',
  year:2018,
  intro:'A scanner passes most tests and still fails on one kind of label. How did an audit use that same insight to uncover large error gaps in commercial facial analysis?',
  sections:[
    {
      heading:'The average depends on what you test',
      text:'A library tests a checkout scanner on 100 stickers. Most are easy to scan. The scanner misreads 5% of those stickers and 40% of the glossy ones with narrow stripes. If only 10 of the 100 stickers are glossy and narrow, we expect 4 misses among those 10 and about 4.5 among the other 90. Together that is an expected 8.5 misses per 100.\n\nTry doubling the share of glossy narrow stickers. The overall error goes up because the test spends more time on difficult cases. Both error rates stay fixed.\nAt 20 glossy narrow stickers, the expected misses are 20 × .40 = 8 in that group and 80 × .05 = 4 elsewhere. Together that is 12 per 100. The slider changed the mixture, so comparing the two overall numbers would give a misleading picture of whether the scanner itself changed.',
      figure:{
        alt:'Example book stickers feed into a scanner. Their proportions determine the overall error rate.',
        label:'Glossy narrow stickers in the test (%)',min:5,max:50,step:5,value:10,h:224,
        draw:(v,g)=>{
          const {text,rect,line,path,flow}=g;
          let svg='';
          for(const [i,x] of [20,96,172,248].entries()){
            const glossy=i>1;
            svg+=rect(x,38,60,73,glossy?'#ffdeeb':'#dceaff',7)+rect(x+8,59,44,36,'#ffffff',4);
            for(let j=0;j<7;j++) svg+=line(x+13+5*j,65,x+13+5*j,89,'#202238',i%2?1.5:3.5);
            if(glossy) svg+=path('M'+(x+42)+' 46 l 4 8 l 8 3 l -8 3 l -4 8 l -4 -8 l -8 -3 l 8 -3 Z','#b52e62',1.5,'#ffffff');
          }
          const overall=(5+.35*v).toFixed(1);
          svg+=flow(325,74,398,74)+rect(417,41,198,65,'#202238',12)+rect(432,61,168,7,'#c8f2e6',3)+text(516,92,'Overall error',23,'#ffffff');
          svg+=text(516,146,overall+'%',34,'#202238',700);
          svg+=rect(20,158,304,20,'#dceaff',6)+rect(324-3.04*v,158,3.04*v,20,'#b52e62',5);
          return svg+text(172,206,v+'% glossy narrow',23,'#b52e62',700);
        },
        note:'Fictional scanner and error rates. The pink part is the share of test stickers in the highest-error group.',
        readout:v=>v+'% glossy narrow stickers gives '+(5+.35*v).toFixed(1)+'% overall error.'
      },
      aside:{
        title:'How the average is weighted',
        formula:'Overall error = Σ(group share × group error)',
        body:'Multiply the fraction of test cases in each mutually exclusive group by its error rate, then add the products. For 10% glossy narrow stickers, the calculation is 0.10 × 40% + 0.90 × 5% = 8.5%.'
      }
    },
    {
      heading:'Count each combination',
      text:'For the next test, the library sets out 100 stickers of each kind. Each test either reads the right code or fails. The four groups produce 55 misses out of 400 scans, so overall error is 13.75%. Here is where those 55 misses came from.\nEach block of 100 creates a within-group denominator. Count the misses in the highest-error box, then count all misses. Forty of 100 describes the error rate for one combination. Forty of 55 describes how much that group contributes to the error total. Both are computable from the same test.',
      figure:{
        alt:'A grid of four sticker groups shows five misses for each of three combinations and forty misses for glossy narrow stickers.',
        label:'Intersection to inspect',min:1,max:4,step:1,value:4,
        h:237,
        draw:(v,g)=>{
          const {rect,text,line,path}=g;
          let svg=text(297,35,'Wide stripes',23,'#285db5',700)+text(510,35,'Narrow stripes',23,'#285db5',700);
          for(const [row,finish] of ['Matte','Glossy'].entries()){
            const y=59+row*77;
            svg+=text(124,y+32,finish,24,'#202238',650,'end');
            for(let col=0;col<2;col++){
              const x=162+216*col,high=row===1&&col===1,selected=row*2+col===v-1,ink=high?'#b52e62':'#285db5';
              svg+=rect(x,y,201,64,high?'#ffdeeb':'#dceaff',7,selected?'#6141c8':'none',selected?4:0)+rect(x+10,y+11,47,42,'#fff',5);
              for(let k=0;k<7;k++)svg+=line(x+15+k*6,y+17,x+15+k*6,y+47,'#202238',col?1.5:3);
              if(row)svg+=path('M'+(x+49)+' '+(y+6)+' l3 6 l6 3 l-6 3 l-3 6 l-3-6 l-6-3 l6-3 Z','#b52e62',1.2,'#fff');
              svg+=text(x+127,y+39,high?'40 / 100':'5 / 100',25,ink,700);
            }
          }
          return svg+text(317,226,'Misses / stickers scanned',22,'#686982',600);
        },
        note:'Fictional scan counts. Forty of the 55 misses come from just one of the four groups.',
        readout:v=>['Matte wide','Matte narrow','Glossy wide','Glossy narrow'][v-1]+' has '+(v===4?40:5)+' misses per 100 tests. The four cells still add to 55 misses.'
      },
      after:'For 100 glossy narrow stickers there are 40 misses. For 100 glossy wide stickers there are five. If the library tested only glossy stickers and skipped the width breakdown, the count would be 45 misses out of 200, or 22.5%.'
    },
    {
      heading:'Look where conditions overlap',
      text:'The same calculation gives narrow stickers a 22.5% error rate when you pool both finishes. Slide between views to see what each report lets you conclude. The wide-glossy and narrow-matte results suggest that neither feature on its own is enough to explain where failures concentrate. An **intersectional audit** applies this idea to groups defined by more than one characteristic at a time.\nThe glossy-wide and narrow-matte stickers both have only five misses. An analysis that groups by finish alone will add shiny-wide and shiny-narrow cases. Grouping by stripe width alone does something similar. Break out two conditions together and a figure can show exactly where the high rate sits.',
      figure:{
        alt:'The same toy sticker test shown pooled, separated by finish, separated by stripe width, or separated by both.',
        label:'Reporting view',min:1,max:4,step:1,value:4,h:256,
        draw:(v,g)=>{
          const {rect,text,line}=g;
          const labels=[['All stickers'],['Matte','Glossy'],['Wide','Narrow'],['Matte wide','Matte narrow','Glossy wide','Glossy narrow']][v-1];
          const rates=[[13.75],[5,22.5],[5,22.5],[5,5,5,40]][v-1];
          let svg=text(20,31,['Pooled error','By finish','By stripe width','By finish and width'][v-1],24,'#202238',700,'start');
          for(let i=0;i<4;i++){
            const group=v===1?0:v===2?Math.floor(i/2):v===3?i%2:i;
            svg+=rect(554+(i%2)*25,9+Math.floor(i/2)*20,23,18,['#dceaff','#e6ddff','#c8f2e6','#ffdeeb'][group],2);
          }
          for(let i=0;i<labels.length;i++){
            const y=54+(4-labels.length)*18+i*40;
            const color=rates[i]>=22.5?'#b52e62':'#285db5';
            svg+=text(196,y+19,labels[i],22,'#202238',600,'end')+rect(214,y,320,23,'#f3f2fb',6)+rect(214,y,8*rates[i],23,color,6)+text(620,y+19,rates[i]+'%',23,color,700,'end');
          }
          return svg+line(214,218,534,218,'#686982',1.5)+text(214,245,'0%',21,'#686982')+text(534,245,'40%',21,'#686982');
        },
        note:'Fictional test with 400 stickers. A change in reporting groups reveals a pattern in the same errors.',
        readout:v=>['All stickers, 13.75% error.','Matte 5%, glossy 22.5%.','Wide 5%, narrow 22.5%.','Glossy narrow stickers have 40% error. The other three groups each have 5%.'][v-1]
      }
    },
    {
      heading:'Build a test with room for each group',
      text:'A test set needs enough examples in each group to measure its error rate. Buolamwini and Gebru examined two existing face datasets. Lighter skin types made up nearly four-fifths of one and more than four-fifths of the other. The researchers assembled the **Pilot Parliaments Benchmark** (PPB) using official photos of 1,270 parliamentarians from six countries.\n\nThe audit grouped Fitzpatrick skin types I–III as lighter and IV–VI as darker, with dermatologist-confirmed labels for PPB. Its binary female and male labels reflected perceived gender, matching the two categories offered by the systems at the time. Pairing the two dimensions gave four groups for the error comparisons.\nInspect the transitions between the earlier benchmarks and the audit benchmark. The audit seeks substantial coverage of each combination so the high-error groups are visible. Its sample of official photographs was designed for comparison. It cannot determine how common each group is in an arbitrary service’s deployment setting.',
      figure:{
        alt:'Lighter and darker skin type shares on three face datasets, from Table 3.',
        label:'Benchmark in focus',min:1,max:3,step:1,value:3,
        h:208,
        draw:(v,g)=>{
          const {rect,text}=g;
          let svg=text(308,30,'Lighter skin types',22,'#4935a0',700)+text(537,30,'Darker skin types',22,'#00796e',700);
          for(const [i,[name,lighter,darker]] of [['Adience',86.2,13.8],['IJB-A',79.6,20.4],['PPB',53.6,46.4]].entries()){
            const y=48+i*50,x=135,width=480,m=width*lighter/100;
            if(i===v-1)svg+=rect(10,y-5,615,44,'#f2ecfa',6,'#6141c8',2);
            svg+=text(115,y+24,name,23,'#202238',650,'end')+rect(x,y,m,34,'#e6ddff',0)+rect(x+m,y,width-m,34,'#c8f2e6',0);
            svg+=text(x+m/2,y+24,lighter+'%',22,'#4935a0')+text(x+m+(width-m)/2,y+24,darker+'%',21,'#00796e');
          }
          return svg;
        },
        note:'Published dataset composition from Table 3. PPB had more even coverage by these two skin-type groups.',
        readout:v=>['Adience reports 302 darker-skin-group examples out of the 2,194 examined.','IJB-A reports 102 darker-skin-group examples out of 500.','PPB reports 589 darker-skin-group examples out of 1,270.'][v-1]
      }
    },
    {
      heading:'The gap that the average hid',
      text:'The researchers sent the benchmark photographs to Microsoft, Face++ and IBM. They compared each returned label with the study label. On PPB, IBM’s overall error was 12.1%. Its error was 34.7% for participants labeled darker-skinned female and 0.3% for those labeled lighter-skinned male. Subtract those rates to get a gap of 34.4 percentage points.\n\nThe darker-skinned female group made up 21.3% of the benchmark and had the highest error on all three services. That finding concerns errors within a group, with the number of classified faces in that group as the denominator.\nRead the labels and the denominator together. This reported difference compares classification errors for two labeled groups in the study’s sample. It does not tell you which individual images will be misclassified, how the services were trained, or how a current version would perform under new conditions.',
      after:'Table 5 repeats the analysis for the South African photos, which had more comparable image conditions. The same group had the highest error there too. The study lacked access to the vendors’ training data, so it could measure the gap without identifying what produced it. The findings cover the systems tested in April and May 2017, official photographs and the paper’s limited labels. A photograph and these categories cannot establish a person’s gender identity.',
      figure:{
        alt:'Table 4 error rates for the darker-skinned female and lighter-skinned male groups across three services.',
        label:'Service to compare',min:1,max:3,step:1,value:3,
        h:254,
        draw:(v,g)=>{
          const {rect,text,line,circle}=g;
          let svg=text(630,28,'Classification error',23,'#202238',700,'end');
          svg+=circle(24,57,7,'#b52e62')+text(40,64,'Darker-skinned female',21,'#b52e62',650,'start');
          svg+=circle(348,57,7,'#00796e')+text(365,64,'Lighter-skinned male',21,'#00796e',650,'start');
          for(const [i,[name,a,b]] of [['Microsoft',20.8,0],['Face++',34.5,.8],['IBM',34.7,.3]].entries()){
            const y=87+54*i;
            if(i===v-1)svg+=rect(10,y-7,610,49,'#f6f2ff',6,'#6141c8',2);
            svg+=text(118,y+23,name,22,'#202238',650,'end')+rect(139,y,397,13,'#f6f1f8',5)+rect(139,y+25,397,13,'#edf7f5',5);
            svg+=rect(139,y,9.925*a,13,'#b52e62',5);
            svg+=b?rect(139,y+25,9.925*b,13,'#00796e',2):line(139,y+25,139,y+38,'#00796e',2);
            svg+=text(611,y+13,a.toFixed(1)+'%',21,'#b52e62',650,'end')+text(611,y+38,b.toFixed(1)+'%',21,'#00796e',650,'end');
          }
          return svg;
        },
        note:'Two of the four paired groups in Table 4. The darker-skinned female group had the highest error on each service.',
        readout:v=>['Microsoft: 20.8 percentage points separate the two groups.','Face++: the gap between these groups is 33.7 percentage points.','IBM: the gap between these groups is 34.4 percentage points.'][v-1]
      }
    }
  ],
  takeaway:'Choose a test that gives each group enough coverage, then report the error rates at the intersections that matter.',
  check:{
    question:'Your kiosk’s overall error fell after you removed most glossy narrow stickers. What would you check before claiming it improved?',
    answer:'Retest the same four sticker groups and divide misses by scans within each group. If those rates stayed fixed, the reported improvement can come entirely from testing fewer stickers in the hardest group.\nMake the comparison two ways. First, compute misses divided by scans in each of the four groups using the same conditions. Then recompute the overall rates under a fixed test mix, such as one hundred examples per group. If the two fixed-mix results tie, a changing sample share explains the apparent gain.'
  }
};
