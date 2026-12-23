export default {
  id:'bert',
  title:'BERT: Pre-training of Deep Bidirectional Transformers for Language Understanding',
  authors:'Jacob Devlin et al.',
  source:'https://arxiv.org/abs/1810.04805v2',
  year:2018,
  intro:"Mira passed the bank. The words “as the river rose” can tell us which kind of bank she passed. BERT learns to bring those later clues into the description it builds for the earlier word.",
  sections:[
    {
      heading:"Which clue can reach the blank?",
      text:"Read “Mira passed the …” and then reveal “as the river rose.” A word on the right can help fill the blank. BERT uses an **encoder**, a part that builds a row of numbers at every word or word piece. The row for the blank can gather clues from other rows on both sides. Reading the clues in both directions is called **bidirectional**. Cover “river” again and more answers become plausible.",
      figure:{
        alt:'A hidden word receives clues from words on the left and a progressively revealed phrase on the right.',
        label:'Words visible after the gap',min:0,max:4,step:1,value:3,h:213,
        draw:(v,g)=>{
          const {text,rect,path,arrow,circle}=g;
          const words=[
            [20,62,'Mira'],[88,89,'passed'],[183,50,'the'],
            [239,122,'[MASK]'],[367,45,'as'],[418,50,'the'],[474,65,'river'],[545,70,'rose']
          ];
          let out=text(320,37,'Clues reach both ways',25)+
            path('M131 99 Q215 40 286 97','#6746ce',3)+arrow(276,91,288,100,'#6746ce',3);
          if(v>=3)out+=path('M507 98 Q419 38 315 96','#00796e',3)+arrow(328,89,313,99,'#00796e',3);
          words.forEach(([x,w,word],i)=>{
            const active=i<4||v>=i-3, mask=i===3;
            const fill=mask?'#ffe1bd':i<3?'#e6ddff':active?'#c8f2e6':'#f1eff6';
            const ink=mask?'#933a09':i<3?'#6746ce':'#00796e';
            out+=rect(x,104,w,46,fill,9);
            out+=active?text(x+w/2,135,word,22,ink):g.line(x+12,127,x+w-12,127,'#9b93ad',2);
          });
          return out+text(320,193,v>=3?'“River” points toward bank':'What might fill the gap?',23);
        },
        readout:v=>['Only “Mira passed the” is visible.','“As” appears after the gap.','“As the” appears after the gap.','“River” appears and points toward “bank.”','The full clue is “as the river rose.”'][v],
        note:"Invented sentence and paths. The arrows represent permitted context, without claiming measured attention weights."
      }
    },
    {
      heading:"What happens to a selected word?",
      text:"Keep “bank” as the answer key. BERT selects 15% of positions to check during practice. Of those, it covers 80% with [MASK], replaces 10% with a random piece of text and leaves 10% unchanged. We call this practice **masked language modeling**. Multiplying 15% by 80% gives about 12% of all input positions that show [MASK]. Switch to the random replacement. The model sees “road,” yet the answer key still says “bank.”\nA second practice exercise asks whether one passage really followed another. BERT gives that yes-or-no question its own special first position, [CLS], whose row carries the clues for the answer.",
      figure:{
        alt:'The input at a selected position changes between mask, replacement and unchanged. The answer key remains bank.',
        label:'Input at the selected position',min:1,max:3,step:1,value:1,h:254,
        readout:v=>['[MASK] · about 80% of selected positions','Random replacement · about 10% of selected positions','Unchanged · about 10% of selected positions'][v-1],
        draw:(v,g)=>{
          const {text,tag,flow,rect}=g;
          const [shown,ink,fill,share]=[['[MASK]','#6746ce','#e6ddff',80],['boat','#b52e62','#ffdeeb',10],['bank','#285db5','#dceaff',10]][v-1];
          let out=text(320,32,'The target is saved before the input changes',25);
          out+=text(158,82,'What BERT sees',23,ink)+text(478,82,'Training target',23,'#00796e');
          out+=tag(158,128,shown,fill,ink,187,48,26)+tag(478,128,'bank','#c8f2e6','#00796e',187,48,26)+flow(260,128,376,128);
          out+=rect(100,181,440,19,'#f0edf7',6)+rect(100,181,4.4*share,19,ink,6);
          return out+text(320,224,`${share}% of selected positions`,22,'#61667a');
        },
        note:"First pick a word to practice predicting. Then, of every 100 such picks, replace about 80 with a blank, 10 with another word, and leave 10 as they were."
      },
      aside:{
        title:'What does one input position contain?',
        formula:'Input = token vector + segment vector + position vector',
        body:"The encoder input sums a token embedding, a position embedding and a segment embedding at each token. The first identifies its word piece, the second its position and the third whether it came from segment A or B.",
        ref:'Figure 2, Section 3'
      }
    },
    {
      heading:"Can the same word get different rows?",
      text:"Switch between “Mira passed the bank as the river rose” and “Mira passed the bank to deposit cash.” A token is one piece of text, such as a word or part of a word. The first token lookup for “bank” is identical when the word is visible in both. It occurs at the same position in the same segment, too. The input row is therefore identical. Elsewhere in the sentence there are different tokens and different rows.\n**Self-attention** lets rows in the same sentence combine clues from other rows. The “bank” row can give a large share to information from “river” in one sentence and “cash” in the other. Later layers transform those mixed rows again, leaving the “bank” position with information about this occurrence.",
      figure:{
        alt:'The same bank token takes on different contextual clues when its nearby words are about water or cash.',
        label:'Context sentence',min:1,max:2,step:1,value:1,h:234,
        draw:(v,g)=>{
          const {text,rect,flow,circle,arrow}=g;
          const river=v===1, word=river?'river':'cash', other=river?'rose':'deposit', result=river?'Water clue':'Money clue';
          const color=river?'#00796e':'#b52e62', soft=river?'#c8f2e6':'#ffdeeb';
          let art=text(141,34,'Input tokens',24)+text(492,34,'Contextual token',24);
          art+=rect(55,104,166,48,'#e6ddff',9)+text(138,136,'bank',24,'#6746ce');
          art+=rect(55,54,166,40,soft,8)+text(138,82,word,22,color)+rect(55,163,166,40,soft,8)+text(138,191,other,22,color);
          art+=g.path('M223 74 Q330 74 355 116',color,6)+g.path('M223 183 Q329 184 355 137',color,2.5);
          art+=flow(227,128,352,128,'#6746ce',3)+rect(369,87,232,86,soft,11)+text(485,120,'bank',26,color)+text(485,156,result,22,color);
          art+=text(322,225,'Same starting word, different neighbors',23);
          return art;
        },
        readout:v=>v===1?'“Mira passed the bank as the river rose.”':'“Mira passed the bank to deposit cash.”',
        note:"Two invented contexts with identical token, position and segment at “bank.” Link widths show illustrative clue paths."
      },
      after:"If “bank” is hidden, the program can use that row to predict the missing text. The same rows can help it learn a new job, such as locating an answer in a paragraph."
    },
    {
      heading:"Where does the answer head look?",
      text:"Ask “Where did Mira wait?” and feed the question together with “Mira waited on the river bank.” BERT encodes them as one sequence. Attention allows tokens in the passage to pick up information from the question. Add two learned rows of numbers, called output vectors, that score each token as a possible start and end.\nDuring **fine-tuning** the provided answer boundaries supervise those scores, updating both the encoder and the two new vectors. For a new question, find the best-scoring valid span in the passage.",
      figure:{
        alt:'A highlight in the passage marks a candidate answer span from the fixed starting word to a selectable end word.',
        label:'Words in the answer span',min:1,max:3,step:1,value:2,h:190,
        draw:(v,g)=>{
          const {text,rect,line,circle}=g;
          const words=[[97,71,'Mira'],[173,87,'waited'],[265,49,'on'],[319,58,'the'],[382,76,'river'],[463,82,'bank.']];
          let out=text(320,33,'Where did Mira wait?',25,'#6746ce');
          words.forEach(([x,w,word],i)=>{
            const selected=i>=3&&i<3+v;
            out+=rect(x,72,w,48,selected?'#c8f2e6':'#f1edf9',8)+text(x+w/2,104,word,23,selected?'#00796e':'#202238');
          });
          const edge=[377,458,545][v-1];
          return out+line(319,138,edge,138,'#00796e',3)+circle(319,138,5,'#00796e')+circle(edge,138,5,'#00796e')+
            text((319+edge)/2,175,'Candidate span',22,'#00796e');
        },
        note:"Toy span. The diagram holds the starting token fixed, while the full model scores starts and ends across the passage.",
        readout:v=>['“the” leaves out the place','“the river” names the water','“the river bank” identifies the place'][v-1]
      }
    },
    {
      heading:"Why does a longer answer win?",
      text:"Set the start score for “the” to 1.7. An end at “river” scores 0.8, so “the river” gets 1.7 + 0.8 = 2.5. At “bank” with end score 2.0, “the river bank” scores 3.7. Change the second end score to 0.8 and the two spans tie.\nThe same starting term enters both totals. For this pair, it drops out when we take their difference. If we compare another start as well, its change can affect the winner. The full model excludes endpoints that lie before their starts.",
      figure:{
        alt:'Vary the end score for bank while the start stays fixed. The highlighted span changes after the competing score is crossed.',
        label:'End score for “bank” in tenths',min:0,max:25,step:1,value:20,
        readout:v=>v===8?'Both candidate spans score 2.5':v>8?`“the river bank” wins with ${(1.7+v/10).toFixed(1)}`:'“the river” wins with 2.5',
        h:237,
        draw:(v,g)=>{
          const {text,rect,arrow}=g;
          let art=text(94,32,'Start score',23)+text(289,32,'End score',23)+text(523,32,'Span total',23);
          [[76,'river','0.8','2.5',v<=8],[154,'bank',(v/10).toFixed(1),(1.7+v/10).toFixed(1),v>=8]].forEach(([y,word,end,total,win])=>{
            art+=rect(28,y-18,132,52,'#e6ddff',9)+text(94,y+15,'the · 1.7',24,'#6746ce');
            art+=text(189,y+14,'+',26)+rect(211,y-18,157,52,win?'#c8f2e6':'#f1edf8',9)+text(289,y+15,word+' · '+end,24,win?'#00796e':'#6746ce');
            art+=arrow(382,y+8,435,y+8)+rect(450,y-18,146,52,win?'#c8f2e6':'#f1edf8',9)+text(523,y+15,total,26,win?'#00796e':'#6746ce');
          });
          return art+text(321,217,'Toy scores for two valid spans',23);
        },
        note:"Invented span scores. Section 4.2 ranks valid endpoints by the sum of start and end scores."
      }
    },
    {
      heading:"How much of the answer matched?",
      text:"On the SQuAD 1.1 development set, Table 2 reports 90.9 F1 for a single BERT-Large, 88.5 for BERT-Base and 85.6 for the single BiDAF+ELMo baseline. F1 recognizes partial word overlap with a reference. BERT-Large has 84.1 exact match, which checks for the full answer after normalization.\nTry predicting “bank” when the reference says “the river bank.” After normalizing away the article, only one of the two reference words appears. That still earns overlap credit, but loses the exact match. These published measures assess constrained passage answers rather than free-form generation.",
      figure:{
        alt:'Switch between SQuAD development answer overlap and exact match. The baseline does not report development exact match in the table.',
        label:'Answer scoring rule',min:1,max:2,step:1,value:1,h:264,
        readout:v=>v===1?'Overlap F1 · BERT-Large 90.9, BERT-Base 88.5, BiDAF+ELMo 85.6.':'Exact match · BERT-Large 84.1, BERT-Base 80.8. The baseline has no reported development score for this metric.',
        draw:(v,g)=>{
          const {text,line,circle}=g;
          const x=q=>229+(q-80)*28;
          let out=text(322,31,v===1?'SQuAD development overlap F1':'SQuAD development exact match',25);
          [80,82,84,86,88,90,92].forEach(q=>{
            out+=line(x(q),56,x(q),215,'#e8e3f1',2)+text(x(q),246,String(q),21,'#554f68');
          });
          [[87,'BiDAF+ELMo',v===1?85.6:null,'#b52e62'],[142,'BERT-Base',v===1?88.5:80.8,'#6746ce'],[197,'BERT-Large',v===1?90.9:84.1,'#00796e']].forEach(([y,label,q,c])=>{
            out+=text(200,y+7,label,22,c,650,'end');
            out+=q===null?text(248,y+7,'Unavailable',21,'#554f68',650,'start'):circle(x(q),y,8,c)+text(x(q)+15,y+7,q.toFixed(1),21,c,700,'start');
          });
          return out;
        },
        note:"Reported single-model development results from Table 2. The visible scale is limited to scores from 80 to 92."
      }
    }
  ],
  takeaway:"BERT builds a description for each word from clues on both sides. For a reading question, two learned rules choose where the answer starts and ends in the passage.",
  check:{
    question:"Fix end scores of 0.8 for “river” and 2.0 for “bank.” The start at “the” scores 1.7, but a proposed different start at “bank” scores 2.1. Which of “the river,” “the river bank” and “bank” wins?",
    answer:"Their scores are 2.5, 3.7 and 4.1. “Bank” wins because it uses the same end as the longer answer but a stronger start. All three are valid spans, and the scoring rule gives no automatic preference to either the longest or shortest answer."
  }
}
