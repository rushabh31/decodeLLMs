export default [
  {
    section: 1, refs: [['1', 5]], label: 'Prediction direction', min: 0, max: 1, step: 1, value: 0, h: 242,
    alt: 'Choose between several context words predicting a center word and a center word predicting each neighbor.',
    note: "Figure 1 with the guide’s invented sentence. CBOW trains on a context-to-center prediction. Skip-gram starts from the center to score neighbors.",
    readout: v => v ? 'Skip-gram → two separate neighbor predictions' : 'CBOW → one center prediction',
    draw: (v, g) => {
      const {tag, text, flow, line} = g;
      const words = [[128, 'dogs'], [512, 'red']];
      const row = v ? 186 : 54;
      let svg = words.map(([x,w]) => tag(x,row,w,'#c8f2e6','#00796e',117,44,25)).join('');
      svg += tag(320,v?52:185,'chase','#e6ddff','#6746ce',132,44,25);
      if (v) return svg + flow(293,75,137,157,'#00796e') + flow(347,75,503,157,'#00796e') + text(320,231,'Score each observation separately',24);
      return svg + line(157,79,260,109,'#00796e') + line(483,79,380,109,'#00796e') + tag(320,120,'Average','#dceaff','#285db5',125,42,22) + flow(320,144,320,157) + text(320,231,'Score the missing center',24);
    }
  },
  {
    section: 2, refs: [], label: 'Chance of first branch (%)', min: 40, max: 90, step: 5, value: 80, h: 225,
    alt: 'Two tree branches multiply to give the probability of the word chase.',
    note: "Invented hierarchical softmax tree. A word’s probability multiplies its branch probabilities, including any probability shared with its sibling.",
    readout: v => `${v}% × 75% = ${(v * 0.75).toFixed(1)}% for chase`,
    draw: (v,g) => {
      const {circle, flow, line, text, tag}=g;
      return circle(77,108,12,'#6746ce')+circle(273,65,12,'#6746ce')+flow(93,104,255,69,'#6746ce',2+v/20)+flow(290,62,469,32,'#6746ce',2+v/35)+line(90,116,231,164,'#686982',2+(100-v)/20)+line(287,75,447,137)+tag(546,33,'chase','#e6ddff','#6746ce',130,43,24)+text(161,76,`${v}%`,25,'#6746ce')+text(371,32,'75%',24,'#6746ce')+text(151,164,`${100-v}%`,23)+text(407,151,'25%',23)+text(320,211,`Path probability ${(v * 0.75).toFixed(1)}%`,25,'#6746ce');
    }
  },
  {
    section: 3, refs: [], label: 'Sampled radius', min: 1, max: 5, step: 1, value: 3, h: 209,
    alt: 'As the sampled radius widens, more nearby positions enter the current skip-gram exercise.',
    note: "A toy center and maximum radius 5. Move across the five equally likely radius draws and tally the number that admit a word at each distance.",
    readout: v => `This draw includes up to ${2 * v} surrounding tokens`,
    draw: (v,g) => {
      const {tag,text,line}=g;
      let svg=text(320,34,'One draw from a maximum of five',25);
      for(let d=-5;d<=5;d++) {
        const x=320+d*53;
        svg+=tag(x,111,d===0?'C':String(Math.abs(d)),d===0?'#e6ddff':Math.abs(d)<=v?'#c8f2e6':'#efedf5',d===0?'#6746ce':Math.abs(d)<=v?'#00796e':'#686982',43,43,24);
      }
      svg+=line(320-v*53,153,320+v*53,153,'#00796e',3);
      return svg+text(320,192,'C is the center · numbers show distance',23,'#686982');
    }
  },
  {
    section: 4, refs: [], label: 'One-epoch skip-gram run', min: 1, max: 3, step: 1, value: 1, h: 234,
    alt: 'Vary the amount of text or vector width to compare three observed Word2Vec runs.',
    note: "Exact Table 5 training days and overall analogy results. Each displayed run passes through its selected corpus once.",
    readout: v => ['783M tokens · 300 entries · 49.2%','1.6B tokens · 300 entries · 53.8%','783M tokens · 600 entries · 55.5%'][v-1],
    draw: (v,g) => {
      const {rect,text}=g;
      const [tokens,width,acc,time]=[['783M',300,49.2,1],['1.6B',300,53.8,2],['783M',600,55.5,2.5]][v-1];
      let svg=text(320,32,`${tokens} tokens  ·  ${width} entries per vector`,25);
      for(const [y,title,value,fraction,ink] of [[70,'Analogy accuracy',`${acc}%`,acc/100,'#6746ce'],[151,'Training time',`${time} days`,time/3,'#285db5']]) {
        svg+=text(33,y+20,title,23,ink,650,'start')+text(603,y+20,value,23,ink,700,'end')+rect(33,y+32,570,19,'#efedf5',6)+rect(33,y+32,570*fraction,19,ink,6);
      }
      return svg;
    }
  },
  {
    section: 5, refs: [], label: 'Share of recurrent score (%)', min: 0, max: 100, step: 10, value: 50, h: 236,
    alt: 'A toy sentence completion combines competing recurrent and skip-gram candidate scores.',
    note: "Invented normalized scores. Vary the blend and see where it changes the chosen word. Table 7’s measured combination reached 58.9%.",
    readout: v => v < 30 ? 'The toy skip-gram favorite leads' : v < 80 ? 'The toy combined favorite leads' : 'The toy recurrent favorite leads',
    draw: (v,g) => {
      const {rect,text}=g;
      const scores=[['leaves',78,34],['fruit',66,75],['rocks',30,89]].map(([word,a,b])=>[word,a+(b-a)*v/100]);
      const best=Math.max(...scores.map(r=>r[1]));
      let svg=text(320,36,'The goats ate the ___ near the fence.',25);
      for(let i=0;i<3;i++) {
        const [word,score]=scores[i], y=66+i*54, ink=score===best?'#00796e':'#6746ce';
        svg+=text(31,y+23,word,25,ink,650,'start')+rect(151,y,395,29,'#efedf5',7)+rect(151,y,3.95*score,29,ink,7)+text(588,y+23,score.toFixed(1),23,ink);
      }
      return svg;
    }
  },
  {
    section:2,
    refs:[],
    label:"Predicted probability for the observed branch (%)",
    min:10,
    max:90,
    step:10,
    value:20,
    h:266,
    alt:"A probability bar and error bracket precede a one-step increase in the score for the observed branch.",
    note:"Toy update at one internal tree node. A real update changes vector entries. Here the node’s scalar score is treated as the trainable quantity to isolate the signal.",
    draw(v,g){
    const {text,rect,line,circle}=g,p=v/100,z=Math.log(p/(1-p)),next=1/(1+Math.exp(-(z+1-p)));
    const x=64,w=512;
    return text(320,29,'The observed word takes this branch',24)+
      text(x,72,'Before',22,'#6141c8',650,'start')+rect(x,87,w,20,'#efedf5',7)+rect(x,87,w*p,20,'#6141c8',7)+
      line(x+w*p,123,x+w,123,'#ba3863',3)+line(x+w*p,115,x+w*p,131,'#ba3863',3)+line(x+w,115,x+w,131,'#ba3863',3)+
      text(320,156,'Training signal: '+(1-p).toFixed(2),23,'#ba3863')+
      text(x,195,'After',22,'#00796e',650,'start')+rect(x,210,w,20,'#efedf5',7)+rect(x,210,w*next,20,'#00796e',7)+
      circle(x+w*p,220,6,'#fff','#6141c8',2)+text(320,257,Math.round(100*next)+'% on the same branch',23,'#00796e');
  },
    readout(v){
    const p=v/100,z=Math.log(p/(1-p)),update=1-p;
    return 'The observed branch has target 1. Its loss gradient is p − 1, or '+(-update).toFixed(2)+'. A unit step in the opposite direction raises the score from '+z.toFixed(2)+' to '+(z+update).toFixed(2)+'.';
  }
  }
];
