export default [
  {
    section:1, refs:[['1',4]],
    label:'Country pair',min:1,max:3,step:1,value:1,h:202,
    alt:'Three pairs of countries contributing posed portraits to Pilot Parliaments, with selectable country names and schematic portrait framing.',
    note:'Figure 1 groups example photographs and averages by country pair. The frames here are schematic and contain no participant images.',
    draw:(v,g)=>{
      const {rect,text,line,path,circle}=g;
      const pairs=[['Rwanda','Finland'],['Senegal','Iceland'],['South Africa','Sweden']];
      let art='';
      for(const [i,[a,b]] of pairs.entries()){
        const y=32+52*i, active=i===v-1,ink=active?'#6746ce':'#9595aa', fill=active?'#e6ddff':'#f5f4fa';
        art+=line(251,y+20,390,y+20,ink,active?4:2);
        for(const [x,name] of [[19,a],[398,b]]){
          art+=rect(x,y,223,43,fill,6)+rect(x+10,y+7,30,29,'#fff',2,ink,1.5)
            +circle(x+25,y+17,4,ink)+path('M'+(x+18)+' '+(y+29)+' q7 -10 14 0',ink,2)
            +text(x+129,y+28,name,23,ink,700);
        }
      }
      return art+text(131,21,'African parliaments',21,'#202238',700)+text(510,21,'European parliaments',21,'#202238',700);
    },
    readout:v=>['Rwanda and Finland','Senegal and Iceland','South Africa and Sweden'][v-1]+' illustrate where the audit obtained official portraits. Country is not an individual skin-type label.'
  },
  {
    section:1,refs:[['2',5]],
    label:'Highlight audit region',min:1,max:2,step:1,value:1,h:246,
    alt:'Schematic geography places study countries in Africa and northern Europe, without assigning skin-type labels to anyone.',
    note:'Figure 2 used broad geographic variation to motivate sampling from several regions. This map instead locates the audit countries. It does not assign a skin type to a country or person.',
    draw:(v,g)=>{
      const {text,rect,path,circle,line}=g;
      const north=v===1,color=north?'#285db5':'#00796e';
      let art=rect(25,14,366,216,'#edf5ff',10)+line(28,135,388,135,'#aac2e3',1.5)
       +path('M148 76 L141 58 L154 42 L171 40 L172 29 L187 23 L195 31 L191 43 L223 41 L246 29 L294 27 L337 43 L351 56 L312 65 L263 61 L231 71 L198 70 L181 82 Z','#6f91c6',2,north?'#dceaff':'#f3f1f6')
       +path('M155 80 L205 81 L219 94 L244 105 L254 116 L231 138 L218 173 L201 198 L183 194 L171 162 L166 135 L144 122 L133 104 Z','#69a497',2,north?'#f3f1f6':'#c8f2e6')
       +path('M241 174 l7 -12 l6 2 l-2 20 l-10 9 z','#69a497',2,'#c8f2e6');
      const groups=[[[156,29],[190,28],[201,33]],[[143,108],[206,139],[197,188]]];
      for(const [i,pins] of groups.entries())for(const [x,y] of pins)art+=circle(x,y,i+1===v?6:3,i+1===v?color:'#a1a3b4','#fff',1.5);
      const names=north?['Finland','Iceland','Sweden']:['Rwanda','Senegal','South Africa'];
      art+=text(516,49,north?'Northern Europe':'Africa',22,color,700);
      for(const [i,name] of names.entries())art+=circle(428,86+i*43,6,color)+text(445,94+i*43,name,22,'#202238',650,'start');
      return art;
    },
    readout:v=>v===1?'Three northern European parliaments supplied official photographs.':'Three African parliaments supplied official photographs. The paper evaluated the individual annotations, not the map.'
  },
  {
    section:1,refs:[['3',6]],
    label:'Benchmark in focus',min:1,max:3,step:1,value:3,h:218,
    alt:'Composition of the Adience, IJB-A and Pilot Parliaments benchmarks by the four intersectional categories.',
    note:'Shares transcribed from Figure 3 using its bar labels. The PPB’s displayed components sum to 99.9% because of rounding.',
    draw:(v,g)=>{
      const {rect,text,circle}=g;
      const names=['Adience','IJB-A','PPB'];
      const rows=[[7.4,6.4,44.6,41.6],[4.4,16.0,20.2,59.4],[21.3,25.0,23.3,30.3]];
      const colors=['#b52e62','#6746ce','#dceaff','#285db5'];
      let art='';
      for(const [i,row] of rows.entries()){
        const y=16+47*i;
        if(v===i+1)art+=rect(10,y-4,619,40,'#f2edff',5);
        art+=text(106,y+23,names[i],22,'#202238',v===i+1?700:500,'end');
        let x=124;
        for(const [j,s] of row.entries()){
          art+=rect(x,y,4.95*s,31,colors[j],0);
          if(s>=13)art+=text(x+2.475*s,y+22,s.toFixed(1)+'%',20,j===2?'#202238':'#ffffff',700);
          x+=4.95*s;
        }
      }
      for(const [i,lab] of ['Darker female','Darker male','Lighter female','Lighter male'].entries()){
        const x=20+(i%2)*309,y=168+Math.floor(i/2)*33;
        art+=circle(x+8,y-7,7,colors[i],i===2?'#285db5':'none')+text(x+22,y,lab,21,'#202238',650,'start');
      }
      return art;
    },
    readout:v=>['Adience: 7.4% darker female, 6.4% darker male, 44.6% lighter female, 41.6% lighter male.','IJB-A: 4.4% darker female, 16.0% darker male, 20.2% lighter female, 59.4% lighter male.','PPB: 21.3% darker female, 25.0% darker male, 23.3% lighter female, 30.3% lighter male.'][v-1]
  },
  {
    section:3,refs:[],
    label:'Audited service',min:1,max:3,step:1,value:1,h:239,
    alt:'Select one of the audited services to compare the four PPB classification error rates.',
    note:'Exact rates from Table 4. The baseline and bar scale stay fixed across services.',
    draw:(v,g)=>{
      const {text,rect,line}=g;
      const [vendor,rates]=[['Microsoft',[20.8,6,1.7,0]],['Face++',[34.5,.7,9.8,.8]],['IBM',[34.7,12,7.1,.3]]][v-1];
      let art=text(618,28,vendor,24,'#4935a0',700,'end');
      for(const [i,label] of ['Darker female','Darker male','Lighter female','Lighter male'].entries()){
        const y=44+i*43,ink=i===0?'#b52e62':'#285db5',n=rates[i];
        art+=text(181,y+23,label,22,'#202238',600,'end')+rect(197,y,342,27,'#f1eef8',5);
        if(n)art+=rect(197,y,342*n/40,27,ink,5);
        art+=text(620,y+23,n.toFixed(1)+'%',22,ink,700,'end');
      }
      return art+line(197,37,197,202,'#88869c',1.5)+text(198,228,'0%',20,'#686982')+text(539,228,'40%',20,'#686982');
    },
    readout:v=>['Microsoft: highest group 20.8%, overall 6.3%.','Face++: highest group 34.5%, overall 10.0%.','IBM: highest group 34.7%, overall 12.1%.'][v-1]
  },
  {
    section:4,refs:[],
    label:'Benchmark subset',min:1,max:2,step:1,value:1,h:234,
    alt:'Compare error in the darker female group on the full benchmark and the South African subset at a fixed bar scale.',
    note:'Tables 4 and 5. The subset compares services on photographs with more consistent lighting and pose.',
    draw:(v,g)=>{
      const {text,rect,circle,line}=g;
      const rows=[[20.8,23.8],[34.5,36],[34.7,33.1]];
      let art=text(329,27,v===1?'Full benchmark':'South African subset',25,'#4935a0',700);
      for(const [i,name] of ['Microsoft','Face++','IBM'].entries()){
        const y=68+i*51,x=160+10.2*rows[i][v-1];
        art+=text(140,y+7,name,22,'#202238',650,'end')+line(160,y,568,y,'#e6ddff',13)
          +line(160,y,x,y,'#6746ce',13)+circle(x,y,10,'#6746ce')
          +text(627,y+7,rows[i][v-1].toFixed(1)+'%',22,'#4935a0',700,'end');
      }
      return art+text(160,218,'0%',20,'#686982')+text(568,218,'40%',20,'#686982');
    },
    readout:v=>v===1?'Different countries contributed photos with different conditions.':'The same group still has the highest error for all three services in this subset.'
  },
  {
    section:5,refs:[['4',11]],
    label:'Reported group in focus',min:1,max:4,step:1,value:1,h:234,
    alt:'Compare approximate box bands of IBM confidence scores between the four annotated benchmark groups.',
    note:'Approximate box positions read from Figure 4. The boxes summarize the central spread of confidence. The original also plots whiskers and low-confidence outliers.',
    draw:(v,g)=>{
      const {text,rect,line}=g;
      const bands=[[.76,.90,.995],[.94,.99,1],[.99,1,1],[.995,1,1]];
      const x=n=>216+(n-.7)*1290;
      let art='';
      for(const [i,label] of ['Darker female','Darker male','Lighter female','Lighter male'].entries()){
        const y=29+i*43,a=bands[i],ink=v===i+1?'#b52e62':'#6746ce';
        art+=text(194,y+8,label,22,'#202238',650,'end')+line(216,y,609,y,'#e8e5f2',2)
          +rect(x(a[0]),y-11,Math.max(4,x(a[2])-x(a[0])),22,v===i+1?'#ffdeeb':'#e6ddff',2,ink,2)
          +line(x(a[1]),y-10,x(a[1]),y+10,ink,3);
      }
      for(const q of [.7,.8,.9,1])art+=line(x(q),184,x(q),191,'#686982',2)+text(x(q),217,q.toFixed(1),20,'#686982');
      return art+line(216,184,605,184,'#686982',2);
    },
    readout:v=>v===1?'Confidence spreads much lower for this group. Higher confidence does not guarantee that a label is correct.':'The box is toward the top of the confidence scale. The paper also shows individual low-confidence outliers.'
  },
{
  label: "Glossy narrow stickers per 100 tests",
  min: 10,
  max: 50,
  step: 1,
  value: 10,
  h: 250,
  alt: "The same two subgroup error rates combine into different overall rates when their share changes. An equal standardized mix keeps the comparison stable.",
  note: "Fictional example using the guide’s 40% glossy narrow and 5% other-sticker error rates. Fractional expected misses represent the long-run average per 100 tests.",
  draw: (v,g)=>{

  const {text,rect,line}=g;
  const difficult=.4*v,other=.05*(100-v),total=difficult+other;
  let art=text(18,30,'Current test mix',22,'#202238',700,'start')
    +rect(20,45,600,39,'#dceaff',6)+rect(20,45,6*v,39,'#6141c8',6);
  art+=text(20+3*v,72,v,21,'#fff',700)+text(20+6*v+3*(100-v),72,100-v,21,'#235cb4',700);
  for(const [i,[n,label]] of [[total,'Current mix'],[22.5,'50 : 50 mix']].entries()){
    const y=125+i*43;
    art+=text(161,y+20,label,21,'#202238',650,'end')+rect(176,y,356,28,'#fbe7ee',5)
      +rect(176,y,356*n/40,28,'#ba3863',5)+text(619,y+20,n.toFixed(1)+'%',22,'#ba3863',700,'end');
  }
  return art+text(320,231,'Expected misses per 100 tests',21,'#202238',650);

},
  readout: v=>v+" glossy narrow tests at 40% and "+(100-v)+" other tests at 5% give expected misses of "+(.4*v+.05*(100-v)).toFixed(1)+" per 100. A common 50:50 mix gives 22.5 misses for comparison.",
  section: 2,
  refs: [

]
}
];
