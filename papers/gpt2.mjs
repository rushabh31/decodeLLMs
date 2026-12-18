export default {
  id:'gpt2', title:'Language Models are Unsupervised Multitask Learners', authors:'Alec Radford et al.', year:2019,
  source:'https://cdn.openai.com/better-language-models/language_models_are_unsupervised_multitask_learners.pdf',
  intro:'The library will open two hours late on Saturday. Put “TL;DR:” under that announcement and a model may summarize it. How can two words change the job when the model’s weights stay fixed?',
  sections:[
    {
      heading:'One announcement, two ways to continue',
      text:"Suppose Hill Library will open at noon on Saturday while electricians test the lights. The usual opening time is 10 a.m. Join that announcement to a cue and ask GPT-2 for a continuation. With “TL;DR:” the intended continuation is a short summary. With “Q: When will the library open? A:” the intended continuation is a short answer. The same trained model receives both prefixes.\nThe paper calls this task transfer. Its claim is that a model trained to continue ordinary web text picks up useful behavior for several jobs, even when no separate model was trained to do each job.\n\nEach cue belongs to the text the model reads. If the prompt ends in a summary marker, the next piece can begin a restatement of the announcement. If it ends after “A,” the next piece can begin a time. In either case the announcement itself remains available, including the difference between the usual opening and the one-time change.",
      figure:{
        alt:'An announcement and a cue result in either a brief summary or a short answer in the toy example.',label:'Requested continuation',min:1,max:2,step:1,value:1,h:251,
        note:'Toy prompts and continuations. The original paper tests both summarization and passage question answering using text cues.',
        readout:v=>v===1?'Summary cue · compress the change in opening time':'Question cue · return the requested time',
        draw:(v,g)=>{
          const {text,rect,tag,flow}=g;
          return rect(22,15,596,83,'#dceaff',11)+text(320,48,'Hill Library usually opens at 10 a.m.',24,'#235cb4')+text(320,80,'This Saturday it will open at noon.',24,'#235cb4')+tag(320,133,v===1?'TL;DR:':'Q: Opening time? A:','#e6ddff','#6141c8',v===1?142:309,44,25)+flow(320,159,320,183)+tag(320,218,v===1?'Saturday opening moves to noon.':'Noon','#c8f2e6','#00796e',v===1?470:171,52,25);
        }
      }
    },
    {
      heading:'Find the practice problems in the text itself',
      text:"A language model sees part of a document and predicts what follows. In “the library will open at noon,” the prefix ending in “at” uses “noon” as its next answer. Shift one position and the next target might be a period. Each document supplies both the practice prefix and the answer. Across many documents, the same exercise includes sentences after summary markers, translations after language labels, and replies after questions.\nTrainable weights change during these practice problems. At test time they are held fixed. When a model completes our announcement, the cue changes the prefix the model sees, and that prefix changes which continuation it scores highest.\n\nAt the training position “at,” the answer key comes from the next actual token in the document. The model gets feedback for predicting that token. The diagram reveals it to us, but the model has only the prefix. After the visible boundary moves through “noon,” the token becomes input for a different prediction. That distinction lets one sentence supply many exercises.",
      figure:{
        alt:'Moving the caret changes how much text is visible and which observed token supplies the training target.',label:'Practice position',min:1,max:3,step:1,value:2,h:200,
        note:'Training sketch. Whole words stand in for tokens and the next position is supplied by the original text.',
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
      heading:'Read and write in pieces of words',
      text:"GPT-2 works with tokens, pieces of text that can be smaller than a word. Its tokenizer starts from bytes, the units a computer uses to store text. It combines frequent neighboring pieces into larger units. This method, byte pair encoding, can keep familiar strings short and still represent unfamiliar spellings from smaller pieces.\nThe decoder is a Transformer. At each position, its attention can combine information from earlier tokens. When the answer reaches “opens,” the earlier Saturday and noon cues are still available within the input window. Its training exercise is to assign high probability to the observed next token.\n\nThe tokenizer decides the pieces before the model sees them. In the toy merge, putting “no” and “on” together reduces the number of positions needed for the string “noon.” If the combination never became a learned token, GPT-2 could still represent it with smaller pieces. Those choices matter because the model’s context limit counts token positions, not printed words.",
      figure:{
        alt:'Four byte or byte-group tiles in a toy library word merge into larger reusable text units.',label:'Toy merge stage',min:0,max:2,step:1,value:1,h:200,
        note:'Invented merge order for the ASCII word “noon.” The original GPT-2 vocabulary was learned from text. These are illustrative boundaries.',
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
      aside:{title:'A document is a chain of predictions',formula:'p(x₁,…,xₙ) = ∏ᵢ p(xᵢ | x₁,…,xᵢ₋₁)',body:'The score of a sequence is the product of the probabilities of each observed token given its prefix. If two successive targets receive 0.8 and 0.5, their joint probability conditional on the initial prefix is 0.4. Training sums negative log probabilities, so one unlikely correct token contributes a larger penalty.',ref:'§2 · Equation 1'}
    },
    {
      heading:'Write one piece, then use it as context',
      text:"At generation time, the model scores the tokens that could come next. A decoding rule selects one, appends it, and scores the next position. Greedy decoding always picks the current leader. The paper’s summarization test used top-k sampling with k = 2, so each step sampled from the two highest-scoring tokens after renormalizing their probabilities.\nThis can change the first word of the summary. Whichever choice is made then becomes part of the prefix, so sampling can change the rest of the output too. The method encourages variety. It never checks whether the continuation preserved the opening time.\n\nCheck how the denominator changes at each setting. If Saturday and Library are the only eligible choices, their old probabilities add to 0.9. Dividing by 0.9 gives approximately two thirds and one third. Visitors now has no chance on that step. If the model chooses Library, it recomputes the next distribution from that prefix rather than reusing the first-step shortlist.",
      figure:{
        alt:'A toy next-token distribution keeps either one or two candidates and renormalizes their probabilities.',label:'Eligible next tokens',min:1,max:2,step:1,value:2,h:243,
        note:'Toy probabilities before filtering are Saturday 0.60, Library 0.30 and Visitors 0.10. Renormalized weights are shown.',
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
      heading:'Did the cue make the summary more like the reference?',
      text:"The authors used the CNN and Daily Mail summarization benchmark. They generated up to 100 tokens and evaluated the first three sentences. Table 4 reports average ROUGE F1 of 21.40 with “TL;DR:” and 15.03 without the hint. ROUGE measures word or sequence overlap with the reference. Leading with the article’s first three sentences reached 31.55, above both GPT-2 conditions.\n\nTry two short summaries of the library announcement. One copies the original first sentence. The other preserves the facts with different wording. A reference-overlap score can favor one depending on the reference summary, even when both tell the reader the right opening time. Changing ROUGE views changes which kinds of overlap count most.",
      figure:{alt:'Compare reference overlap for GPT-2 with and without a summary cue, and the first three sentences baseline, using four ROUGE F1 metrics.',
        label:'Reference overlap metric',min:1,max:4,step:1,value:4,h:225,
        note:'Table 4, CNN/Daily Mail. All bars use the same 0–100 scale.',
        readout:v=>['Single-word overlap · the cue raises ROUGE-1 from 21.58 to 29.34.','Pairs of adjacent words · the cue raises ROUGE-2 from 4.03 to 8.27.','Longest shared sequence · the cue raises ROUGE-L from 19.47 to 26.58.','Average of the three metrics · the cue raises the score from 15.03 to 21.40.'][v-1],
        draw:(v,g)=>{
        const {rect,text}=g;let svg=text(320,30,['ROUGE-1','ROUGE-2','ROUGE-L','Average ROUGE'][v-1],24);
        for(const [i,[tag,values]] of [['With TL;DR',[29.34,8.27,26.58,21.40]],['Without cue',[21.58,4.03,19.47,15.03]],['First 3 sentences',[40.38,17.66,36.62,31.55]]].entries()){
          const y=58+i*55,n=values[v-1];
          svg+=text(25,y+24,tag,23,'#202238',650,'start')+rect(226,y,297,27,'#f0edf7',6)+rect(226,y,2.97*n,27,i===0?'#6141c8':'#235cb4',6)+text(586,y+23,n.toFixed(2),24);
        }
        return svg;
      }},
      after:'The cue was enough to change performance without tuning the model for summarization. The gain is a measure of reference overlap. The paper also reports substantial gaps in reliable summarization, translation and factual answers.'
    }
  ],
  takeaway:'GPT-2 can switch among some tasks because a text cue changes which continuation its fixed language model predicts.',
  check:{question:'If you append “Q: When will the library open? A:” instead of “TL;DR:”, what changes in GPT-2 and what stays fixed?',answer:"The question changes the input prefix and makes a short time answer more appropriate. The model weights and next-token prediction procedure stay fixed.\n\nWith the question cue, the model’s current prefix contains an explicit slot for a time, so “noon” can become a natural first answer. With the summary marker, a fuller sentence about Saturday and the electrical work may have a higher probability. Both routes use the same decoder and repeatedly append a token before scoring what follows."}
};
