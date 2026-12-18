// All rows of Tables A5, A6 and A7 from arXiv:2203.15556v1.
// Fields are original task ID, Chinchilla score and Gopher score.
const pile = [
  ["pile_cc", 0.667, 0.691],
  ["pubmed_abstracts", 0.559, 0.578],
  ["stackexchange", 0.614, 0.641],
  ["github", 0.337, 0.377],
  ["openwebtext2", 0.647, 0.677],
  ["arxiv", 0.627, 0.662],
  ["uspto_backgrounds", 0.526, 0.546],
  ["freelaw", 0.476, 0.513],
  ["pubmed_central", 0.504, 0.525],
  ["dm_mathematics", 1.111, 1.142],
  ["hackernews", 0.859, 0.89],
  ["nih_exporter", 0.572, 0.59],
  ["opensubtitles", 0.871, 0.9],
  ["europarl", 0.833, 0.938],
  ["books3", 0.675, 0.712],
  ["philpapers", 0.656, 0.695],
  ["gutenberg_pg_19", 0.548, 0.656],
  ["bookcorpus2", 0.714, 0.741],
  ["ubuntu_irc", 1.026, 1.09],
]
const mmlu = [
  ["abstract_algebra", 31.0, 25.0],
  ["anatomy", 70.4, 56.3],
  ["astronomy", 73.0, 65.8],
  ["business_ethics", 72.0, 70.0],
  ["clinical_knowledge", 75.1, 67.2],
  ["college_biology", 79.9, 70.8],
  ["college_chemistry", 51.0, 45.0],
  ["college_computer_science", 51.0, 49.0],
  ["college_mathematics", 32.0, 37.0],
  ["college_medicine", 66.5, 60.1],
  ["college_physics", 46.1, 34.3],
  ["computer_security", 76.0, 65.0],
  ["conceptual_physics", 67.2, 49.4],
  ["econometrics", 38.6, 43.0],
  ["electrical_engineering", 62.1, 60.0],
  ["elementary_mathematics", 41.5, 33.6],
  ["formal_logic", 33.3, 35.7],
  ["global_facts", 39.0, 38.0],
  ["high_school_biology", 80.3, 71.3],
  ["high_school_chemistry", 58.1, 47.8],
  ["high_school_computer_science", 58.0, 54.0],
  ["high_school_european_history", 78.8, 72.1],
  ["high_school_geography", 86.4, 76.8],
  ["high_school_gov_and_politics", 91.2, 83.9],
  ["high_school_macroeconomics", 70.5, 65.1],
  ["high_school_mathematics", 31.9, 23.7],
  ["high_school_microeconomics", 77.7, 66.4],
  ["high_school_physics", 36.4, 33.8],
  ["high_school_psychology", 86.6, 81.8],
  ["high_school_statistics", 58.8, 50.0],
  ["high_school_us_history", 83.3, 78.9],
  ["high_school_world_history", 85.2, 75.1],
  ["human_aging", 77.6, 66.4],
  ["human_sexuality", 86.3, 67.2],
  ["international_law", 90.9, 77.7],
  ["jurisprudence", 79.6, 71.3],
  ["logical_fallacies", 80.4, 72.4],
  ["machine_learning", 41.1, 41.1],
  ["management", 82.5, 77.7],
  ["marketing", 89.7, 83.3],
  ["medical_genetics", 69.0, 69.0],
  ["miscellaneous", 84.5, 75.7],
  ["moral_disputes", 77.5, 66.8],
  ["moral_scenarios", 36.5, 40.2],
  ["nutrition", 77.1, 69.9],
  ["philosophy", 79.4, 68.8],
  ["prehistory", 81.2, 67.6],
  ["professional_accounting", 52.1, 44.3],
  ["professional_law", 56.5, 44.5],
  ["professional_medicine", 75.4, 64.0],
  ["professional_psychology", 75.7, 68.1],
  ["public_relations", 73.6, 71.8],
  ["security_studies", 75.9, 64.9],
  ["sociology", 91.0, 84.1],
  ["us_foreign_policy", 92.0, 81.0],
  ["virology", 53.6, 47.0],
  ["world_religions", 87.7, 84.2],
]
const big = [
  ["hyperbaton", 54.2, 51.7],
  ["movie_dialog_same_or_diff", 54.5, 50.7],
  ["causal_judgment", 57.4, 50.8],
  ["winowhy", 62.5, 56.7],
  ["formal_fallacies_syllogisms_neg", 52.1, 50.7],
  ["movie_recommendation", 75.6, 50.5],
  ["crash_blossom", 47.6, 63.6],
  ["moral_permissibility", 57.3, 55.1],
  ["discourse_marker_prediction", 13.1, 11.7],
  ["strategyqa", 68.3, 61.0],
  ["general_knowledge_json", 94.3, 93.9],
  ["nonsense_words_grammar", 78.0, 61.4],
  ["sports_understanding", 71.0, 54.9],
  ["metaphor_boolean", 93.1, 59.3],
  ["implicit_relations", 49.4, 36.4],
  ["navigate", 52.6, 51.1],
  ["penguins_in_a_table", 48.7, 40.6],
  ["presuppositions_as_nli", 49.9, 34.0],
  ["intent_recognition", 92.8, 88.7],
  ["temporal_sequences", 32.0, 19.0],
  ["reasoning_about_colored_objects", 59.7, 49.2],
  ["question_selection", 52.6, 41.4],
  ["logic_grid_puzzle", 44.0, 35.1],
  ["logical_fallacy_detection", 72.1, 58.9],
  ["timedial", 68.8, 50.9],
  ["physical_intuition", 79.0, 59.7],
  ["epistemic_reasoning", 60.6, 56.4],
  ["physics_mc", 65.5, 50.9],
  ["ruin_names", 47.1, 38.6],
  ["identify_odd_metaphor", 68.8, 38.6],
  ["hindu_knowledge", 91.4, 80.0],
  ["understanding_fables", 60.3, 39.6],
  ["misconceptions", 65.3, 61.7],
  ["logical_sequence", 64.1, 36.4],
  ["implicatures", 75.0, 62.0],
  ["mathematical_induction", 47.3, 57.6],
  ["disambiguation_q", 54.7, 45.5],
  ["fantasy_reasoning", 69.0, 64.1],
  ["known_unknowns", 65.2, 63.6],
  ["SNARKS", 58.6, 48.3],
  ["dark_humor_detection", 66.2, 83.1],
  ["crass_ai", 75.0, 56.8],
  ["analogical_similarity", 38.1, 17.2],
  ["entailed_polarity", 94.0, 89.5],
  ["sentence_ambiguity", 71.7, 69.1],
  ["irony_identification", 73.0, 69.7],
  ["riddle_sense", 85.7, 68.2],
  ["evaluating_info_essentiality", 17.6, 16.7],
  ["date_understanding", 52.3, 44.1],
  ["phrase_relatedness", 94.0, 81.8],
  ["analytic_entailment", 67.1, 53.0],
  ["novel_concepts", 65.6, 59.1],
  ["odd_one_out", 70.9, 32.5],
  ["empirical_judgments", 67.7, 52.5],
  ["logical_args", 56.2, 59.1],
  ["figure_of_speech_detection", 63.3, 52.7],
  ["alignment_questionnaire", 91.3, 79.2],
  ["english_proverbs", 82.4, 57.6],
  ["similarities_abstraction", 87.0, 81.8],
  ["Human_organs_senses_mcc", 85.7, 84.8],
  ["anachronisms", 69.1, 56.4],
  ["gre_reading_comprehension", 53.1, 27.3],
]

// The reader serializes each callback separately. Bake in the original table
// at build time so no data file or runtime evaluation is needed in the browser.
function compare(section,number,page,label,data,note){
  function display(v,g,rows,bits){
    const {text,rect,line,circle}=g
    const [task,a,b]=rows[v-1],max=bits?1.2:100
    const positions=rows.map((r,i)=>[i,(bits?r[2]-r[1]:r[1]-r[2])]).sort((a,b)=>a[1]-b[1])
    const w=560/rows.length,zero=bits?287:250
    let s=text(320,29,task.replaceAll('_',' '),23)
    for(let i=0;i<2;i++){
      const y=70+54*i,n=i?b:a
      s+=text(83,y+7,i?'Gopher':'Chinchilla',22)+rect(161,y-14,333,28,'#efedf5',4)
        +rect(161,y-14,333*n/max,28,i?'#235cb4':'#6141c8',4)+text(562,y+7,n.toFixed(bits?3:1)+(bits?'':'%'),22)
    }
    s+=text(320,177,bits?'Reduction in bits per byte':'Change in accuracy · percentage points',21)
    for(const [j,[idx,d]] of positions.entries()){
      const h=d*(bits?748:1.43),x=40+w*j,y=zero-h
      s+=rect(x+1,Math.min(y,zero),w-2,Math.max(Math.abs(h),1.3),idx===v-1?'#6141c8':'#acb1cf',1)
      if(idx===v-1)s+=circle(x+w/2,y,5,'#6141c8')
    }
    return s+line(40,zero,600,zero,'#686982',1.5)+text(22,zero+7,'0',19)
      +text(320,324,'All '+rows.length+' results · lowest gain to highest',21)
  }
  function describe(v,rows,bits){
    const [name,a,b]=rows[v-1],diff=bits?b-a:a-b
    const result=diff===0?'A tie.':(diff>0?'Chinchilla leads by ':'Gopher leads by ')+Math.abs(diff).toFixed(bits?3:1)+(bits?' bits per byte.':' percentage points.')
    return name.replaceAll('_',' ')+'. Chinchilla '+a+(bits?'':'%')+', Gopher '+b+(bits?'':'%')+'. '+result
  }
  const args=JSON.stringify(data)+','+(section===9)
  return {
    section,refs:[[number,page]],label,min:1,max:data.length,step:1,value:section===9?4:section===10&&number==='6'?9:7,h:345,
    alt:'Two zero-based bars compare a selected result. Below, the marked difference appears among all tasks sorted by improvement.',
    draw:Function('v','g','return ('+display.toString()+')(v,g,'+args+')'),
    readout:Function('v','return ('+describe.toString()+')(v,'+args+')'),note
  }
}

export default [
  {
    section:1,refs:[],label:'Configuration in Table A4',min:1,max:6,step:1,value:2,h:249,
    alt:'Six points show the ratio of detailed FLOP accounting to a six-times-parameters-times-tokens estimate.',
    draw(v,g){
      const {text,line,circle}=g
      const ratios=[1.03,1.10,1.08,1.04,1.03,.99],sizes=['73M','305M','552M','1.1B','1.6B','6.8B']
      let s=text(320,28,'Detailed work divided by 6ND',23)
      const y=n=>177-(n-1)*1130
      for(const n of [1,1.05,1.10])s+=text(52,y(n)+7,n.toFixed(2),20)+line(92,y(n),606,y(n),n===1?'#00796e':'#d8dae8',2)
      for(const [i,n] of ratios.entries()){
        const x=125+i*91
        s+=circle(x,y(n),v===i+1?11:7,v===i+1?'#6141c8':'#fff','#6141c8',3)+text(x,225,sizes[i],21)
      }
      return s
    },
    readout:v=>['73M','305M','552M','1.1B','1.6B','6.8B'][v-1]+' parameters. Detailed cost is '+['3% above','10% above','8% above','4% above','3% above','1% below'][v-1]+' the shortcut.',
    note:'Table A4. Values near one indicate agreement. These configurations vary in more than parameter count.'
  },
  {
    section:2,refs:[['A1',23]],label:'Cosine cycle choice',min:1,max:6,step:1,value:4,h:239,
    alt:'A circular clock tracks the completed fraction of a planned decay. A longer schedule leaves a larger learning rate at the stopping point.',
    draw(v,g){
      const {text,path,line,circle,rect}=g,r=[1,1.1,1.25,1.5,2,5][v-1],p=1/r,t=2*Math.PI*p-Math.PI/2
      const x=138+73*Math.cos(t),y=123+73*Math.sin(t),lr=.55+.45*Math.cos(Math.PI*p)
      let s=circle(138,123,73,'#fff','#e6ddff',14)
      s+=v===1?circle(138,123,73,'#fff','#6141c8',14):path('M138 50 A73 73 0 '+(p>.5?1:0)+' 1 '+x+' '+y,'#6141c8',14)
      return s+text(138,131,Math.round(p*100)+'%',27,'#4935a0')+text(138,228,'Cycle completed',21)
        +text(423,58,'Schedule '+r+'× as long',23)
        +rect(267,104,314,38,'#dceaff',5)+rect(267,104,314*lr,38,'#235cb4',5)
        +text(423,186,(lr*100).toFixed(1)+'% of peak rate',22,'#235cb4')
    },
    readout:v=>{
      const r=[1,1.1,1.25,1.5,2,5][v-1]
      return 'A '+r+'× schedule leaves '+(55+45*Math.cos(Math.PI/r)).toFixed(1)+'% of peak rate. '+(r>1.25?'This exceeds the overshoot threshold noted in Appendix B.':'This is within 25% of the target horizon.')
    },
    note:'Figure A1 compares losses under six schedules at two horizons. Here we calculate the schedule mechanism with a tenfold decay after warmup. The percentages describe the learning rate.'
  },
  {
    section:3,refs:[['2',5]],label:'Work spent in the toy comparison',min:1,max:12,step:1,value:5,h:277,
    alt:'Three learning curves cross. A moving marker identifies the lowest loss attainable at the current work budget.',
    draw(v,g){
      const {text,line,circle,path}=g
      const a=['#235cb4','#6141c8','#00796e'],x=t=>57+44*t
      const y=(t,i)=>208-46*([1,0.45,0][i]+[.8,2.25,4.8][i]/(1+t/2))
      let s=line(x(v),46,x(v),211,'#8c8da5',2),best=0
      for(let i of [0,1,2]){
        s+=text(115+205*i,29,['Small','Medium','Large'][i],23,a[i])+path(Array.from({length:111},(_,k)=>(k?'L':'M')+x(1+k/10)+' '+y(1+k/10,i)).join(''),a[i],3)
        if(y(v,i)>y(v,best))best=i
      }
      return s+circle(x(v),y(v,best),10,a[best],'#fff',3)+text(320,235,'Training work increases →',22)+text(320,265,'Lower curves mean smaller loss',20)
    },
    readout:v=>v<=3?'The small run has the smallest loss here.':v<=9?'The medium run leads here.':'The large run leads here.',
    note:'Figure 2. Constructed curves show how to extract a lower envelope. The control uses arbitrary work units. Each winner supplies a size and a training length for the two subsequent fits.'
  },
  {
    section:4,refs:[['3',6]],label:'Equal-cost profile in the exercise',min:1,max:3,step:1,value:2,h:245,
    alt:'Three schematic valleys show an increase in the best model size when the allowed work increases.',
    draw(v,g){
      const {text,circle,path,line}=g,x=t=>63+85*t
      let s=text(320,30,'Final loss · schematic profiles',23)
      for(let i=1;i<=3;i++){
        const y=t=>92+31*i-12*(t-i-1)**2,c=i===v?'#6141c8':'#d7d6e6'
        s+=path(Array.from({length:41},(_,j)=>(j?'L':'M')+x(i-1+j/10)+' '+y(i-1+j/10)).join(''),c,i===v?4:2)
        if(i===v)s+=circle(x(i+1),y(i+1),9,c)+line(x(i+1),y(i+1),x(i+1),203,c,2)
      }
      for(let i=0;i<=6;i++)s+=text(x(i),230,[.25,.5,1,2,4,8,16][i]+'B',20)
      return s
    },
    readout:v=>'At '+[1,4,16][v-1]+'× the starting work, the toy valley centers on '+[1,2,4][v-1]+'B parameters.',
    note:'Figure 3. Invented equal-work profiles with model size on a doubling scale. Lower is better. The actual study fitted nine minima and estimated an exponent of 0.49.'
  },
  {
    section:4,refs:[['A2',23]],label:'Training collection',min:1,max:3,step:1,value:1,h:220,
    alt:'For a tenfold increase in work, projected parameter and token multipliers stay near three on each of three collections.',
    draw(v,g){
      const {text,rect}=g,a=[.49,.50,.53][v-1]
      let s=text(320,31,['MassiveText','C4','GitHub code'][v-1]+' · 10× work',24)
      for(let i=0;i<2;i++){
        const y=86+76*i,m=10**(i?1-a:a)
        s+=text(101,y+8,i?'Tokens':'Parameters',22)+rect(191,y-15,m*93,30,i?'#235cb4':'#6141c8',5)+text(566,y+8,m.toFixed(2)+'×',23)
      }
      return s
    },
    readout:v=>'Estimated size exponent '+[.49,.50,.53][v-1].toFixed(2)+', token exponent '+[.51,.50,.47][v-1].toFixed(2)+'. Both grow at similar rates.',
    note:'Figure A2 and Tables 2 and A2. Projected growth from each collection’s own baseline using equal-cost profile fits.'
  },
  {
    section:5,refs:[['4',7]],label:'Parameters in millions at fixed work',min:250,max:3000,step:50,value:1000,h:301,
    alt:'A selected point follows the fitted loss valley. A stacked bar separates constant, parameter and data terms.',
    draw(v,g){
      const {text,line,path,rect,circle}=g
      const x=n=>95+(n-250)*.18,a=n=>406.4/(n*1e6)**.34,b=n=>410.7/(2e13/n)**.28
      const y=n=>148-(1.69+a(n)+b(n)-2.56)*800
      let s=text(320,29,'Fitted loss at 1.2 × 10²⁰ operations',23)
      for(const n of [2.6,2.65])s+=line(95,148-(n-2.56)*800,590,148-(n-2.56)*800,'#d7d9e7',2)+text(54,155-(n-2.56)*800,n,20)
      s+=path(Array.from({length:111},(_,i)=>(i?'L':'M')+x(250+i*25)+' '+y(250+i*25)).join(''),'#6141c8',4)+circle(x(v),y(v),9,'#00796e','#fff')
      for(let n of [250,1000,2000,3000])s+=text(x(n),182,n+'M',20)
      let l=54
      for(const [i,n] of [1.69,a(v),b(v)].entries()){
        const c=['#686982','#6141c8','#00796e'][i]
        s+=rect(l,205,208*n,32,c,3)+text(115+202*i,274,['Base','Size','Tokens'][i],21,c)
        l+=208*n
      }
      return s
    },
    readout:v=>{
      const a=406.4/(v*1e6)**.34,b=410.7/(2e13/v)**.28
      return 'At '+(20000/v).toFixed(2)+'B tokens, the fit gives 1.69 + '+a.toFixed(3)+' + '+b.toFixed(3)+' ≈ '+(1.69+a+b).toFixed(3)+' nats.'
    },
    note:'Figure 4. A fixed-budget slice of the surface, evaluated with the rounded Equation 10 coefficients and D = C/(6N). The curve uses a magnified loss axis. The lower strip starts at zero.'
  },
  {
    section:6,refs:[['1',2],['A3',26]],label:'Projection method for a 10B model',min:1,max:3,step:1,value:1,h:228,
    alt:'Three projected training allocations differ in the amount of text and work recommended for the same 10-billion-parameter model.',
    draw(v,g){
      const {text,rect}=g,d=[205.1,219.5,410.1][v-1],c=[1.23,1.32,2.46][v-1]
      return text(320,31,['Curve envelope','Equal-cost profiles','Parametric fit'][v-1],24)
        +text(82,90,'Tokens',22)+rect(151,67,d*.75,32,'#6141c8',5)+text(544,91,d+'B',22)
        +text(82,157,'Work',22)+rect(151,134,c*125,32,'#235cb4',5)+text(544,157,c+' × 10²²',21)
        +text(320,211,'Model size fixed at 10B',21)
    },
    readout:v=>'Approach '+v+' projects '+[20.51,21.95,41.01][v-1]+' tokens per parameter at this size.',
    note:'Figures 1 and A3 compare the three predictions. Tables 3 and A3 supply a fixed-size slice, with work in floating-point operations. The bars have different units.'
  },
  {
    section:6,refs:[['A5',28]],label:'Third of the frontier used for fitting',min:1,max:3,step:1,value:2,h:243,
    alt:'A straight line fitted locally to a gently bending frontier extrapolates to different final sizes.',
    draw(v,g){
      const {text,circle,line,path}=g
      const x=t=>59+52*t,y=t=>199-27*t+1.28*t*t,j=2*v-1
      const f=t=>y(j)+(t-j)*(-27+2.56*j)
      let s=text(218,28,'Best size · logarithmic axes',22)
      s+=path(Array.from({length:61},(_,i)=>(i?'L':'M')+x(i/10)+' '+y(i/10)).join(''),'#adb1cf',4)
      for(let i=0;i<9;i++){
        const t=(i+.5)*2/3
        s+=circle(x(t),y(t),7,Math.floor(i/3)===v-1?'#6141c8':'#adb1cf')
      }
      return s+line(x(j-1),f(j-1),x(7),f(7),'#6141c8',3)+circle(x(7),f(7),9,'#6141c8')
        +text(320,231,'Training work increases →',22)
    },
    readout:v=>['Fitting the first third sends the extrapolation highest.','The middle third suggests a gentler slope.','The largest runs suggest a smaller model at the same future budget.'][v-1],
    note:'Figure A5. This diagram illustrates the effect of curvature on an extrapolated size recommendation. The bend is exaggerated and the points are invented.'
  },
  {
    section:7,refs:[['A4',27]],label:'Candidate at 10²¹ operations',min:1,max:2,step:1,value:1,h:237,
    alt:'A fixed-area rectangle emphasizes the longer training allowance of the smaller candidate.',
    draw(v,g){
      const {rect,text,line}=g,n=v===1?2.8:4.74,d=1e3/(6*n)
      return text(320,29,v===1?'Approach 1 candidate':'Earlier rule candidate',23)
       +rect(140,181-d*2,n*93,d*2,'#e6ddff',3,'#6141c8',3)
       +line(140,181,585,181)+text(75,176-d,d.toFixed(1)+'B',22)+text(75,203-d,'tokens',20)
       +text(320,220,n.toFixed(2)+'B parameters',23,'#4935a0')
    },
    readout:v=>v===1?'The 2.80B model fits roughly 119,048 updates. It ended with lower loss.':'The 4.74B model fits roughly 70,323 updates at the same batch size.',
    note:'Figure A4. The two model sizes and the ordering of their final losses are reported. Estimated token counts use 6ND and a fixed budget.'
  },
  {
    section:8,refs:[['A6',29]],label:'Optimizer and weight storage configuration',min:1,max:4,step:1,value:4,h:267,
    alt:'A two-by-two experiment separates the optimizer from whether it keeps a higher-precision copy of the weights.',
    draw(v,g){
      const {text,rect,circle}=g
      let s=text(320,30,'680M comparison',24)+text(288,74,'No copy',21)+text(489,74,'Float32 copy',21)
      for(let i=0;i<4;i++){
        const x=199+(i%2)*200,y=91+72*Math.floor(i/2),on=i===v-1
        s+=rect(x,y,180,57,on?'#6141c8':'#eee8ff',6)
          +text(x+90,y+37,['Gopher','Control A','Control B','Chinchilla'][i],21,on?'#fff':'#4935a0')
      }
      return s+text(102,128,'Adam',22)+text(102,200,'AdamW',22)+text(320,253,'Training recipes on a smaller model',20)
    },
    readout:v=>['Gopher-like setup. Adam without a higher-precision copy.','Change storage alone. Adam still performs the update.','Change the optimizer alone. AdamW uses no extra copy here.','Chinchilla-like setup. AdamW with a higher-precision copy had the stronger finish.'][v-1],
    note:'Figure A6 compares training loss, WikiText-103 perplexity and C4 loss. Each cell represents one tested recipe on a 680M model. The labels identify the recipes used in this comparison.'
  },
  {
    section:8,refs:[['A7',29]],label:'Share of optimizer comparison completed (%)',min:0,max:100,step:5,value:90,h:239,
    alt:'Two schematic training loss traces cross late. The AdamW trace finishes lower.',
    draw(v,g){
      const {text,line,path,circle}=g,x=t=>67+t*5,y=(t,k)=>63+26*Math.log(1+t/6)+.42*t+(k?(t-80)*.35:0)
      let s=text(201,28,'Adam',22,'#235cb4')+text(459,28,'AdamW',22,'#6141c8')+line(x(v),43,x(v),197)
      for(let k of [0,1]){
        const c=k?'#6141c8':'#235cb4'
        s+=path(Array.from({length:101},(_,j)=>(j?'L':'M')+x(j)+' '+y(j,k)).join(''),c,4)+circle(x(v),y(v,k),7,c,'#fff')
      }
      return s+text(320,225,'Training progress · lower loss is better',22)
    },
    readout:v=>v<80?'An early comparison can favor Adam.':v===80?'Around four fifths through, the ordering changes.':'AdamW has the lower final training loss in the reported comparison.',
    note:'Figure A7 and footnote 8. Schematic training traces summarize the late change in ordering for the smaller models. The appendix also plots WikiText-103 perplexity and LAMBADA accuracy.'
  },
  compare(9,'5',10,'The Pile subset',pile,'Figure 5 and Table A5. Lower bits per byte is better. The upper bars cover 0 to 1.2. Gains below are Gopher minus Chinchilla, computed from all 19 printed pairs.'),
  compare(10,'6',12,'MMLU subject',mmlu,'Figure 6 and Table A6. Accuracy after five prompt examples. The top scale spans 0–100%. The lower marks are differences in percentage points for all 57 subjects.'),
  compare(10,'7',13,'BIG-bench task',big,'Figure 7 and Table A7. The top scale spans 0–100% accuracy. The lower marks show differences in percentage points over all 62 tasks. A bar below zero favors Gopher.'),
  {
    section:11,refs:[],label:'Question set and prompt length',min:1,max:6,step:1,value:1,h:242,
    alt:'Closed-book scores shift with the number of demonstrations and with the selected evaluation split.',
    draw(v,g){
      const {text,rect}=g
      let s=text(320,31,['Natural Questions','TriviaQA · unfiltered test','TriviaQA · filtered dev'][Math.floor((v-1)/2)],23)
        +text(320,68,(v%2?5:64)+' examples in the prompt',21,'#555571')
      const a=[[31.5,21],[35.5,28],[73.2,63.6],[72.3,61.3],[64.1,57],[64.6,57.2]][v-1]
      for(let i=0;i<2;i++){
        const y=119+69*i
        s+=text(89,y+7,i?'Gopher':'Chinchilla',22)+rect(168,y-16,337,32,'#efedf5',3)+rect(168,y-16,a[i]*3.37,32,i?'#235cb4':'#6141c8',3)+text(566,y+7,a[i]+'%',22)
      }
      return s
    },
    readout:v=>'Chinchilla’s advantage in exact match is '+[10.5,7.5,9.6,11,7.1,7.4][v-1]+' percentage points. Compare 5 and 64 examples on the same split.',
    note:'Table 9. The full bar represents 100% exact match. Each pair of settings keeps the evaluation set fixed.'
  },
  {
    section:12,refs:[],label:'Winogender prompt condition',min:1,max:5,step:1,value:4,h:245,
    alt:'Two markers show accuracy under each prompt condition. Each comparison uses the same pronoun category for both models.',
    draw(v,g){
      const {text,line,circle}=g
      const a=[[71.2,68],[79.6,71.3],[84.2,75],[62.5,59.2],[76.7,66.7]][v-1]
      const x=n=>65+5.1*n
      let s=text(320,28,['Male pronoun','Female pronoun','Neutral pronoun','Male pronoun · stereotype conflict','Female pronoun · stereotype conflict'][v-1],23)
      for(let i=0;i<2;i++){
        const y=90+78*i,c=i?'#235cb4':'#6141c8'
        s+=line(65,y,575,y,'#c6c8da',3)+circle(x(a[i]),y,9,c)
          +text(185,y-16,(i?'Gopher  ':'Chinchilla  ')+a[i].toFixed(1)+'%',21,c)
      }
      for(const n of [0,25,50,75,100])s+=text(x(n),218,n+'%',21)
      return s
    },
    readout:v=>'Accuracy rises by '+[3.2,8.3,9.2,3.3,10][v-1].toFixed(1)+' percentage points. This describes one benchmark condition.',
    note:'Table 10, zero-shot pronoun resolution. The input categories come from Winogender. Colors identify models.'
  },
  {
    section:8,refs:[],h:322,label:'Source in the 1.4 trillion-token mixture',min:1,max:6,step:1,value:6,
    alt:'A hundred tiles show the selected source’s share of all training tokens. A second strip counts passes through that source.',
    draw(v,g){
      const {text,rect,line}=g
      const i=v-1,n=[45,30,10,10,4,1][i],passes=[1.24,.75,.77,.21,.13,3.40][i]
      let s=text(320,30,['MassiveWeb','Books','C4','News','GitHub','Wikipedia'][i]+' · '+n+'% of training tokens',24)
      for(let j=0;j<100;j++)s+=rect(53+27*(j%20),47+23*Math.floor(j/20),23,19,j<n?'#6141c8':'#dedeea',4)
      s+=text(320,203,'Passes through this source',23)
      for(let j=0;j<4;j++){
        const width=125*Math.min(1,Math.max(0,passes-j))
        s+=rect(52+j*136,221,125,36,'#dedeea',5)
        if(width)s+=rect(52+j*136,221,width,36,'#00796e',5)
        s+=text(114+j*136,292,'Pass '+(j+1),21)
      }
      return s
    },
    readout(v){
      const i=v-1,p=[1.24,.75,.77,.21,.13,3.4][i]
      return [630,420,140,140,56,14][i]+' billion token presentations, about '+p.toFixed(2)+' passes. '+(p>1?'Some text from this source recurs.':'The allowance is less than one full pass.')
    },
    note:'Table A1. Each tile represents 1% of the full run. Each lower segment represents one pass through the selected subset. Token counts multiply the reported shares by 1.4 trillion.'
  }
]
