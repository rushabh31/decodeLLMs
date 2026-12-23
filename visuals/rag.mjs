export default [
  {
    section: 1, refs: [['1',2]], label: 'Pipeline step', min: 1, max: 3, step: 1, value: 1, h: 246,
    alt: 'A query matches stored Wikipedia vectors, then a generator reads a selected passage together with the question.',
    note: "Figure 1 redrawn. Passage vectors go into the index once, then a live query searches them. Follow one returned passage into the generator before the scores combine.",
    readout: v => ['Encode query · make a search vector','Search index · rank the stored passage vectors','Generate · condition each score on one passage'][v-1],
    draw: (v,g) => {
      const {text,tag,flow,line}=g;
      let svg=tag(320,29,'Where are the methane lakes?','#efedf5','#202238',459,43,25);
      for(const [i,word] of ['Query vector','Top passages','Text scores'].entries()){
        const x=108+i*212,active=i===v-1;
        svg+=tag(x,136,word,active?'#e6ddff':'#efedf5',active?'#6746ce':'#686982',171,52,22);
        if(i<2) svg+=flow(x+90,136,x+122,136,active?'#6746ce':'#686982');
      }
      return svg+line(320,57,320,76,'#00796e')+tag(320,88,'Stored Wikipedia index','#c8f2e6','#00796e',279,35,22)+text(320,218,'Score answer using the question and each passage',22);
    }
  },
  {
    section: 2, refs: [['2',7]], label: 'Position in the generated clue', min: 1, max: 4, step: 1, value: 1, h: 240,
    alt: 'Illustrates why passages about separate Hemingway novels can dominate different generated tokens.',
    note: 'Schematic of the posterior pattern in Figure 2. The Sun Also Rises and A Farewell to Arms start with support from different retrieved documents. Later title tokens have a flatter posterior.',
    readout: v => ['“Sun” · passage about the debut novel leads','Rest of title · support spreads','“A Farewell” · wartime passage leads','Rest of title · support spreads'][v-1],
    draw: (v,g) => {
      const {text,rect}=g;
      const [token,a,b,c]=[['Sun',15,75,10],['Also Rises',31,37,32],['A Farewell',78,12,10],['to Arms',40,29,31]][v-1];
      let svg=text(320,35,`Clue token(s) · ${token}`,25);
      for(const [i,[label,n,ink]] of [['Wartime passage',a,'#285db5'],['Debut passage',b,'#6746ce'],['Other passages',c,'#00796e']].entries()){
        const y=59+i*51;svg+=text(24,y+21,label,22,ink,650,'start')+rect(232,y,356,24,'#efedf5',6)+rect(232,y,3.56*n,24,ink,6);
      }
      return svg+text(320,224,'Relative support · schematic',21,'#686982');
    }
  },
  {
    section: 3, refs: [], label: 'Search stage', min: 1, max: 3, step: 1, value: 1, h: 237,
    alt: 'Beam candidates from different passages are collected and rescored under RAG-Sequence.',
    note: 'Toy candidates illustrate separate beams and the difference between Thorough and Fast Decoding.',
    readout: v => ['Run a beam separately for each passage','Pool the unique candidate answers','Thorough decoding scores missing passage and answer pairs'][v-1],
    draw: (v,g) => {
      const {text,tag,flow}=g;
      let svg=text(320,33,['Passage-specific beams','Candidate pool','Rescore missing pairs'][v-1],26);
      for(const [i,[x,a,b,ink,fill]] of [[157,'Lakes passage','Titan has lakes','#00796e','#c8f2e6'],[483,'Moon passage','Titan orbits Saturn','#285db5','#dceaff']].entries()){
        svg+=tag(x,82,a,fill,ink,260,46,23)+tag(x,146,b,v===1?fill:'#e6ddff',v===1?ink:'#6746ce',271,48,23);
        if(v===3)svg+=flow(x,110,640-x,123,'#6746ce');
        else svg+=flow(x,106,x,116,ink);
      }
      return svg+text(320,217,v===3?'Fast decoding skips those extra passes':v===2?'Each distinct string enters once':'Each passage proposes its own continuations',22,'#686982');
    }
  },
  {
    section: 4, refs: [['4',17]], label: 'Factuality judgment', min: 1, max: 5, step: 1, value: 1, h: 245,
    alt: 'A toy pair shows how a blinded human reviewer can choose between two clues or record that the pair is tied or unclear.',
    note: "Invented clue pair following the paper’s blind procedure in Figure 4. Read both clues before revealing identities. Factuality and specificity get separate judgments.",
    readout: v => ['A better · only A fits Titan','B better · only B fits Titan','Both good · both facts fit','Both poor · both claims fail','No majority · raters disagree'][v-1],
    draw: (v,g) => {
      const {text,tag,rect}=g;
      const [a,b]=[['Has methane lakes','Orbits Neptune'],['Orbits Neptune','Has methane lakes'],['Has methane lakes','Orbits Saturn'],['Orbits Neptune','Has no atmosphere'],['Is very cold','Has many lakes']][v-1];
      let svg=text(320,33,'Which clue is more factual?',26);
      for(const [i,[x,claim]] of [[27,a],[338,b]].entries()){
        const good=v===3 || v===i+1, ink=good?'#00796e':'#686982';
        svg+=rect(x,61,275,112,good?'#c8f2e6':'#efedf5',11)+text(x+137,96,`Clue ${i?'B':'A'}`,22,ink)+text(x+137,145,claim,23,ink);
      }
      return svg+text(320,225,'Named answer in both cases: Titan',22);
    }
  },
  {
    section: 5, refs: [['3',8]], label: 'Test-time retrieval measure', min: 1, max: 3, step: 1, value: 1, h: 252,
    alt: 'Switch between answer accuracy, retrieval recall, and answer overlap as the number of retrieved passages grows.',
    note: "Schematic of Figure 3’s measured trends, without digitized scores. Compare exact match within the Natural Questions panel. The other panels measure different aspects of a prediction.",
    readout: v => ['Exact match · Sequence rises and Token peaks at ten in the plotted sweep','Passage recall · more chances to include evidence','Answer overlap · ROUGE-L can rise as BLEU-1 falls'][v-1],
    draw: (v,g) => {
      const {text,line,path,circle}=g;
      const [title,a,b,la,lb]=[
        ['Natural Questions exact match','M100 158 Q162 94 243 74 T566 55','M100 163 Q156 94 237 82 Q341 77 565 98','RAG-Sequence','RAG-Token'],
        ['Retrieval recall','M100 153 Q179 82 268 63 T566 48','M100 174 Q170 102 268 88 T566 71','Higher recall run','Lower recall run'],
        ['MS-MARCO answer overlap','M100 133 Q244 105 566 65','M100 83 Q274 82 566 117','ROUGE-L · Token','BLEU-1 · Token']
      ][v-1];
      return text(320,28,title,25)+line(81,178,574,178)+line(81,178,81,43)+path(a,'#6746ce',4)+path(b,'#00796e',4)+text(320,202,'More retrieved passages →',22)+circle(80,230,6,'#6746ce')+text(94,237,la,21,'#6746ce',650,'start')+circle(353,230,6,'#00796e')+text(367,237,lb,21,'#00796e',650,'start');
    }
  },
  {
    section: 6, refs: [], label: 'Wikipedia snapshot', min: 2016, max: 2018, step: 2, value: 2016, h: 224,
    alt: 'Swapping indices changes how often the same model answers leadership questions for the two historical years.',
    note: "Exact percentages from Section 4.5 for 82 offices with changed leadership. Swapping the index reverses which year’s answers the fixed model matches more often.",
    readout: v => v===2016?'2016 index · 70% match 2016, 4% match 2018':'2018 index · 12% match 2016, 68% match 2018',
    draw: (v,g) => {
      const {text,rect}=g;
      const [a,b]=v===2016?[70,4]:[12,68];
      let svg=text(320,34,`${v} Wikipedia index`,26);
      for(const [i,[label,n,ink]] of [['2016 answers',a,'#285db5'],['2018 answers',b,'#6746ce']].entries()){
        const y=64+i*61;svg+=text(24,y+23,label,23,ink,650,'start')+rect(200,y,342,28,'#efedf5',7)+rect(200,y,n*3.42,28,ink,7)+text(589,y+22,`${n}%`,24,ink);
      }
      return svg+text(320,207,'Matched the reference for that year',22,'#686982');
    }
  },
  {
    section:3,
    refs:[],
    label:"Complete-answer scoring pass",
    min:1,
    max:2,
    step:1,
    value:1,
    h:262,
    alt:"Two answers start with their winning passage contributions. Adding previously missing passage scores reverses their ranking.",
    note:"Invented beams for RAG-Sequence. Candidate A comes from the first passage and B comes from the second. Thorough rescoring considers whether the other passage would also put probability on each complete candidate.",
    draw(v,g){
    const {text,rect}=g,thorough=v===2;
    let svg=text(320,30,thorough?'Rescore with both passages':'Use scores that the beams found',24);
    for(const [i,[name,lakes,moon]] of [['Answer A',.30,thorough?.12:0],['Answer B',thorough?.24:0,.24]].entries()){
      const y=66+77*i;
      svg+=text(33,y+21,name,23,'#292540',650,'start')+rect(168,y,347,28,'#f4f0f9',5)+
        rect(168,y,694*lakes,28,'#6141c8',5)+rect(168+694*lakes,y,694*moon,28,'#00796e',5)+
        text(606,y+23,(lakes+moon).toFixed(2),24,'#292540',700,'end');
    }
    return svg+text(320,217,thorough?'B moves ahead':'A leads; B misses a passage score',23,'#b52e62')+
      text(320,251,'Violet: first passage   ·   Teal: second passage',21);
  },
    readout(v){
    return v===1?'The fast estimate uses 0.60 × 0.50 = 0.30 for A and 0.40 × 0.60 = 0.24 for B. A leads.':
      'The thorough estimate adds 0.40 × 0.30 for A and 0.60 × 0.40 for B. The scores are 0.42 and 0.48, so B now leads.';
  }
  }
];
