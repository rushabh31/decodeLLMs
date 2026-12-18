export default {
  id:'bert',
  title:'BERT: Pre-training of Deep Bidirectional Transformers for Language Understanding',
  authors:'Jacob Devlin et al.',
  source:'https://arxiv.org/abs/1810.04805v2',
  year:2018,
  intro:'What does “bank” mean when you’ve only read the first half of a sentence? BERT learns to build a representation of a word using clues from both sides.',
  sections:[
    {
      heading:'Read past the gap',
      text:"“Mira passed the …” might lead to a shop, a house or a bank. Add “as the river rose” and the gap has a better clue. BERT is **bidirectional**, so a word’s representation can depend on words before and after it.\nIt uses **self-attention**, a way for each position to take a weighted mixture of information from other positions. Layers can build on the mixtures from previous layers. These layers make up the **Transformer encoder**, which returns an updated list of numbers for every token position.\n\nRead the sentence twice, first with the words after the gap covered and then with them visible. “River” is downstream of the blank in reading order but still enters the same encoder pass. The encoder has an output at the blank’s position, so it has somewhere to put the clue before making the prediction.",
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
        note:'A teaching example of right context. The arrows show possible clues, with no measured attention weights.'
      }
    },
    {
      heading:'Make the gap a practice problem',
      text:"Once the network can look both ways, it could simply copy a visible word. During **pre-training**, BERT selects 15% of token positions for prediction. Tokens are words or word pieces. Of the selected positions, 80% become [MASK], 10% get a random token and 10% stay unchanged. The original token is always the target.\nIn our example, we can save “bank” before covering it up. BERT earns a better score by assigning that token more probability. The paper also trained BERT to decide whether a second sentence actually followed the first, using the first position, marked [CLS], to score the pair.\n\nThe 15% rate controls which positions receive a training target. The 80/10/10 split only controls what replaces the selected input. If the slot shows “road” after random replacement, keep “bank” in the hidden answer key. An unselected “river” enters as context but is not itself graded in this masked-word exercise.",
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
        note:'A toy sentence position under the three corruption rules in Section 3.1. The percentages describe only the 15% of positions selected for prediction.'
      },
      aside:{
        title:'What does one input position contain?',
        formula:'Input = token vector + segment vector + position vector',
        body:'A vector is a list of numbers. The token vector carries the identity of the word piece, the segment vector marks which of the two texts it came from, and the position vector marks its place in the sequence. BERT learns all three.',
        ref:'Figure 2, Section 3'
      }
    },
    {
      heading:'Keep the word, change what it carries',
      text:"Now leave “bank” visible in “Mira passed the bank as the river rose.” Before attention, the word “bank” has a learned token vector. Add a separate vector for its position and another to mark which input sentence it is in. The result goes into the first encoder layer.\n\nIn that layer, attention can give nearby “river” a strong weight. This helps the output at the “bank” position carry a clue about water. In “Mira passed the bank to deposit cash,” the same token starts with the same token vector and can end up carrying clues about money instead.\n\nA vector is a list of numbers. In the toy two-sentence comparison, “bank” starts from the same word list, while its neighbors start from different lists. Position and segment information are added coordinate by coordinate. Later layers can put different amounts of river or money information into the contextual list for that occurrence.",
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
        note:'The thicker route illustrates greater attention to one clue. The routes and labels are designed examples.'
      },
      after:'When the word is masked, BERT can use the contextual vector at that position to guess the missing token. When the word is visible, the same encoder can supply contextual vectors to another task.'
    },
    {
      heading:'Find the answer inside the passage',
      text:"A little labeled practice can adapt the same network to another job. For question answering, BERT reads a question and a passage together. New output weights score where the answer begins and ends. During **fine-tuning**, those weights and the pre-trained network adjust together.\nFor “Where did Mira wait?” the answer is a span copied from “Mira waited on the river bank.” The token vectors for “river” and “bank” can already take account of the question because the question and the passage were provided together.\n\nThe question and passage share one pass through the encoder. The question can help a passage position represent whether it looks like a location. The two output heads score the boundaries. They do not need a separate class called “the river bank” for every possible phrase in the vocabulary.",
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
        note:'The starting token stays fixed in this demonstration. The real system scores many possible starts and ends.',
        readout:v=>['“the” leaves out the place','“the river” names the water','“the river bank” identifies the place'][v-1]
      }
    },
    {
      heading:'Give a complete span a score',
      text:"Suppose the start score for “the” is 1.7. With an end score of 0.8 for “river,” the span “the river” gets 2.5. With an end score of 2.0 for “bank,” “the river bank” gets 3.7 and wins between those two options.\n\nIn fine-tuning, the labeled start and end positions provide feedback. For a new question, the model scores the tokens with fixed weights and chooses the best span whose end is at or after its start.\n\nKeep your eye on the starting score of 1.7 while moving the end score for “bank.” Because both spans start at the same “the,” subtracting their scores cancels that shared part. A tie at end score 0.8 means these two spans are tied, though there can be other spans elsewhere in the passage.",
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
        note:'Section 4.2 adds the start and end scores for each valid span. The example fixes the starting token.'
      }
    },
    {
      heading:'Check the answers from the real model',
      text:"On SQuAD 1.1, a benchmark that asks questions about passages, a single BERT-Large reached 90.9 F1 on the development set. BERT-Base reached 88.5 and the single BiDAF+ELMo baseline reached 85.6 in **Table 2**. F1 rewards overlap between the predicted words and a reference answer. BERT-Large’s exact-match score was 84.1. That measure gives credit only when the full predicted answer matches a reference after basic cleanup, such as ignoring punctuation.\n\nThe diagram lets you switch the evaluation rule. An answer “river bank” can get overlap credit against “the river bank,” and the exact-match calculation applies the benchmark’s own cleanup rules. Try a phrase that omits a content word, such as “river,” to see why partial word overlap and a fully matching answer are distinct outcomes.",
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
        note:'Table 2, single models. The dot plot focuses on scores from 80 to 92.'
      }
    }
  ],
  takeaway:'BERT learns to fill gaps using both sides of the text, then reuses those contextual word vectors to solve tasks such as finding an answer span.',
  check:{
    question:'For “Where did Mira wait?”, “the river” and “the river bank” start at the same token. What would make the longer span win?',
    answer:"The model must give “bank” a higher end score than “river.” Both spans share the same start score, so that part cancels when we compare them.\n\nFor a numerical check, set the common start to 1.7 and end “river” at 0.8, giving 2.5. Put “bank” at 1.0 and its span becomes 2.7. Even changing the common start to 1.3 would leave that 0.2 gap. The decision here depends on the difference between the end scores."
  }
}
