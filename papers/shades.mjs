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
      text:'Imagine testing a library kiosk on book stickers. It misreads 5% of most stickers and 40% of glossy stickers with narrow stripes. If that troublesome combination is rare in your test, its errors barely move the average. Change the mix while holding both error rates fixed.',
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
      heading:'Look where conditions overlap',
      text:'Now test 100 stickers of each kind. Sorting by finish gives glossy stickers a 22.5% error rate. Sorting by stripe width gives narrow stickers the same rate. Pairing finish and width isolates the 40% group. An **intersectional audit** likewise measures errors where characteristics overlap.',
      figure:{
        alt:'The same toy sticker test shown pooled, separated by finish, separated by stripe width, or separated by both.',
        label:'Reporting view',min:1,max:4,step:1,value:4,h:256,
        draw:(v,g)=>{
          const {rect,text,line}=g;
          const labels=[['All stickers'],['Matte','Glossy'],['Wide','Narrow'],['Matte wide','Matte narrow','Glossy wide','Glossy narrow']][v-1];
          const rates=[[13.75],[5,22.5],[5,22.5],[5,5,5,40]][v-1];
          let svg=text(20,31,['Pooled error','By finish','By stripe width','By finish and width'][v-1],24,'#202238',700,'start');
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
      text:'Buolamwini and Gebru compared the skin-type mix of existing face datasets and built the **Pilot Parliaments Benchmark** (PPB). It contained official profile photos of 1,270 parliamentarians from six countries. The authors grouped Fitzpatrick skin types I–III as lighter and IV–VI as darker. They used binary female and male labels reflecting perceived gender, the categories available in the tested systems.',
      figure:{
        alt:'Lighter and darker skin type shares on three face datasets, from Table 3.',
        h:208,
        draw:(v,g)=>{
          const {rect,text}=g;
          let svg=text(308,30,'Lighter skin types',22,'#4935a0',700)+text(537,30,'Darker skin types',22,'#00796e',700);
          for(const [i,[name,lighter,darker]] of [['Adience',86.2,13.8],['IJB-A',79.6,20.4],['PPB',53.6,46.4]].entries()){
            const y=48+i*50,x=135,width=480,m=width*lighter/100;
            svg+=text(115,y+24,name,23,'#202238',650,'end')+rect(x,y,m,34,'#e6ddff',0)+rect(x+m,y,width-m,34,'#c8f2e6',0);
            svg+=text(x+m/2,y+24,lighter+'%',22,'#4935a0')+text(x+m+(width-m)/2,y+24,darker+'%',21,'#00796e');
          }
          return svg;
        },
        note:'Published dataset composition from Table 3. PPB had more even coverage by these two skin-type groups.'
      }
    },
    {
      heading:'The gap that the average hid',
      text:'On PPB, IBM’s overall error was 12.1%. Its error was 34.7% for participants labeled darker-skinned female and 0.3% for those labeled lighter-skinned male, a gap of 34.4 percentage points. The three services all had their highest error in the darker-skinned female group, which made up 21.3% of the benchmark.',
      after:'The study tested specific systems in April and May 2017 on mostly posed, official photographs. Its categories cannot capture the full range of gender identities, and its results describe performance against the benchmark labels in that setting.',
      figure:{
        alt:'Table 4 error rates for the darker-skinned female and lighter-skinned male groups across three services.',
        h:254,
        draw:(v,g)=>{
          const {rect,text,line,circle}=g;
          let svg=text(630,28,'Classification error',23,'#202238',700,'end');
          svg+=circle(24,57,7,'#b52e62')+text(40,64,'Darker-skinned female',21,'#b52e62',650,'start');
          svg+=circle(348,57,7,'#00796e')+text(365,64,'Lighter-skinned male',21,'#00796e',650,'start');
          for(const [i,[name,a,b]] of [['Microsoft',20.8,0],['Face++',34.5,.8],['IBM',34.7,.3]].entries()){
            const y=87+54*i;
            svg+=text(118,y+23,name,22,'#202238',650,'end')+rect(139,y,397,13,'#f6f1f8',5)+rect(139,y+25,397,13,'#edf7f5',5);
            svg+=rect(139,y,9.925*a,13,'#b52e62',5);
            svg+=b?rect(139,y+25,9.925*b,13,'#00796e',2):line(139,y+25,139,y+38,'#00796e',2);
            svg+=text(611,y+13,a.toFixed(1)+'%',21,'#b52e62',650,'end')+text(611,y+38,b.toFixed(1)+'%',21,'#00796e',650,'end');
          }
          return svg;
        },
        note:'Two of the four paired groups in Table 4. The darker-skinned female group had the highest error on each service.'
      }
    }
  ],
  check:{
    question:'Your kiosk’s overall error fell after you removed most glossy narrow stickers. What would you check before claiming it improved?',
    answer:'Compare the error rates for each combination of finish and stripe width under the same test conditions. Changing the test mix alone can lower the overall rate.'
  }
};
