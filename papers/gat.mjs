export default {
  id:'gat',
  title:'Graph Attention Networks',
  authors:'Petar Veličković et al.',
  source:'https://arxiv.org/abs/1710.10903v3',
  year:2017,
  intro:'Two stations connect directly to Central. One has a small delay and the other a big one. How can a network learn how much to listen to each station?',
  sections:[
    {
      heading:'The graph decides who can talk',
      text:'Central has no reported delay yet. The stations directly connected to it, North and West, report eight and two minutes. East’s trains run on a separate branch. A graph attention network (GAT) builds Central a new set of clues using what Central, North and West report. Including Central’s own information keeps its local information in the update.\n\nWe call one round of message exchange a **layer**. This list of allowed senders is the **mask**. East contributes nothing to Central in this layer. Among the allowed senders, the model can give one connection more influence than another.',
      after:'Treat each station as a dot, or **node**, and each direct connection as a line, or **edge**. Select East and watch where its message stops. A large delay there cannot compensate for a missing edge. We choose the connections before the model starts assigning weights.\nFor the arithmetic below, put a placeholder zero in Central’s empty delay slot. A real forecast might also need a flag for missing reports so that a silent station looks different from an on-time one.',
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
        note:'Toy rail graph. Central can weigh its own information even though trains do not travel along the loop.',
        readout:v=>['West is adjacent and can send its current features.','North is adjacent and can send its current features.','The self-loop preserves Central’s own features.','East has no direct link to Central, so it is excluded from the mask.'][v-1]
      }
    },
    {
      heading:'Score each message to Central',
      text:'At each station, the same learned transformation turns measurements, called **features**, into a list of useful numbers. For this toy calculation, follow two transformed features, delay in minutes and a disruption clue based on a local signal. The attention rule looks at both the receiving and sending stations’ lists to produce one raw score for the message.\n\nSuppose the learned rule in this example uses only the sender’s disruption clue. North has clue 2, so its score is 2. West and Central have clue 1, so their scores are 1. The delay stays available as a separate feature to pass along.',
      after:'Change North’s delay to twelve minutes and look for the number that stays put. The score is still 2. In this example the disruption clue determines how strongly to listen. The minutes tell us what we hear. A learned scoring rule could also use the delay itself when computing its score.',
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
        note:'Toy pair-scoring rule. The paper combines both feature lists, then scales down negative scores with a rule called LeakyReLU.',
        readout:v=>'North’s message carries '+v+' minutes of delay. Its disruption clue stays 2, so the attention rule still outputs a score of 2.'
      }
    },
    {
      heading:'Turn raw scores into shares',
      text:'The raw scores 2, 1 and 1 are on an arbitrary scale. We want shares that sum to one so they can make a weighted mixture.\n**Softmax** first raises the same constant e to each score. Here e² is about 7.39 and e¹ is about 2.72. Sum those three values, then divide each by the sum. North gets about 57.6% of the weight. West and Central each get about 21.2%.\n\nSet North’s score to 1. Now all three get one third. Raise its score and both other shares fall, even with their raw scores fixed. The weights describe each source’s contribution relative to this particular group of senders.',
      after:'Try checking one division. Together the three converted scores total about 12.83, so West gets 2.72 divided by 12.83, about 0.212. East adds nothing to this denominator. Assigning it a raw score of zero would accidentally let it compete, since e raised to zero equals one.',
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
        note:'Illustrates Equations 2 and 4 with fictional scores and one feature. The displayed shares may round slightly away from 100%.',
        readout:v=>'The weighted delay clue is '+((8*Math.exp(v)+2*Math.exp(1))/(Math.exp(v)+2*Math.exp(1))).toFixed(2)+' minutes.'
      },
      aside:{
        title:'Normalize over Central’s neighborhood',
        formula:'αᵢⱼ = exp(eᵢⱼ) / Σₖ exp(eᵢₖ)',
        body:'The raw score from sender j to receiving node i is eᵢⱼ. The denominator adds exponentiated scores over all allowed senders k, including i. Multiply each transformed feature list by its share and sum the lists.',
        ref:'Equations 2–4'
      }
    },
    {
      heading:'Use the shares to add the messages',
      text:'Follow just the delay feature inside each message. At North’s original score of 2, multiply its 8-minute report by its 0.576 share. West contributes its 2-minute report times 0.212. Central contributes its 0-minute placeholder times 0.212. The weighted sum is about 5.03 minutes. Treat that number as a clue inside the new feature list. A later prediction can also use the other features.',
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
        note:'Toy weighted sum for one feature, with rounded values. The paper’s layer also applies an activation function.',
        readout:v=>{const p=Math.E/(Math.E+2),q=1/(Math.E+2);return 'North contributes '+(v*p).toFixed(2)+' minutes. West contributes '+(2*q).toFixed(2)+' minutes. Sum: '+(v*p+2*q).toFixed(2)+' minutes.';}
      },
      after:'With three equal shares, the same reports give (8 + 2 + 0) / 3, about 3.33 minutes. The messages themselves stayed fixed. Paying more attention to North shifts the mixture toward its larger delay.\nMove North’s delay from eight to twelve while holding the shares fixed. The four extra minutes add roughly 4 × 0.576 = 2.30 minutes to the mixture. This isolates the effect of changing what a message carries.'
    },
    {
      heading:'Let separate heads gather separate clues',
      text:'A single mixture can compress away an important clue. A **head** has its own learned feature transformation and attention rule. One could focus on delays on feeder lines while another uses local measurements more heavily.\nBoth read the same allowed senders and produce their own feature lists. Between the input and the prediction, the hidden layers put the lists side by side so the next layer can use both. The paper averages head outputs when using several heads in the final prediction layer.',
      after:'With all three heads visible, the next layer can see [6.0, 2.8, 1.1]. The average alone, 3.3, would look just like three identical predictions of 3.3. Keeping the entries separate leaves a clue about how far apart the views are.',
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
        note:'Fictional heads with fixed shares. A real head has its own learned feature transformation as well.',
        readout:v=>['Head 1 returns 6.0 minutes.','Heads 1 and 2 return 6.0 and 2.8 minutes.','Three heads return 6.0, 2.8 and 1.1 minutes.'][v-1]
      }
    },
    {
      heading:'Compare learned and equal shares',
      text:'Would learned shares help on a real graph? The authors tested on protein interaction graphs, where each node represents a protein and each protein can have several labels. Two entire protein interaction graphs were held out for testing.\nThe authors also tested the same architecture with equal weight for every permitted neighbor. Table 3 shows what changed when the only difference in that comparison was the ability to learn the shares.\nFor the rail example, imagine withholding every station in another city. Success there would tell us more about how well the learned rule travels than hiding a few reports from familiar stations.',
      after:'GAT scored 0.973 micro-F1 against 0.934 with equal shares. Micro-F1 pools decisions across labels, rewarding both a high share of predicted labels being right and a high share of correct labels being found. The gain depends on the task.\nIn Table 2 the earlier GCN scored 81.5% accuracy on Cora versus 83.0% for GAT, and both scored 79.0% on Pubmed. The shares show how this layer mixed its inputs. They alone do not identify what caused a real delay or a biological outcome.',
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
        note:'Published Table 3 on held-out graphs. GraphSAGE* was the authors’ adjusted comparison model.',
        readout:v=>v===1?'GraphSAGE* is an adjusted comparison architecture. It differs in more than how it weighs messages.':'Compare the two GAT rows with the same architecture. Their difference in micro-F1 is 0.039.'
      }
    }
  ],
  takeaway:'Graph attention lets each node mix allowed neighbors’ features in different proportions that it learns from data.',
  check:{
    question:'Suppose East is newly connected to West and reports a ten-minute delay. In the next layer, does East enter Central’s softmax denominator? How could it affect Central later?',
    answer:'Central normalizes across its own direct neighbors and itself, so East is absent from that denominator. In one layer East can influence West. The following layer lets Central use West’s updated features.\nFor the original scores the denominator is still e² + e¹ + e¹. In the next round West could carry a different delay clue, a different score or both. Even then, East’s influence depends on what West retained and how much weight Central gives West.'
  }
};
