export default {
  id:'gpt2', title:'Language Models are Unsupervised Multitask Learners', authors:'Alec Radford et al.', year:2019,
  source:'https://cdn.openai.com/better-language-models/language_models_are_unsupervised_multitask_learners.pdf',
  intro:"The library normally opens at ten but will open at noon this Saturday. Give the same announcement two different endings to see what GPT-2 might write after each one.",
  sections:[
    {
      heading:"What makes this a summary or an answer?",
      text:"Read “Hill Library will open at noon on Saturday while electricians test the lights.” Give its usual time as context too. Then add “TL;DR:”, a common cue for a short summary, or add “Q: When will the library open? A:”. The full text before the answer is its **prefix**. The paper studies **task transfer**, asking whether one program taught to continue web text can use familiar formats to perform different jobs.",
      figure:{
        alt:'An announcement and a cue result in either a brief summary or a short answer in the toy example.',label:'Requested continuation',min:1,max:2,step:1,value:1,h:251,
        note:"Invented prompt and continuation. The paper tests summarization and passage question answering with task cues.",
        readout:v=>v===1?'The cue asks for a shorter version of the announcement.':'The cue asks only for the opening time.',
        draw:(v,g)=>{
          const {text,rect,tag,flow}=g;
          return rect(22,15,596,83,'#dceaff',11)+text(320,48,'Hill Library usually opens at 10 a.m.',24,'#235cb4')+text(320,80,'This Saturday it will open at noon.',24,'#235cb4')+tag(320,133,v===1?'TL;DR:':'Q: Opening time? A:','#e6ddff','#6141c8',v===1?142:309,44,25)+flow(320,159,320,183)+tag(320,218,v===1?'Saturday opening moves to noon.':'Noon','#c8f2e6','#00796e',v===1?470:171,52,25);
        }
      }
    },
    {
      heading:"Where did the model practice before prompting?",
      text:"During practice, stop at “the library will open.” The document itself supplies “at” as the next piece. Move the stopping point one piece to the right. Now “at” is visible and the next training answer is “noon.” A piece of a word or punctuation that the model reads and predicts is a **token**.\nAt practice time a missed answer helps change the model’s adjustable numbers. At use time the extra words you add give those existing numbers different inputs.",
      figure:{
        alt:'Moving the caret changes how much text is visible and which observed token supplies the training target.',label:'Practice position',min:1,max:3,step:1,value:2,h:200,
        note:"Follow the words one place at a time. The figure shows the right next piece so you can check the guess.",
        readout:v=>['Next target: open','Next target: at','Next target: noon'][v-1],
        draw:(v,g)=>{
          const {text,tag,flow}=g;
          const words=['will','open','at','noon'];let svg=text(320,27,'One training sequence',25);
          for(let i=0;i<words.length;i++)svg+=tag(97+149*i,98,words[i],i===v?'#c8f2e6':i<v?'#dceaff':'#f0edf7',i===v?'#00796e':i<v?'#235cb4':'#61667a',117,49,27);
          return svg+flow(97+149*v,129,97+149*v,153,'#00796e')+text(320,192,'Predict the first word after the prefix',24);
        }
      }
    },
    {
      heading:"What can fit inside the model’s context?",
      text:"GPT-2 represents text with byte-based **byte pair encoding**. The computer begins with short stored pieces of text and repeatedly teaches the vocabulary to join common neighbors into one piece. In the toy sequence, “o” and “o” merge first to make “oo.” Then “n” and “oo” merge, so “noon” is now represented as “noo” and “n.” An unfamiliar string can still be covered by smaller pieces. These choices matter because the context budget counts tokens.\nThe causal Transformer can attend to earlier tokens within its window. While writing a reply about noon, it can read the earlier time and Saturday cues from the announcement.",
      figure:{
        alt:'Four byte or byte-group tiles in a toy library word merge into larger reusable text units.',label:'Toy merge stage',min:0,max:2,step:1,value:1,h:200,
        note:"Invented merges for ASCII “noon.” The released vocabulary learns boundaries from its training material.",
        readout:v=>['Four separate byte symbols','The two adjacent o symbols become one piece','The initial n joins the oo piece'][v],
        draw:(v,g)=>{
          const {text,tag}=g;
          const pieces=[['n','o','o','n'],['n','oo','n'],['noo','n']][v];let svg=text(320,33,'Bytes can merge into useful pieces',25);
          let width=0;for(const p of pieces)width+=p.length*89+16;
          let x=(640-width)/2;
          for(const p of pieces){const w=p.length*89;svg+=tag(x+w/2,111,p,p.length>1?'#e6ddff':'#dceaff',p.length>1?'#6141c8':'#235cb4',w,52,28);x+=w+16;}
          return svg+text(320,179,`${pieces.length} units in this toy sequence`,24,'#61667a');
        }
      },
      aside:{title:'A document is a chain of predictions',formula:'p(x₁,…,xₙ) = ∏ᵢ p(xᵢ | x₁,…,xᵢ₋₁)',body:"For successive target probabilities 0.8 and 0.5, conditioned on the proper prefixes, the sequence probability is 0.4. Training adds −ln of each token probability, so especially unlikely observed tokens incur more loss.",ref:'§2 · Equation 1'}
    },
    {
      heading:"What if two first tokens both remain eligible?",
      text:"Imagine next-token scores of 0.60 for “Saturday,” 0.30 for “Library” and 0.10 for “Visitors.” Choosing the highest-scoring piece on each turn, called greedy decoding, gives “Saturday.” The summarization experiment samples over the top two choices. The remaining mass is 0.90, so renormalize to about 67% and 33%. Visitors cannot be sampled at that step.\nIf Library is drawn, append it to the prompt and predict the next token from that new prefix. Neither the shortlist nor the relative probabilities need stay the same on the next step.",
      figure:{
        alt:'A toy next-token distribution keeps either one or two candidates and renormalizes their probabilities.',label:'Eligible next tokens',min:1,max:2,step:1,value:2,h:243,
        note:"Invented three-token distribution. Adjust k to see the renormalized weights on the eligible candidates.",
        readout:v=>v===1?'Only Saturday · probability 1':'Saturday ≈ 0.67 · Library ≈ 0.33',
        draw:(v,g)=>{
          const {text,rect}=g;let svg=text(320,30,'Prefix ends in TL;DR:',26);
          const scores=v===1?[100,0,0]:[66.7,33.3,0];
          for(let i=0;i<3;i++){const y=61+i*53,ink=scores[i]?'#6141c8':'#61667a';svg+=text(22,y+21,['Saturday','Library','Visitors'][i],24,ink,650,'start')+rect(165,y,358,25,'#f0edf7',7);if(scores[i])svg+=rect(165,y,3.58*scores[i],25,ink,7);svg+=text(590,y+21,`${scores[i]}%`,23,ink);}
          return svg+text(320,230,'Allowed next-token probabilities',22,'#61667a');
        }
      }
    },
    {
      heading:"How much did the summary cue help?",
      text:"On CNN/Daily Mail, the authors generate 100 tokens and score the first three sentences. Table 4 reports mean ROUGE F1 21.40 with TL;DR: and 15.03 without. Taking the article’s first three sentences reaches 31.55. ROUGE measures various forms of overlap against reference text. A summary that correctly states noon on Saturday with new wording may match fewer sequences than a copied sentence.\nThe cue gives evidence that the same next-token model uses learned patterns for a different task. The lead-three baseline shows there was still considerable room for improvement.",
      figure:{alt:'Compare reference overlap for GPT-2 with and without a summary cue, and the first three sentences baseline, using four ROUGE F1 metrics.',
        label:'Reference overlap metric',min:1,max:4,step:1,value:4,h:225,
        note:"Reported Table 4 reference overlap for CNN/Daily Mail. Each view uses the same 0–100 scale.",
        readout:v=>['Single-word overlap · the cue raises ROUGE-1 from 21.58 to 29.34.','Pairs of adjacent words · the cue raises ROUGE-2 from 4.03 to 8.27.','Longest shared sequence · the cue raises ROUGE-L from 19.47 to 26.58.','Average of the three metrics · the cue raises the score from 15.03 to 21.40.'][v-1],
        draw:(v,g)=>{
        const {rect,text}=g;let svg=text(320,30,['ROUGE-1','ROUGE-2','ROUGE-L','Average ROUGE'][v-1],24);
        for(const [i,[tag,values]] of [['With TL;DR',[29.34,8.27,26.58,21.40]],['Without cue',[21.58,4.03,19.47,15.03]],['First 3 sentences',[40.38,17.66,36.62,31.55]]].entries()){
          const y=58+i*55,n=values[v-1];
          svg+=text(25,y+24,tag,23,'#202238',650,'start')+rect(226,y,297,27,'#f0edf7',6)+rect(226,y,2.97*n,27,i===0?'#6141c8':'#235cb4',6)+text(586,y+23,n.toFixed(2),24);
        }
        return svg;
      }},
      after:"The paper also reports gaps on other prompted tasks such as translation and factual questions. A cue can influence which response the model attempts without making it reliably correct."
    }
  ],
  takeaway:"GPT-2 practices predicting the next piece of text. A familiar cue can guide the reply, and its choices still depend on what text it can read.",
  check:{question:"Replace “TL;DR:” with “Q: What is the usual opening time? A:” while leaving the special Saturday notice unchanged. What should change in the answer and what part of the model stays fixed?",answer:"The question now calls for “10 a.m.” rather than the one-time noon opening or a whole-notice summary. Changing the prefix can shift the next-token distribution toward that answer. The learned parameters and next-token procedure are reused."}
};
