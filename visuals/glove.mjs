export default [
  {
    section: 1, refs: [], label: 'Context clue', min: 1, max: 4, step: 1, value: 1, h: 210,
    alt: 'A ratio selects a clue about ice or steam and its log is positioned on either side of zero.',
    note: 'The ratios use Table 1. A log turns ratios above one into positive changes and ratios below one into negative changes.',
    readout: v => ['solid · ln(8.9) ≈ +2.19','gas · ln(0.085) ≈ −2.47','water · ln(1.36) ≈ +0.31','fashion · ln(0.96) ≈ −0.04'][v-1],
    draw: (v,g) => {
      const {text,rect,circle,tag,line}=g;
      const [word,r]=[['solid',8.9],['gas',0.085],['water',1.36],['fashion',0.96]][v-1], log=Math.log(r), x=320+85*log;
      return tag(320,37,`${word}  ·  ratio ${r}`,'#e6ddff','#6746ce',254,48,25)+text(143,97,'More with steam',23,'#c34e0e')+text(494,97,'More with ice',23,'#285db5')+rect(65,115,255,32,'#ffe1bd',6)+rect(320,115,255,32,'#dceaff',6)+line(320,110,320,160)+circle(x,130,10,'#fff',log>0?'#285db5':'#c34e0e',4)+text(320,190,'0 = equally likely',23);
    }
  },
  {
    section: 2, refs: [['1',4]], label: 'Observed count', min: 1, max: 200, step: 1, value: 25, h: 233,
    alt: 'A cursor runs along the original GloVe error-weight function, rising as a three-quarter power and then flattening.',
    note: "Figure 1 and Equation 9 redrawn. Raise the count toward 100 to see the influence of a fitted error grow. Above 100 its error weight stays one.",
    readout: v => `Training weight ${Math.min(1,(v/100)**0.75).toFixed(3)}`,
    draw: (v,g) => {
      const {text,line,path,circle}=g;
      const x=n=>83+2.45*n, y=n=>+(167-116*Math.min(1,(n/100)**0.75)).toFixed(6);
      const d=Array.from({length:41},(_,i)=>`${i?'L':'M'}${x(i*5)} ${y(i*5)}`).join(' ');
      return text(94,29,'Error weight',23)+line(83,50,83,167)+line(83,167,575,167)+line(83,51,573,51,'#ddd8ec')+path(d,'#6746ce',4)+line(x(v),y(v),x(v),167,'#b52e62',2)+circle(x(v),y(v),9,'#fff','#b52e62',3)+text(51,58,'1',22)+text(51,173,'0',22)+text(83,198,'0',22)+text(328,198,'100',22)+text(573,198,'200',22)+text(320,226,'Observed count',22);
    }
  },
  {
    section: 3, refs: [], label: 'Corpus position', min: 1, max: 6, step: 1, value: 4, h: 230,
    alt: 'Repeated observations collapse into two count-table cells while a stream still contains every observation.',
    note: "The text is invented. Watch repeated appearances accumulate in one ice/context cell. Training can use that cell without revisiting the text each time.",
    readout: v => `Processed ${v} observations · ${v===1?1:2} observed types`,
    draw: (v,g) => {
      const {tag,text,arrow}=g;
      const stream=['solid','water','solid','solid','water','solid'];
      let svg=text(320,32,'Context observations for “ice”',25);
      for (const [i,w] of stream.entries()) svg+=tag(70+100*i,94,w,i<v?'#c8f2e6':'#efedf5',i<v?'#00796e':'#686982',90,40,21);
      const s=stream.slice(0,v).filter(w=>w==='solid').length;
      return svg+arrow(320,125,320,158)+tag(170,195,`solid × ${s}`,'#dceaff','#285db5',199,53,26)+tag(470,195,`water × ${v-s}`,'#dceaff','#285db5',199,53,26);
    }
  },
  {
    section: 4, refs: [['2',7],['3',9],['4',10]], label: 'Experiment panel', min: 1, max: 5, step: 1, value: 1, h: 242,
    alt: 'Switch between vector size, context width, corpus, and training time comparisons in the GloVe experiments.',
    note: "Figures 2–4 guide these comparisons. Corpus measurements come from Table 2. Width, size and timing views sketch the measured trends.",
    readout: v => ['Dimensions · most early gains come before the largest widths','Context · compare window size and left/right coverage','Corpus · increasing data changes the source too','Runtime · GloVe iterations versus CBOW negative samples','Runtime · GloVe iterations versus skip-gram negative samples'][v-1],
    draw: (v,g) => {
      const {text,rect,line,path,circle,tag}=g;
      if(v===3){
        let svg=text(320,31,'Overall analogy accuracy',25);
        for(const [i,[a,n]] of [['Wiki 2014 · 1.6B',70.3],['Wiki + news · 6B',71.7],['Common Crawl · 42B',75]].entries()){
          const y=58+i*53;svg+=text(22,y+20,a,21,'#202238',650,'start')+rect(249,y,293,25,'#efedf5',6)+rect(249,y,2.93*n,25,'#6746ce',6)+text(583,y+20,`${n}%`,23,'#6746ce');
        }
        return svg+text(320,231,'300 entries per vector · Table 2',22,'#686982');
      }
      if(v===2){
        let svg=text(320,31,'Which positions count as neighbors?',25)+text(320,226,'The paper compares window choices',22,'#686982');
        for(const [row,title,left,right] of [[79,'Both sides',2,2],[157,'Left side only',4,0]]){
          svg+=text(24,row+8,title,22,'#202238',650,'start');
          for(let i=-4;i<=4;i++) svg+=rect(305+i*34,row-14,27,28,i===0?'#6746ce':i>=-left&&i<=right?'#c8f2e6':'#efedf5',4);
        }
        return svg;
      }
      const size=v===1;
      let svg=text(320,30,size?'Add more vector entries':'Allow more training work',25)+line(87,174,579,174)+line(87,174,87,53);
      svg+=path(size?'M89 170 Q120 82 187 72 T568 61':'M89 169 Q143 117 210 96 T568 67','#6746ce',4);
      svg+=path(size?'M89 171 Q129 103 195 91 T568 85':v===4?'M89 172 Q155 142 214 127 T568 153':'M89 172 Q156 137 216 118 T568 120','#00796e',3);
      return svg+circle(112,215,6,'#6746ce')+text(127,222,size?'Semantic':'GloVe',22,'#6746ce',650,'start')+circle(351,215,6,'#00796e')+text(366,222,size?'Syntactic':v===4?'CBOW':'Skip-gram',22,'#00796e',650,'start');
    }
  },
  {
    section: 5, refs: [], label: 'Evaluation question', min: 1, max: 3, step: 1, value: 2, h: 232,
    alt: 'Compare exact analogy accuracy, context-dependent word similarity and named entity recognition under the original metrics.',
    note: "Compare the metric inside each panel. Table 2 uses analogy accuracy, Table 3 reports scaled Spearman correlations and Table 4 gives test F1 for a tagger using width-50 vectors.",
    readout: v => ['Analogy accuracy: GloVe 71.7, skip-gram 69.1','SCWS correlation: GloVe 53.9, skip-gram 58.1','CoNLL-2003 test F1: GloVe 88.3, CBOW 88.2'][v-1],
    draw: (v,g) => {
      const {text,rect}=g;
      const [title,against,a,b]=[['Analogies · accuracy','Skip-gram',71.7,69.1],['SCWS · correlation','Skip-gram',53.9,58.1],['Named entities · F1','CBOW',88.3,88.2]][v-1];
      let svg=text(320,35,title,26);
      for(const [i,[label,n,ink]] of [['GloVe',a,'#6746ce'],[against,b,'#00796e']].entries()){
        const y=70+i*62;svg+=text(25,y+22,label,24,ink,650,'start')+rect(158,y,369,29,'#efedf5',7)+rect(158,y,3.69*n,29,ink,7)+text(590,y+22,n.toFixed(1),24,ink);
      }
      return svg+text(320,219,'Each panel uses its own evaluation metric',22,'#686982');
    }
  },
  {
    section:1,
    refs:[],
    label:"Other context counts in the ice row",
    min:0,
    max:36,
    step:2,
    value:4,
    h:262,
    alt:"Four solid counts stay fixed as the total co-occurrence count changes. The relative share of solid moves against its fixed share in the steam row.",
    note:"Invented denominator experiment. The ice/solid cell stays at four while neighbors elsewhere accumulate in its row. Measure how much that dilutes the “solid” clue.",
    draw(v,g){
    const {text,rect,line,circle}=g;
    const x=111,w=454,p=4/(4+v),reference=1/8;
    return text(320,29,'Both focal counts stay fixed',24)+
      text(22,71,'ice',23,'#2458ac',650,'start')+text(22,120,'steam',23,'#ba3863',650,'start')+
      rect(x,51,w,23,'#f4f0f9',6)+rect(x,51,w*p,23,'#2458ac',6)+
      rect(x,100,w,23,'#f4f0f9',6)+rect(x,100,w*reference,23,'#ba3863',6)+
      text(320,162,'Solid’s share: '+Math.round(100*p)+'% vs. '+(100*reference)+'%',24)+
      text(320,194,'Log ratio = '+Math.log(p/reference).toFixed(2),24,'#00796e')+
      line(78,228,562,228,'#d1c6ed',5)+line(160,219,160,239,'#262540',2)+
      circle(160+175*Math.log(p/reference),228,9,'#00796e')+text(160,254,'0',20);
  },
    readout(v){
    const p=4/(4+v),ratio=8*p;
    return 'Ice still has four “solid” counts, but its total is now '+(4+v)+'. The two shares are '+p.toFixed(3)+' for ice and 0.125 for steam. The first is '+ratio.toFixed(2)+' times the second.';
  }
  }
];
