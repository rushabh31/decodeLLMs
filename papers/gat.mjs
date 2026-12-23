export default {
  id:'gat',
  title:'Graph Attention Networks',
  authors:'Petar Veličković et al.',
  source:'https://arxiv.org/abs/1710.10903v3',
  year:2017,
  intro:"Central can listen to North and West. One clue helps decide whose delay report matters most. The attention calculation mixes the available reports without opening connections that are absent in the graph.",
  sections:[
    {
      heading:"Which reports can Central read?",
      text:"Draw a link from Central to North and West, and give Central a link to itself so it can use its own reading. East is on another branch. The **mask** is the list of senders this calculation may read. It leaves East out before any delays are compared. Central has no delay report in our toy, so the drawing makes its carried delay zero. An actual forecasting system could mark a missing report separately from a report of zero.",
      after:"Each graph-attention layer updates a receiving node by combining features at the eligible senders.",
      figure:{
        alt:'Central receives delay information from two nearby stations and itself. East has no direct link to Central.',
        label:'Candidate message',min:1,max:4,step:1,value:2,
        h:255,
        draw:(v,g)=>{
          const {text,circle,line,path,flow}=g;
          let svg=line(117,161,306,161,'#285db5',9)+line(320,148,320,74,'#00796e',9);
          svg+=path('M459 154 H496 Q516 154 516 135 V116 H531','#bfc0d0',4);
          svg+=flow(142,161,288,161,'#285db5',3)+flow(320,89,320,130,'#00796e',3);
          svg+=path('M343 151 C399 109 402 208 347 176','#6746ce',3)+path('M361 174 L347 176 L354 187','#6746ce',3);
          svg+=circle(117,161,16,'#dceaff','#285db5',3)+circle(320,67,16,'#c8f2e6','#00796e',3)+circle(320,161,24,'#e6ddff','#6746ce',4);
          svg+=circle(545,116,16,'#f0eff5','#8b8aa1',3);
          svg+=text(117,130,'West',23,'#285db5',700)+text(117,204,'2 min',23,'#285db5');
          svg+=text(269,46,'North',23,'#00796e',700,'end')+text(365,46,'8 min',23,'#00796e',600,'start');
          svg+=text(320,218,'Central · 0 min',24,'#4935a0',700)+text(548,80,'East',23,'#686982',700);
          const focus=[[117,161],[320,67],[320,161],[545,116]][v-1];
          svg+=circle(focus[0],focus[1],v===3?31:24,'none',v===4?'#ba3863':'#6141c8',3);
          return svg+text(548,199,'No direct link',22,'#686982');
        },
        note:"Invented rail network. The self-loop carries local information rather than a track segment.",
        readout:v=>['West has a direct link and can send its clues.','North has a direct link and can send its clues.','Central can also use the clues it already has.','East is two links away, so its report cannot reach Central in one round.'][v-1]
      }
    },
    {
      heading:"What sets the raw attention score?",
      text:"Make a short row for each station with facts the program can use. In the toy, the row has a delay and a separate disruption clue. The learned scoring rule can use facts about both the receiver and sender. In this drawing it uses the disruption clue to score North 2 and West and Central 1 each.\nChange North’s delay to twelve minutes. That changes what its message can contribute, but its separate clue and score stay the same. The next step turns those scores into shares.",
      after:'In the full program the sender and receiver can both supply clues for deciding how much a message counts. The delay can then affect both what a station says and how much the receiver listens.',
      figure:{
        alt:'North, West and Central each have a delay feature and a disruption clue. The toy scoring rule copies the disruption clue into the raw score.',
        label:'North delay in the message (minutes)',min:8,max:12,step:1,value:8,
        h:222,
        draw:(v,g)=>{
          const {text,rect,flow}=g;
          let svg=text(241,28,'Delay',23,'#285db5',700)+text(369,28,'Disruption',23,'#00796e',700)+text(549,28,'Raw score',23,'#4935a0',700);
          for(const [i,[name,delay,clue]] of [['North',v,2],['West',2,1],['Central',0,1]].entries()){
            const y=52+i*51;
            svg+=text(153,y+26,name,23,'#202238',700,'end')+rect(188,y,106,38,'#dceaff',7,i===0&&v>8?'#6141c8':'none',3)+text(241,y+27,delay+' min',22,'#285db5',650)+(i===0?rect(190,y+33,102*delay/12,4,'#285db5',2):'');
            svg+=rect(316,y,106,38,'#c8f2e6',7)+text(369,y+27,clue,23,'#00796e',700)+flow(437,y+19,481,y+19,'#6746ce',2.5);
            svg+=rect(495,y,108,38,'#e6ddff',7)+text(549,y+27,clue,23,'#4935a0',700);
          }
          return svg;
        },
        note:"Invented scoring rule. In the paper the two transformed rows enter the attention calculation, followed by a LeakyReLU.",
        readout:v=>'North’s message carries '+v+' minutes of delay. Its disruption clue stays 2, so the attention rule still outputs a score of 2.'
      }
    },
    {
      heading:"What changes when one raw score rises?",
      text:"Raise a number called e, about 2.72, to the powers 2, 1 and 1, the raw scores. This gives a larger result for a larger score. The results are about 7.39, 2.72 and 2.72. Divide by their sum, about 12.83. North gets 57.6% and the other two each 21.2%. At North score 1, every sender instead gets one third.\nEast adds no term to the sum. If we assigned it score zero while leaving it in the softmax, e⁰ = 1 would give it a share.",
      after:"Changing the raw score at one eligible sender changes everyone’s share through the denominator.",
      figure:{
        alt:'Raw attention scores for North, West and Central become normalized attention shares. Only North’s raw score changes.',
        label:'Raw attention score for North',min:0,max:5,step:.5,value:2,h:237,
        draw:(v,g)=>{
          const {text,rect,flow}=g;
          const scores=[v,1,1],den=scores.reduce((sum,n)=>sum+Math.exp(n),0);
          let svg=text(173,28,'Raw score',23,'#202238',700)+text(473,28,'Attention share',23,'#202238',700);
          for(const [i,[name,color,light]] of [['North','#00796e','#c8f2e6'],['West','#285db5','#dceaff'],['Central','#4935a0','#e6ddff']].entries()){
            const y=50+i*54,share=Math.exp(scores[i])/den;
            svg+=text(103,y+25,name,22,color,700,'end')+rect(121,y,95,36,light,6)+text(168,y+26,scores[i].toFixed(1),24,color,700);
            svg+=flow(230,y+19,281,y+19,color,2.5)+rect(296,y,247,36,light,6)+rect(296,y,247*share,36,color,6);
            svg+=text(624,y+25,(100*share).toFixed(1)+'%',22,color,700,'end');
          }
          const delay=(Math.exp(v)*8+Math.exp(1)*2)/den;
          return svg+text(320,221,'Weighted delay clue · '+delay.toFixed(2)+' min',24,'#202238',700);
        },
        note:"Invented masked softmax from Equations 2 and 4. The three allowed shares total one before rounding.",
        readout:v=>'The weighted delay clue is '+((8*Math.exp(v)+2*Math.exp(1))/(Math.exp(v)+2*Math.exp(1))).toFixed(2)+' minutes.'
      },
      aside:{
        title:'Normalize over Central’s neighborhood',
        formula:'αᵢⱼ = exp(eᵢⱼ) / Σₖ exp(eᵢₖ)',
        body:"For receiver i, exponentiate eᵢⱼ and normalize across eligible j. Use these normalized scores to multiply and add the transformed feature rows.",
        ref:'Equations 2–4'
      }
    },
    {
      heading:"How much delay enters the updated row?",
      text:"Use the default invented shares. North contributes 0.576 × 8 ≈ 4.61 minutes and West contributes 0.212 × 2 ≈ 0.42. Central’s placeholder contributes zero. The sum is about 5.03 minutes. Equal shares instead give (8 + 2 + 0)/3 ≈ 3.33.\nNow increase North’s delay to twelve but keep the shares fixed. Its four extra minutes bring about 2.30 more minutes into the mixed feature. This update is a clue, which further features and layers can use.",
      figure:{
        alt:'North contributes 4.61 minutes, West contributes 0.42 minutes and Central contributes zero, totaling a weighted clue of 5.03 minutes.',
        label:'North delay while weights stay fixed',min:0,max:12,step:1,value:8,
        h:229,
        draw:(v,g)=>{
          const {text,rect,line}=g;
          const p=Math.E/(Math.E+2),q=1/(Math.E+2);
          let svg=text(373,25,'Delay × share',23,'#202238',700)+text(552,25,'Contribution',23,'#202238',700);
          for(const [i,[name,math,contribution,color,fill]] of [
            ['North',v+' × 0.576',(v*p).toFixed(2),'#00796e','#c8f2e6'],
            ['West','2 × 0.212','0.42','#285db5','#dceaff'],
            ['Central','0 × 0.212','0.00','#4935a0','#e6ddff']
          ].entries()){
            const y=45+i*42;
            svg+=text(120,y+24,name,23,color,700,'end')+rect(137,y+9,145,13,'#f2eff8',5);
            if(Number(contribution))svg+=rect(137,y+9,145*Number(contribution)/7,13,color,5);
            svg+=text(373,y+25,math,23,color,650)+rect(492,y,120,33,fill,6)+text(552,y+24,contribution,23,color,700);
          }
          svg+=line(492,173,612,173,'#686982',2);
          return svg+text(475,209,'Sum',23,'#202238',700,'end')+text(552,210,(v*p+2*q).toFixed(2)+' min',26,'#202238',700);
        },
        note:"Invented single feature weighted at the three eligible stations. The GAT layer also applies an activation.",
        readout:v=>{const p=Math.E/(Math.E+2),q=1/(Math.E+2);return 'North contributes '+(v*p).toFixed(2)+' minutes. West contributes '+(2*q).toFixed(2)+' minutes. Sum: '+(v*p+2*q).toFixed(2)+' minutes.';}
      },
      after:"The delay changed while the toy score stayed fixed. A learned scoring function could use delay as well, changing both the weight and the feature."
    },
    {
      heading:"Why use several attention heads?",
      text:"One head can learn to listen to strongly disrupted stations. Another can put more weight on Central’s own features. Each such set of message rules is a **head**. It has a separate transformation and attention weights. Three toy heads produce [6.0, 2.8, 1.1] when placed side by side. A simple mean of 3.3 would erase their disagreement.\nThe original GAT concatenates head outputs in intermediate layers and averages heads in its final prediction layer when that layer uses multiple heads.",
      after:"Concatenation gives the next transformation access to the distinct mixtures. Averaging produces a single prediction-sized row.",
      figure:{
        alt:'Each attention head weighs the same three stations differently and places its result beside the previous head’s result.',
        label:'Attention heads shown',min:1,max:3,step:1,value:2,h:174,
        draw:(v,g)=>{
          const {text,rect,line,circle}=g;
          const heads=[[.70,.20,.10],[.20,.60,.20],[.10,.15,.75]], colors=['#00796e','#285db5','#6746ce'];
          let svg='';
          for(const [i,weights] of heads.slice(0,v).entries()){
            const x=21+i*202;
            svg+=text(x+82,30,'Head '+(i+1),23,'#202238',700);
            let cursor=x;
            for(const [j,weight] of weights.entries()){
              svg+=rect(cursor,46,163*weight,25,colors[j],0);
              cursor+=163*weight;
            }
            svg+=rect(x,88,163,45,'#f1ecff',6)+text(x+81,118,(weights[0]*8+weights[1]*2).toFixed(1)+' min',23,'#4935a0',700);
          }
          svg+=circle(26,154,5,colors[0])+text(38,162,'North',21,colors[0],700,'start');
          svg+=circle(131,154,5,colors[1])+text(143,162,'West',21,colors[1],700,'start');
          return svg+circle(225,154,5,colors[2])+text(237,162,'Central',21,colors[2],700,'start');
        },
        note:"Invented per-head outputs. Each position in the vector represents a separate head’s mixture.",
        readout:v=>['Head 1 returns 6.0 minutes.','Heads 1 and 2 return 6.0 and 2.8 minutes.','Three heads return 6.0, 2.8 and 1.1 minutes.'][v-1]
      }
    },
    {
      heading:"Did learned shares help beyond the training graphs?",
      text:"Two protein interaction graphs were held out for testing, so both their nodes and links were absent during training. Table 3 reports 0.973 micro-F1 for GAT versus 0.934 for the equal-weight GAT comparison. Micro-F1 pools individual label decisions before combining precision and recall. This controlled comparison alters how eligible neighbors receive their weights.\nCitation classification differs. Table 2 shows 83.0% accuracy for GAT versus 81.5% for GCN on Cora, while both achieve 79.0% on Pubmed. The observed benefit depends on task and graph.",
      after:"Learned shares describe how a layer assembled its features. They do not identify a cause for real train delays or protein interactions.",
      figure:{
        alt:'Protein interaction benchmarks from Table 3 compare GraphSAGE variant, constant-attention GAT and learned-attention GAT.',
        label:'Highlight the controlled comparison',min:1,max:2,step:1,value:2,
        h:214,
        draw:(v,g)=>{
          const {text,rect,line}=g;
          let svg=text(620,27,'Protein graphs · micro-F1',23,'#202238',700,'end');
          for(const [i,[name,score,color]] of [['GraphSAGE*',.768,'#285db5'],['Equal shares',.934,'#00796e'],['Learned shares',.973,'#6746ce']].entries()){
            const y=48+i*45;
            if((v===1&&i===0)||(v===2&&i>0))svg+=rect(7,y-4,624,38,'#f6f2ff',6,'#6141c8',1.5);
            svg+=text(184,y+24,name,22,'#202238',650,'end')+rect(201,y,343,30,'#f4f1fb',5)+rect(201,y,score*343,30,color,5);
            svg+=text(624,y+24,score.toFixed(3),22,color,700,'end');
          }
          return svg+line(201,44,201,177,'#686982',1.5)+text(201,202,'0',21,'#686982')+text(544,202,'1',21,'#686982');
        },
        note:"Reported held-out-graph micro-F1 from Table 3. GraphSAGE* is the paper’s adjusted implementation.",
        readout:v=>v===1?'GraphSAGE* is an adjusted comparison architecture. It differs in more than how it weighs messages.':'Compare the two GAT rows with the same architecture. Their difference in micro-F1 is 0.039.'
      }
    }
  ],
  takeaway:"A station can only gather messages from allowed connections. It learns how much to use from each, and can make several different mixtures before it predicts.",
  check:{
    question:"East connects to West but still has no direct edge to Central. Does East enter Central’s next softmax? How can its report reach Central later?",
    answer:"Central still uses its old set of eligible senders, so East supplies no separate score or denominator term. West can update from East in one round. In the next round, Central can combine a changed West feature or attention score with the rest of its neighborhood."
  }
};
