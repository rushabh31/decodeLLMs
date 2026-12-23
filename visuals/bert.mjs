export default [
  {
    section:1,refs:[['2',5]],label:'Input position',min:1,max:7,step:1,value:3,h:266,
    alt:'A selected token gets its own word-piece, segment, and position embedding.',
    note:"Figure 2’s packing rule illustrated with Mira’s question and passage. Each highlighted input adds three embedding vectors. Segment membership does not block the other segment from attention.",
    draw(v,g){
      const {text,rect,arrow,line}=g;const words=['[CLS]','Mira','waited','[SEP]','By','water','[SEP]'];
      let out=text(321,32,'[CLS] A [SEP] B [SEP]',24);
      words.forEach((word,i)=>{
        const x=48+i*90,ink=i===v-1?'#6746ce':'#5a5372';
        out+=rect(x-39,51,78,46,i===v-1?'#e6ddff':'#f1eef6',7)+text(x,81,word,20,ink);
      });
      const parts=[words[v-1],v<=4?'Segment A':'Segment B','Position '+(v-1)];
      parts.forEach((s,i)=>{
        const x=121+i*199,y=139,c=['#6746ce','#00796e','#285db5'][i];
        out+=rect(x-81,y,162,43,['#e6ddff','#c8f2e6','#dceaff'][i],8)+text(x,y+28,s,21,c);
        if(i<2)out+=text(x+99,y+29,'+',24);
      });
      return out+arrow(319,188,319,215)+text(320,244,'One input vector',23);
    },
    readout(v){return 'Position '+(v-1)+' adds the '+['[CLS]','Mira','waited','[SEP]','By','water','[SEP]'][v-1]+' token vector, segment '+(v<=4?'A':'B')+' and its position vector.';}
  },
  {
    section:2,refs:[['1',3]],label:'Training phase',min:1,max:3,step:1,value:1,h:245,
    alt:'The same BERT encoder is followed by different pre-training or fine-tuning output heads.',
    note:"Figure 1 redrawn. Switch between the shared encoder’s selected-token predictions and its next-sentence decision. Both losses train the encoder.",
    draw(v,g){
      const {text,rect,flow}=g;
      const tokens=[['Mira','waits','by','[MASK]'],['[CLS]','First','[SEP]','Second'],['Who?','[SEP]','Mira','waits']][v-1];
      const hot=[[3],[0],[2,3]][v-1];
      const input=tokens.map((t,i)=>{
        const x=110+140*i, active=hot.includes(i)
        return g.tag(x,38,t,active?'#c8f2e6':'#e9e5fc',active?'#00624c':'#373366',127,46,22)
          +(active?g.flow(x,65,Math.max(205,Math.min(432,x)),97,'#00796e'):g.line(x,65,320,97,'#c1bdde',2))
      }).join('');
      const output=['Predict “water”','IsNext or NotNext','Start and end scores'][v-1];
      return input+
        rect(179,98,282,51,'#e6ddff',10)+text(320,130,'BERT encoder',25,'#6746ce')+flow(320,151,320,178)+
        rect(107,184,426,51,'#c8f2e6',10)+text(321,218,output,24,'#00796e');
    },
    readout(v){return ['Pre-training: compare the masked output to the original token.','Pre-training: use the initial [CLS] representation to score the text pair.','Fine-tuning: adapt the pre-trained encoder and learn a task-specific head.'][v-1];}
  },
  {
    section:3,refs:[['3',13]],label:'Context architecture',min:1,max:3,step:1,value:1,h:220,
    alt:'The center token receives information from both directions in BERT or from differently restricted paths in GPT and ELMo.',
    note:"Schematic routes after Figure 3. Follow which surrounding words can contribute to the highlighted position in each model.",
    draw(v,g){
      const {text,rect,path,arrow}=g;
      const words=['Mira','passed','bank','by','water'];
      let out=text(320,31,['BERT','OpenAI GPT','ELMo'][v-1],26);
      words.forEach((s,i)=>{
        const x=77+121*i;
        out+=rect(x-49,130,98,44,i===2?'#e6ddff':'#f1eef6',8)+text(x,159,s,22,i===2?'#6746ce':'#202238');
      });
      const join=v===3?'Two directional outputs':'Updated center';
      out+=path('M199 128 Q234 77 301 81','#6746ce',3)+arrow(273,83,300,81,'#6746ce',2);
      if(v!==2)out+=path('M565 127 Q495 62 343 82','#00796e',3)+arrow(366,79,343,82,'#00796e',2);
      if(v===3){
        out+=rect(221,60,96,47,'#e6ddff',9,'#6746ce',2)+text(269,90,'Left',22,'#6746ce');
        out+=rect(323,60,96,47,'#c8f2e6',9,'#00796e',2)+text(371,90,'Right',22,'#00796e');
      }else out+=rect(269,60,102,47,'#f5f2ff',10,'#6746ce',2)+text(320,91,'bank',23,'#6746ce');
      out+=text(320,208,join,22);
      return out;
    },
    readout(v){return ['BERT mixes left and right context within the same layers.','OpenAI GPT’s left-to-right model uses earlier positions.','ELMo combines the outputs of separately directional networks.'][v-1];}
  },
  {
    section:4,refs:[],label:'Null answer score × 10',min:20,max:40,step:1,value:34,h:207,
    alt:'A span score of 3.7 is compared with the null score plus a threshold of 0.5.',
    note:"Invented span scores for Section 4.3. Move the null score across 3.2 to see which side of the 0.5 decision gap the best text lands.",
    draw(v,g){
      const {text,rect}=g;const b=v/10;
      let out=text(320,32,3.7>b+.5?'Return the span':'Return no answer',25);
      [[62,'Span',3.7,'#00796e'],[122,'Null + threshold',b+.5,'#6746ce']].forEach(([y,label,n,c])=>{
        out+=text(209,y+24,label,22,c,650,'end')+rect(228,y,n*70,27,c,6)+text(240+n*70,y+23,n.toFixed(1),22,c,700,'start');
      });
      return out;
    },
    readout(v){return 'Span 3.7. Null plus threshold '+(v/10+.5).toFixed(1)+'. '+(v<32?'Return the passage text.':'Abstain.');}
  },
  {
    section:5,refs:[['4',15]],label:'Downstream task panel',min:1,max:4,step:1,value:3,h:237,
    alt:'Choose between sentence-pair classification, single-sentence classification, question answering, and token tagging.',
    note:"Figure 4 with short teaching inputs. The colored positions identify the encoder outputs read by the head for each task.",
    draw(v,g){
      const {text,rect,line,circle,arrow}=g;
      const cases=[
        [['[CLS]','A','[SEP]','B','[SEP]'],[0],'Pair label'],
        [['[CLS]','A','[SEP]'],[0],'Text label'],
        [['[CLS]','Question','[SEP]','Passage','[SEP]'],[3],'Start and end'],
        [['[CLS]','Mira','waits','[SEP]'],[1,2],'Token labels']
      ];
      const [words,used,label]=cases[v-1], left=(640-words.length*115)/2;
      let out=text(320,31,label,25,'#00796e')+rect(75,119,490,33,'#e6ddff',8)+text(319,143,'Shared BERT architecture',22,'#6746ce');
      words.forEach((s,i)=>{
        const x=left+57+i*115;
        out+=rect(x-49,174,98,40,'#f3eff8',7)+text(x,201,s,20)+line(x,173,x,152,'#a89abc',2);
        if(used.includes(i))out+=circle(x,102,8,'#6746ce')+arrow(x,94,x,57,'#00796e',3);
      });
      return out;
    },
    readout(v){return ['Sentence-pair classification reads the [CLS] output.','Single-sentence classification reads the [CLS] output.','Span extraction scores the passage token positions.','Tagging predicts a label for each word position.'][v-1];}
  },
  {
    section:6,refs:[['5',16]],label:'Pre-training steps (thousands)',min:200,max:1000,step:200,value:600,h:241,
    alt:'Schematic curves show downstream MNLI accuracy for masked and left-to-right BERT over pre-training checkpoints.',
    note:"Schematic curves from Figure 5. Each checkpoint is fine-tuned on MNLI, turning pretraining duration into a downstream comparison.",
    draw(v,g){
      const {text,line,path,circle}=g;const i=(v-200)/200, x=98+119*i;
      const yA=[103,86,75,68,66],yB=[149,134,122,114,109];
      const curve=(points)=>points.map((y,k)=>(k?'L':'M')+(98+119*k)+' '+y).join(' ');
      let out=text(318,32,'MNLI after fine-tuning',24)+line(84,168,589,168)+line(84,57,84,168)+
        path(curve(yA),'#00796e',4)+path(curve(yB),'#b52e62',4)+line(x,57,x,168,'#a597ba',2)+circle(x,yA[i],7,'#00796e')+circle(x,yB[i],7,'#b52e62');
      return out+text(184,207,'Masked LM',22,'#00796e')+text(462,207,'Left-to-right LM',22,'#b52e62');
    },
    readout(v){return 'At '+v+' thousand pre-training steps, the masked model has the higher MNLI score after fine-tuning.';}
  },
  {
    section:2,
    refs:[],
    label:"River clue score (tenths)",
    min:0,
    max:20,
    step:2,
    value:14,
    h:256,
    alt:"As the river key fits the bank query better, its attention band widens, carrying more of the water feature into the token representation.",
    note:"Toy attention head for “the bank between the river and the market.” River contributes [1, 0] and market contributes [0, 1]. Actual heads mix more tokens and entries.",
    draw(v,g){
    const {text,rect,tag,path}=g;
    const river=1/(1+Math.exp(1-v/10)), finance=1-river;
    return text(320,29,'One attention head updates “bank”',25)+
      tag(154,77,'river clue','#d8f0ff','#2458ac',208,45,24)+
      tag(486,77,'market clue','#eedfff','#6141c8',208,45,24)+
      path('M154 103 Q154 148 279 158','#2458ac',32*river)+path('M486 103 Q486 148 361 158','#6141c8',32*finance)+
      tag(320,169,'Mixed value','#f4f0f9','#292540',176,44,24)+
      rect(72,209,496*river,14,'#2458ac',6)+rect(72+496*river,209,496*finance,14,'#6141c8',6)+
      text(165,248,'Water '+Math.round(river*100)+'%',22,'#2458ac')+text(474,248,'Finance '+Math.round(finance*100)+'%',22,'#6141c8');
  },
    readout(v){
    const w=1/(1+Math.exp(1-v/10));
    return 'Softmax of clue scores '+(v/10).toFixed(1)+' and 1.0 gives river '+w.toFixed(2)+' of the mix. Its value vector contributes that fraction to the new state for “bank.”';
  }
  }
];
