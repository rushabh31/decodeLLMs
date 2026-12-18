export default {
  id:'dpo',title:'Direct Preference Optimization: Your Language Model is Secretly a Reward Model',authors:'Rafael Rafailov et al.',year:2023,source:'https://arxiv.org/abs/2305.18290v3',
  intro:'Two summaries describe the same late library opening. One keeps the new time and one leaves it out. How can a preference between those answers change what the model usually writes?',
  sections:[
    {
      heading:'Start with a preference between two completions',
      text:'A library notice says it will open at noon on Saturday because of electrical work. One summary says “The library opens at noon Saturday.” Another says “The library’s hours will change.” A reviewer prefers the first because it retains the useful detail. Store the notice, the preferred summary and the other summary together. That is one training example for **Direct Preference Optimization**, or DPO.\nDPO trains on many pairs like this. A frozen reference model provides a starting point for comparing the two responses.\nThe reviewer orders the two answers for this particular notice, leaving the size of the quality gap unspecified. The writer will learn from many such comparisons, and those comparisons can disagree about what a good summary should keep.',
      figure:{alt:'A reviewer chooses the answer with the time and leaves the vaguer answer as the other item in the pair.',label:'Inspect the labeled pair',min:1,max:2,step:1,value:1,h:228,note:'Invented library example. Preference labels are comparisons made for a particular prompt and purpose.',readout:v=>v===1?'Preferred · retains the opening time':'Other answer · leaves out the time',draw:(v,g)=>{
        const {text,rect,tag}=g;let svg=text(320,32,'Summarize the library notice',26);
        for(const [i,[title,s]] of [['Preferred','Opens at noon Saturday'],['Other','The hours will change']].entries()){const x=27+i*304,active=i===v-1,ink=active?(i?'#ba3863':'#00796e'):'#61667a';svg+=rect(x,63,280,109,active?(i?'#ffdeeb':'#c8f2e6'):'#f0edf7',11)+text(x+140,100,title,24,ink,750)+text(x+140,145,s,22,ink);}
        return svg+text(320,214,'Same prompt for both summaries',22,'#61667a');
      }}
    },
    {
      heading:'Compare each answer with its own starting probability',
      text:'A language model assigns a probability to every complete answer. It multiplies the probabilities of each next token along that answer. Suppose our reference gives the time-specific answer 20% and the vague answer 10%, with the rest of its probability on other text. The current model gives them 30% and 10%. The preferred answer has grown to 30/20 = 1.5 times its reference probability. The other has stayed at 10/10 = 1.\nDPO asks which answer gained more relative to its own starting point. That distinction matters if the starting model already strongly favors a particular wording.\nLook at the preferred answer when it is below, equal to, and above its own reference probability. Holding the other answer fixed makes the change easy to isolate. With other pairs both probabilities can move, so compare the ratios before deciding which answer has improved relative to the starting model.',
      figure:{alt:'Current and reference probabilities for both toy replies are compared as relative changes.',label:'Current probability of preferred answer (%)',min:10,max:45,step:5,value:30,h:246,note:'Toy distribution. The vague answer stays at 10% in both models. Other completions absorb unused probability.',readout:v=>`Preferred ratio ${(v/20).toFixed(2)}× · other ratio 1.00×`,draw:(v,g)=>{
        const {text,rect}=g;let svg=text(320,31,'Compare each reply with its reference',25);
        for(const [i,[name,ref,cur]] of [['Preferred',20,v],['Other',10,10]].entries()){const y=67+i*74;svg+=text(23,y+18,name,23,'#202238',650,'start')+rect(151,y,ref*7,16,'#235cb4',5)+rect(151,y+23,cur*7,16,'#6141c8',5)+text(520,y+37,`${ref}% → ${cur}%`,23,'#6141c8');}
        return svg+text(178,231,'Frozen reference',22,'#235cb4')+text(459,231,'Current model',22,'#6141c8');
      }}
    },
    {
      heading:'Turn the relative change into a loss',
      text:'Take the natural log of each ratio so division becomes subtraction. In our toy numbers, the preferred answer scores ln(1.5), about 0.405. The other scores ln(1), which is zero. The difference is a **margin**. DPO multiplies it by β, a number associated with keeping the learned model close to its reference in the original reward objective. Set β to one in this exercise.\nA sigmoid turns the margin into a modeled preference probability. A zero margin gives 50%. Our margin gives 60%. The training error is the negative natural log of that probability, about 0.51. A larger positive margin lowers this pair’s loss.\nThink of the sigmoid as a smooth scale that turns a signed score into a number between zero and one. A positive margin pushes the modeled preference above one-half. A negative one pushes it below. Taking the negative log makes the loss large when the label and model strongly disagree.',
      figure:{alt:'Changing the reference-adjusted margin moves the toy preference probability and loss in opposite directions.',label:'Margin in tenths',min:-10,max:15,step:1,value:4,h:234,note:'Toy margin δ uses β = 1. Formula is Equation 7 for one labeled pair, rounded after the calculation.',readout:v=>{const p=1/(1+Math.exp(-v/10));return `Preference ${(p*100).toFixed(1)}% · loss ${(-Math.log(p)).toFixed(2)}`;},draw:(v,g)=>{
        const {text,line,rect,circle}=g;const p=1/(1+Math.exp(-v/10)),x=65+5.1*p*100;
        return text(320,32,'Modeled preference for the chosen answer',24)+rect(65,90,510,30,'#f0edf7',7)+rect(65,90,510*p,30,'#6141c8',7)+line(320,78,320,137,'#61667a',2)+circle(x,104,8,'#fff','#6141c8',3)+text(65,168,'0%',22)+text(320,168,'50%',22)+text(575,168,'100%',22)+text(320,220,`Loss ${(-Math.log(p)).toFixed(2)}`,25,'#ba3863');
      }},
      aside:{title:'Calculate the pair loss',formula:'L = −ln σ[β (ln(πw / πref,w) − ln(πl / πref,l))]',body:'Here πw and πl are probabilities from the current model for the chosen and other completions of the same prompt. The corresponding reference probabilities stay fixed. The sigmoid σ(s) is 1 / (1 + exp(−s)).',ref:'§4 · Equation 7'}
    },
    {
      heading:'Update the writing model directly from the pair',
      text:'An optimizer uses the loss to update the writing model. Holding other examples aside, the pair’s gradient favors an increase in the chosen answer’s log probability and a decrease in the other’s. It pushes hardest when the model scores the pair in the opposite order from the label. The two answers share model weights with many other responses. After real training, a particular answer can still become less probable even when its advantage over the other grows.\nThe approach uses labeled pairs collected before this training run. It can score the fixed answers directly, without sampling fresh completions for a reward system at every update.\nThis is like scoring a page of labeled examples while leaving the examples on the page. The same two summaries can be read again after an update, and the model can assign them new probabilities. The training procedure changes the writer. The reference’s scores remain fixed throughout the comparison.',
      figure:{alt:'Confidence in the chosen answer changes whether the gradient gives a training pair a strong or small weight.',label:'Predicted preference for the chosen answer (%)',min:10,max:90,step:10,value:20,h:222,note:'With β = 1, the pair-gradient multiplier is 1 minus the modeled preference probability. This shows the multiplier, not a weight update size.',readout:v=>`${v}% on the chosen response · pair multiplier ${(1-v/100).toFixed(2)}`,draw:(v,g)=>{
        const {text,rect,flow}=g;let svg=text(320,31,'Weight this preference pair during training',25);
        svg+=rect(48,97,514,34,'#f0edf7',7)+rect(48,97,5.14*(100-v),34,'#6141c8',7)+flow(320,143,320,172,'#6141c8');
        return svg+text(320,208,v<50?'Large correction signal':'Smaller correction signal',25,'#6141c8');
      }}
    },
    {
      heading:'Compare the resulting summaries with another method',
      text:'On Reddit TL;DR, both DPO and a reinforcement-learning baseline based on PPO start from the same supervised GPT-J model. At temperature zero, which uses greedy generation, the authors report about 61% and 57% GPT-4-judged win rates against the reference summaries for DPO and PPO respectively. They also compared samples directly in a human study. DPO at temperature 0.25 beat PPO at temperature zero in 58% of the reported comparisons.\nTemperature controls how random the next-token selection is. Zero takes the highest-probability choice at each step. A nonzero setting can give different wordings from the same trained writer. When decoding differs across methods, the comparison measures the returned summaries under those specific settings.',
      figure:{alt:'Switch between GPT-4 judgments against reference summaries and a human comparison of DPO directly against PPO.',
        label:'Who compares the summaries?',min:1,max:2,step:1,value:1,h:210,
        note:'Figure 2, right panel, and §§6.2 and 6.4. Temperature zero uses greedy decoding. The GPT-4 win rates are approximate.',
        readout:v=>v===1?'GPT-4 compared each method with references at temperature zero. DPO won about 61% and PPO 57%.':'People compared DPO at temperature 0.25 against PPO at temperature zero. DPO won 58% of those comparisons.',
        draw:(v,g)=>{
        const {rect,text}=g;let svg=text(320,28,v===1?'GPT-4 · compared with references':'People · compared DPO with PPO',24);
        const rows=v===1?[['DPO',61,'#6141c8'],['PPO',57,'#235cb4']]:[['DPO',58,'#00796e']];
        for(const [i,[name,n,ink]] of rows.entries()){
          const y=62+i*56;
          svg+=text(29,y+23,name,24,ink,650,'start')+rect(131,y,408,27,'#f0edf7',7)+rect(131,y,n*4.08,27,ink,7)+text(586,y+22,(v===1?'≈':'')+n+'%',24,ink);
        }
        return svg+text(320,196,v===1?'Both use greedy generation.':'The two methods use different temperatures.',22);
      }},
      after:'The study measures preferences for summaries under specified judges and decoding settings. A preference win can reward concision, and it does not supply independent verification of every claim.'
    }
  ],
  takeaway:'DPO uses each labeled pair to adjust the model’s relative odds of two completions against a frozen reference.',
  check:{question:'The reference and current model each give the chosen answer twice the probability of the other answer. Does this pair have a positive DPO margin?',answer:'No. The current and reference odds are the same, so the log-ratio difference is zero. The modeled preference is 50% and the pair still has a training signal.\nFor example, reference probabilities of 0.20 and 0.10 and current probabilities of 0.30 and 0.15 give ratios of 1.5 for both summaries. The log differences cancel even though the preferred summary has become more probable in absolute terms. The label still prefers it, so a zero margin leaves room for the next training update.'}
};
