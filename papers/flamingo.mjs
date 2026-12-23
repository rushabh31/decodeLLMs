export default {
  id:'flamingo',
  title:'Flamingo: a Visual Language Model for Few-Shot Learning',
  authors:'Jean-Baptiste Alayrac et al.',
  source:'https://arxiv.org/abs/2204.14198v1',
  year:2022,
  intro:"The first two leaf cards show what to look for. The last photo supplies the leaf we still need to describe. Follow the pictures and words as they reach Flamingo.",
  sections:[
    {
      heading:"What does a worked card demonstrate?",
      text:"Show a leaf and ask about its shape. Supply “rounded” on a completed card. Give another answered card, then put a new photo and question at the end without an answer. Each completed card is one **shot**. The completed cards can show both what detail matters and how short the answer should be. Flamingo continues the text after the last question. Its learned numbers stay fixed as the examples change.",
      figure:{
        h:245,label:'Worked cards to reveal',min:0,max:2,step:1,value:2,
        alt:'Two possible demonstration leaf cards sit before a new, unanswered leaf question.',
        note:"Invented few-shot recognition prompt after Figure 8. The final leaf is new and has no answer attached.",
        draw(v,g){
          const {text,rect,path}=g;
          let out=text(320,32,'What shape is the leaf?',25);
          [115,320,525].forEach((x,i)=>{
            const show=i<v||i===2,c=i===2?'#6141c8':'#00796e';
            out+=rect(x-78,61,156,132,show?'#ecf7f1':'#f2eff7',9,c,show?2:0);
            if(show){
              out+=path(['M76 138 Q73 93 124 97 Q170 107 119 145 Q94 155 76 138Z','M281 143 Q290 100 358 83 Q351 143 281 143Z','M485 138 Q515 99 536 89 L578 98 Q556 110 550 122 Q528 155 485 138Z'][i],c,2,'#c8f2e6')+
                path('M'+(x-34)+' 145 Q'+x+' 127 '+(x+24)+' 103',c,2);
            }
            out+=text(x,178,show?[ 'Rounded','Pointed','Answer: …'][i]:'Hidden example',21,c);
          });
          return out+text(525,224,'New photo',22,'#6141c8');
        },
        readout(v){return v===1?'One answered card precedes the unanswered leaf question.':v+' answered cards precede the unanswered leaf question.';}
      }
    },
    {
      heading:"Why do extra frames still give 64 rows?",
      text:"The picture-reading part turns each photo or chosen frame of a video into a grid of visual clues. The next part, which the authors call a **Perceiver Resampler**, uses 64 learned requests for clues and returns exactly 64 rows of numbers for the image or clip. With more frames there is more information to gather, and the output still contains 64 rows.\nThe paper samples one frame each second from a video. A motion that happens entirely between those snapshots might never get into the visual evidence.",
      figure:{
        h:227,label:'Visual input frames',min:1,max:4,step:1,value:2,
        alt:'Increasing the number of sample frames makes more visual grids but leaves 64 output tokens.',
        note:"Illustrative frames and feature maps. The 64-token count is Flamingo’s actual setting.",
        draw(v,g){
          const {text,rect,path,arrow}=g;
          let out=text(142,32,'Frame features',24)+text(483,32,'Visual tokens',24);
          for(let i=0;i<v;i++){
            const x=40+44*i,y=65+12*i;
            out+=rect(x,y,91,83,'#edf5fa',7,'#235cb4',2)+path('M'+(x+17)+' '+(y+62)+' q12 -38 63 -43 q-19 48 -63 43Z','#00796e',2,'#c8f2e6');
          }
          out+=arrow(272,111,370,111,'#6141c8',3);
          for(let k=0;k<64;k++)out+=rect(403+k%8*20,57+Math.floor(k/8)*15,15,11,'#e6ddff',3);
          return out+text(481,210,'Always 64 per input',22,'#6141c8');
        },
        readout(v){return 'This input has '+v+' frame'+(v===1?'':'s')+' and still produces 64 rows of picture clues.';}
      },
      after:"The number of rows stays fixed. Their numbers can still describe a different part of the picture or a change across frames."
    },
    {
      heading:"How can an image nudge the text state?",
      text:"Keep the text-writing program’s original settings fixed. Between its stages, let the current word’s row ask for clues from the picture’s rows. This mixing across two sets of information is **cross-attention**. A learned multiplier, or gate, scales the resulting residual before adding it to the text. In the toy, the text number is 2 and the response from vision is 4. At gain 0, the sum stays 2. At gain 0.5, it reaches 4. At negative gain, the correction subtracts.\nThe paper initializes this gate to zero. The newly added route can learn to alter the text model while the pretrained language and vision backbones stay fixed.",
      figure:{
        h:269,label:'Toy gate gain (%)',min:-100,max:100,step:10,value:50,
        alt:'An existing text value of 2 receives a gated visual update of 4, changing the sum as gain moves.',
        note:"Toy scalar gain and addition for Figure 5. Actual residuals are vectors, and tanh just approaches the displayed ±100% endpoints.",
        draw(v,g){
          const {text,rect,arrow,line,circle}=g,n=2+4*v/100,x=320+1.94*v;
          return text(95,32,'Text state',23)+text(316,32,'Visual update',23)+text(535,32,'Combined',23)+
            rect(36,75,119,69,'#dceaff',9)+text(95,118,'2',28,'#235cb4')+
            text(188,118,'+',28)+rect(218,75,193,69,'#e6ddff',9)+text(316,117,'4 × '+(v/100).toFixed(1),26,'#6141c8')+
            arrow(423,109,457,109)+rect(466,75,137,69,'#c8f2e6',9)+text(535,117,n.toFixed(1),27,'#00796e')+
            line(126,181,514,181,'#d6cbe8',3)+line(320,166,320,195,'#7e708e',2)+
            (v===0?circle(320,181,7,'#61667a'):arrow(320,181,x,181,v<0?'#ba3863':'#00796e',4))+
            text(320,243,v===0?'The text state passes through unchanged.':v<0?'The gate subtracts a visual update.':'The gate adds a visual update.',22);
        },
        readout(v){return 'Text 2 plus a gated update of '+(4*v/100).toFixed(1)+' gives '+(2+4*v/100).toFixed(1)+'.';}
      },
      aside:{title:'Which weights learn?',formula:'new state = state + tanh(α) × update',body:"The gain is tanh(α), so α = 0 makes the initial residual zero. The training updates the resampler and inserted conditioning modules, including their gates.",ref:'§3.1.2 · Figure 5, PDF p. 12'}
    },
    {
      heading:"Which leaf can the final question directly read?",
      text:"At the third card, the newest photo supplies the visual tokens to cross-attention. The final question can still see earlier words through the text reader’s left-to-right self-attention. Earlier images can influence answer words and hidden text representations at their own points in the prompt, and later text can read those earlier states.\nMove the question back to before the most recent photo. The permitted visual input changes. Before the first visual, there are no earlier image tokens to read.",
      figure:{
        h:240,label:'Question position',min:1,max:3,step:1,value:3,
        alt:'A selected question links only to its most recent preceding leaf photo, while earlier text remains on the language route.',
        note:"Toy interleaved positions for Figure 6. At a text position, direct cross-attention sees only the most recent preceding visual.",
        draw(v,g){
          const {text,rect,path,arrow,line}=g;let out=text(320,32,'Which photo can this text position see?',24);
          const labels=['Example A','Example B','New photo'],xs=[116,320,524];
          xs.forEach((x,i)=>{
            const on=i===v-1,c=on?'#00796e':'#a59bb9';
            out+=rect(x-69,53,138,46,on?'#c8f2e6':'#f1eef7',7)+text(x,83,labels[i],21,c)+rect(x-78,149,156,45,on?'#e6ddff':'#f1eef7',7)+text(x,178,'Question '+(i+1),21,on?'#6141c8':'#61667a');
            if(on)out+=g.flow(x,103,x,144,'#00796e');
            if(i<2)out+=arrow(x+82,172,x+118,172,'#61667a',2);
          });
          return out+text(320,227,'Past text can still carry earlier clues',21);
        },
        readout(v){return 'Question '+v+' looks directly at clues from '+['example photo A','example photo B','the new photo'][v-1]+'.';}
      }
    },
    {
      heading:"Can we score two fixed labels?",
      text:"Flamingo can produce an answer one token at a time or score a short list of complete candidates. In the toy, append “pointed” and sum its conditional log probabilities to score −0.5. Append “rounded” separately and get −1.3. The higher score is −0.5, so the fixed-choice rule returns “pointed.”\nGenerating freely could introduce another shape word. Fixed scoring reaches only those choices that the user supplies.",
      figure:{
        h:217,label:'Answering mode',min:1,max:2,step:1,value:2,
        alt:'The same leaf question can yield a generated answer or a ranking of two candidate answers.',
        note:"Invented answers and log scores showing the two evaluation procedures in §3.3.",
        draw(v,g){
          const {text,rect,arrow}=g;
          let out=text(320,32,'Question: What shape is the new leaf?',24)+arrow(321,47,321,75,'#6141c8',3);
          if(v===1)out+=rect(159,88,322,65,'#c8f2e6',10)+text(320,129,'pointed → end of chunk',23,'#00796e');
          else out+=rect(83,89,210,62,'#c8f2e6',10)+text(188,128,'pointed · −0.5',24,'#00796e')+
            rect(350,89,210,62,'#e6ddff',10)+text(455,128,'rounded · −1.3',24,'#6141c8');
          return out+text(320,199,v===1?'Write the response':'Choose the higher whole-answer score',22);
        },
        readout(v){return v===1?'Generate text and stop at the end-of-chunk token.':'Compare the full candidate likelihoods. Pointed wins in this constructed example.';}
      }
    },
    {
      heading:"What did adding demonstrations buy?",
      text:"For Flamingo 80B on OK-VQA, Table 3 moves from 50.6 at zero examples to 57.4 at four and 57.8 at 32. On VQAv2 the same model rises from 56.3 to 67.6 from zero to 32 shots, still below the cited task-tuned 80.2. These rows ask different questions. Extra demonstrations can show a useful format and examples, and they take up prompt context.\nThe zero-shot experiment uses a text-only formatting convention instead of visual demonstrations. The benchmark rates evaluate many questions without telling us whether any particular leaf answer is grounded.",
      figure:{
        h:218,label:'Shot setting',min:1,max:3,step:1,value:2,
        alt:'Two exact score bars update as the number of examples changes from zero to four to thirty-two.',
        note:"Reported Table 3 results for the same 80B model. No version has task-specific weight updates for these shot settings.",
        draw(v,g){
          const {text,rect}=g;const [shots,a,b]=[[0,50.6,56.3],[4,57.4,63.1],[32,57.8,67.6]][v-1];
          return text(320,32,shots+' visual demonstrations',25)+text(128,94,'OK-VQA',21,'#00796e',650,'end')+rect(148,69,a*5.7,30,'#00796e',5)+text(160+a*5.7,93,a.toFixed(1),22,'#00796e',700,'start')+
            text(128,158,'VQAv2',21,'#6141c8',650,'end')+rect(148,133,b*5.7,30,'#6141c8',5)+text(160+b*5.7,157,b.toFixed(1),22,'#6141c8',700,'start');
        },
        readout(v){return ['Zero visual demonstrations: OK-VQA 50.6 and VQAv2 56.3.','Four examples: OK-VQA 57.4 and VQAv2 63.1.','Thirty-two examples: OK-VQA 57.8 and VQAv2 67.6.'][v-1];}
      },
      after:"A convincing answer can still name a detail the photograph does not show."
    }
  ],
  takeaway:"Flamingo turns pictures into a fixed number of rows of clues. While writing text, it combines clues from the most recent picture with clues carried by the earlier words.",
  check:{question:"The first example shows a circular leaf, the next shows a pointed one. After the second photo, what can the question see directly? How could the first photo still shape the answer?",answer:"The directly eligible visual tokens come from the pointed leaf, the most recent image. The first card can still influence the earlier text states, which later text reads through self-attention. The visual mask lets each new question use its own last photo while retaining those prior textual clues."}
};
