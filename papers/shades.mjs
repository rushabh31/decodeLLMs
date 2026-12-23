export default {
  id:'shades',
  title:'Gender Shades: Intersectional Accuracy Disparities in Commercial Gender Classification',
  authors:'Joy Buolamwini and Timnit Gebru',
  source:'https://proceedings.mlr.press/v81/buolamwini18a.html',
  year:2018,
  intro:"Begin with bar codes and a scanner so the counting is visible. Then follow how Buolamwini and Gebru use the same distinction to audit commercial programs that give a face one of two labels.",
  sections:[
    {
      heading:"What can change while every group’s error stays fixed?",
      text:"Suppose the scanner misses 40 of 100 glossy narrow labels and 5 of 100 others. Include 10 glossy narrow labels and 90 others in a test. The expected misses are 4 plus 4.5, or 8.5 per hundred on average. Include 20 glossy narrow ones and 80 others and the expected total becomes 8 plus 4, or 12. Neither individual failure rate moved. Only the kind of label you tested more often changed.",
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
        note:"Give glossy narrow labels a bigger share of the test. The scanner misses them at the same rate as before, but they now count for more in the total.",
        readout:v=>v+'% glossy narrow stickers gives '+(5+.35*v).toFixed(1)+'% overall error.'
      },
      aside:{
        title:'How the average is weighted',
        formula:'Overall error = Σ(group share × group error)',
        body:"Within each mutually exclusive group, multiply the group fraction by its error rate. Add the products for the pooled rate. At 10% glossy narrow, 0.10 × 40% + 0.90 × 5% = 8.5%."
      }
    },
    {
      heading:"Which denominator identifies a failure rate?",
      text:"Give the scanner 100 labels from each of four combinations of finish and width. Suppose it misses 55 of 400, for a combined rate of 13.75%. Now highlight glossy narrow. The group gets 100 tries and 40 misses, so its own error rate is 40%. If you divide the same 40 misses by 55, you learn that it made about 73% of all the mistakes.\nThe number you divide by is the **denominator**. Using all glossy narrow trials answers how risky one of those labels is. Using all mistakes answers where the mistakes in this test came from.",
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
        note:"Invented balanced groups and scan counts. Follow the 40 misses in group through the two denominators.",
        readout:v=>['Matte wide','Matte narrow','Glossy wide','Glossy narrow'][v-1]+' has '+(v===4?40:5)+' misses per 100 tests. The four cells still add to 55 misses.'
      },
      after:"If you report both glossy groups together, add 40 narrow-label misses and 5 wide-label misses. That gives 45 misses in 200 tries, or 22.5%. The reported rate hides which width was harder to scan."
    },
    {
      heading:"Which combination gets hidden by pooling?",
      text:"Combine all narrow stripes and you get 45 misses in 200 tests. Combine all glossy stickers and that group also has a 22.5% error rate. Either summary blends the difficult glossy narrow case with an easier group. Both narrow matte and glossy wide miss only five of their own 100.\nShowing the combination of conditions exposes where the mistakes occur. An **intersectional audit** breaks out groups defined by multiple dimensions at once. These counts establish a pattern, while explaining its cause would require further evidence.",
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
        note:"Invented four-group test. Switching the summary redistributes the same misses into different denominators.",
        readout:v=>['All stickers, 13.75% error.','Matte 5%, glossy 22.5%.','Wide 5%, narrow 22.5%.','Glossy narrow stickers have 40% error. The other three groups each have 5%.'][v-1]
      }
    },
    {
      heading:"Who was included in the face benchmark?",
      text:"The researchers inspected two existing test sets for face software. They labeled 79.6% of the faces in IJB-A and 86.2% in Adience as lighter-skinned. The researchers assembled the **Pilot Parliaments Benchmark** (PPB) from official portraits of 1,270 parliamentarians in six countries to provide stronger coverage of the combinations they planned to examine.\nThey grouped Fitzpatrick types I–III and IV–VI as lighter and darker. PPB skin-type labels were dermatologist-confirmed. The binary female and male labels describe perceived gender within the products’ two available choices. These are the audit’s categories and sample, so their composition should not be assumed to match a deployed service’s population.",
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
        note:"Published compositions in Table 3. PPB was selected for comparison and has more even coverage by the two skin-type groups.",
        readout:v=>['Adience reports 302 darker-skin-group examples out of the 2,194 examined.','IJB-A reports 102 darker-skin-group examples out of 500.','PPB reports 589 darker-skin-group examples out of 1,270.'][v-1]
      }
    },
    {
      heading:"Which product errors did the average hide?",
      text:"The authors sent the PPB images to Microsoft, Face++ and IBM in 2017. IBM’s overall error was 12.1%. Within the group labeled darker-skinned female it missed 34.7%, versus 0.3% within the lighter-skinned male group. The group-rate gap is 34.4 percentage points. The darker-skinned female group was 21.3% of PPB and had the highest error on all three evaluated services.\nTable 5 rechecks South African portraits with more comparable image conditions and finds the same group has the highest error. The study quantifies differences on its labels and photos. It lacks the vendors’ training data and cannot identify which modeling or collection choices produced the differences.",
      after:"The measured gap applies to official portraits and the service versions evaluated in April and May 2017. A photograph with a binary label does not establish a person’s gender identity.",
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
        note:"Reported Table 4 errors against the audit’s perceived labels. The selector compares two of the four intersections.",
        readout:v=>['Microsoft: 20.8 percentage points separate the two groups.','Face++: the gap between these groups is 33.7 percentage points.','IBM: the gap between these groups is 34.4 percentage points.'][v-1]
      }
    }
  ],
  takeaway:"Count errors separately within each combination of conditions. The overall rate also depends on how many examples the test gives each group.",
  check:{
    question:"A kiosk’s overall error falls after removing most glossy narrow stickers. How could you tell whether the underlying scanner improved?",
    answer:"Compare the before and after miss rates within each original group under the same conditions. Then recompute both overall rates with the same chosen mix, such as 100 stickers of each combination. If each group’s miss rate is unchanged, the lower published rate came from testing fewer of the difficult cases. A tie in the fixed-weight means alone can hide offsetting changes within groups."
  }
};
