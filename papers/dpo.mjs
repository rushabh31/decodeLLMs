export default {
  id:'dpo',title:'Direct Preference Optimization: Your Language Model is Secretly a Reward Model',authors:'Rafael Rafailov et al.',year:2023,source:'https://arxiv.org/abs/2305.18290v3',
  intro:"A reviewer picks the reply that keeps the day and time. DPO learns from that choice by checking how much the model’s preference changes compared with a fixed starting writer.",
  sections:[
    {
      heading:"What goes into a preference example?",
      text:"Give two writers the same request and notice. Save the answer that names Saturday at noon and the one that only reports a change. A reviewer orders them by choosing the first. The example contains the request and the two replies. It gives no numerical distance between their quality. **Direct Preference Optimization**, or DPO, learns from many ordered pairs. A fixed copy of the writer gives each reply a starting chance for comparison.",
      figure:{alt:'A reviewer chooses the answer with the time and leaves the vaguer answer as the other item in the pair.',label:'Inspect the labeled pair',min:1,max:2,step:1,value:1,h:228,note:"Invented library notice and paired summaries. Both completions respond to the same prompt.",readout:v=>v===1?'Preferred · retains the opening time':'Other answer · leaves out the time',draw:(v,g)=>{
        const {text,rect,tag}=g;let svg=text(320,32,'Summarize the library notice',26);
        for(const [i,[title,s]] of [['Preferred','Opens at noon Saturday'],['Other','The hours will change']].entries()){const x=27+i*304,active=i===v-1,ink=active?(i?'#ba3863':'#00796e'):'#61667a';svg+=rect(x,63,280,109,active?(i?'#ffdeeb':'#c8f2e6'):'#f0edf7',11)+text(x+140,100,title,24,ink,750)+text(x+140,145,s,22,ink);}
        return svg+text(320,214,'Same prompt for both summaries',22,'#61667a');
      }}
    },
    {
      heading:"How much did each answer move from its baseline?",
      text:"Suppose the original writer gives the detailed reply a chance of 0.20 and the vague reply 0.10. The newer model gives 0.30 and 0.10. Divide new by old. The detailed reply became 0.30 ÷ 0.20 = 1.5 times as likely, and the vague one changed by a factor of 1.\nThese are chances for entire answers. Multiply the chance of each next piece of text given the words already written to get the chance of a complete reply. If both replies had changed by the same factor, the comparison would find no relative gain.",
      figure:{alt:'Current and reference probabilities for both toy replies are compared as relative changes.',label:'Current probability of preferred answer (%)',min:10,max:45,step:5,value:30,h:246,note:"Change the chance of the stronger reply. The vague reply keeps its old and new chances. All other possible answers share what is left out of 100%.",readout:v=>`Preferred ratio ${(v/20).toFixed(2)}× · other ratio 1.00×`,draw:(v,g)=>{
        const {text,rect}=g;let svg=text(320,31,'Compare each reply with its reference',25);
        for(const [i,[name,ref,cur]] of [['Preferred',20,v],['Other',10,10]].entries()){const y=67+i*74;svg+=text(23,y+18,name,23,'#202238',650,'start')+rect(151,y,ref*7,16,'#235cb4',5)+rect(151,y+23,cur*7,16,'#6141c8',5)+text(520,y+37,`${ref}% → ${cur}%`,23,'#6141c8');}
        return svg+text(178,231,'Frozen reference',22,'#235cb4')+text(459,231,'Current model',22,'#6141c8');
      }}
    },
    {
      heading:"What loss does one preference produce?",
      text:"Use the natural logarithm, or log, of each ratio. It converts multiplying by the same factor into adding the same amount. That makes the two factors easy to compare by subtraction. We get ln(1.5) ≈ 0.405 and ln(1) = 0. Their difference is the preference **margin**. Multiply by β, set to 1 here. A curve called a sigmoid converts the margin into a chance from zero to one. The margin 0.405 gives a chance of 0.60. Taking the negative natural log of that chance gives a training penalty of about 0.51. At zero margin the preference probability is 0.50 and the loss is about 0.69.\nIncreasing the signed margin makes the given choice easier for the model to explain, so the pair contributes less loss.",
      figure:{alt:'Changing the reference-adjusted margin moves the toy preference probability and loss in opposite directions.',label:'Margin in tenths',min:-10,max:15,step:1,value:4,h:234,note:"Invented single pair under Equation 7 with β = 1. The slider shows the margin in tenths.",readout:v=>{const p=1/(1+Math.exp(-v/10));return `Preference ${(p*100).toFixed(1)}% · loss ${(-Math.log(p)).toFixed(2)}`;},draw:(v,g)=>{
        const {text,line,rect,circle}=g;const p=1/(1+Math.exp(-v/10)),x=65+5.1*p*100;
        return text(320,32,'Modeled preference for the chosen answer',24)+rect(65,90,510,30,'#f0edf7',7)+rect(65,90,510*p,30,'#6141c8',7)+line(320,78,320,137,'#61667a',2)+circle(x,104,8,'#fff','#6141c8',3)+text(65,168,'0%',22)+text(320,168,'50%',22)+text(575,168,'100%',22)+text(320,220,`Loss ${(-Math.log(p)).toFixed(2)}`,25,'#ba3863');
      }},
      aside:{title:'Calculate the pair loss',formula:'L = −ln σ[β (ln(πw / πref,w) − ln(πl / πref,l))]',body:"The log ratio is log π minus log πref for each answer. DPO subtracts the rejected answer’s log ratio from the chosen one’s and applies β. The sigmoid σ(s) = 1/(1 + exp(−s)) gives the probability of the observed choice under the model.",ref:'§4 · Equation 7'}
    },
    {
      heading:"Which pair has the biggest push?",
      text:"Track how a small change in the model affects how much it favors the preferred answer. A derivative measures the effect of a tiny move like that. At modeled preference 60%, the magnitude factor with β = 1 is 1 − 0.60 = 0.40. At 10%, the model strongly disagrees and the factor is 0.90. The pair encourages a larger log ratio for the chosen answer relative to the rejected one. Shared weights and other examples mean either answer’s absolute probability can still fall.\nThe two completions are fixed training examples. Rescore them after updating the writer. The reference is frozen and continues to assign the old scores.",
      figure:{alt:'Confidence in the chosen answer changes whether the gradient gives a training pair a strong or small weight.',label:'Predicted preference for the chosen answer (%)',min:10,max:90,step:10,value:20,h:222,note:"Invented gradient factors. The slider shows the multiplier on one pair gradient, without measuring the magnitude of a parameter update.",readout:v=>`${v}% on the chosen response · pair multiplier ${(1-v/100).toFixed(2)}`,draw:(v,g)=>{
        const {text,rect,flow}=g;let svg=text(320,31,'Weight this preference pair during training',25);
        svg+=rect(48,97,514,34,'#f0edf7',7)+rect(48,97,5.14*(100-v),34,'#6141c8',7)+flow(320,143,320,172,'#6141c8');
        return svg+text(320,208,v<50?'Large correction signal':'Smaller correction signal',25,'#6141c8');
      }}
    },
    {
      heading:"Who judged the summaries?",
      text:"In §6.2, DPO and PPO start from the same supervised GPT-J on Reddit TL;DR. At temperature zero and judging against reference summaries with GPT-4, Figure 2 gives about 61% wins for DPO and 57% for PPO. In a separate human comparison in §6.4, DPO sampled at temperature 0.25 beats PPO at temperature zero in 58% of comparisons.\nA temperature setting changes the sampling distribution. At zero the decoder picks its highest-scoring token. The human comparison and the reference-based GPT-4 rate therefore test distinct conditions and have different denominators.",
      figure:{alt:'Switch between GPT-4 judgments against reference summaries and a human comparison of DPO directly against PPO.',
        label:'Who compares the summaries?',min:1,max:2,step:1,value:1,h:210,
        note:"Reported comparisons from Figure 2 and §§6.2 and 6.4. The GPT-4 values are approximate readings.",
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
      after:"A win reflects judged preference under the stated prompt and decoding setting. It gives no independent verification that a particular statement in the summary is true."
    }
  ],
  takeaway:"Start with two replies to the same request and mark the one a reader prefers. DPO teaches the program to raise that reply’s chance by more, compared with where each reply started.",
  check:{question:"The reference gives 0.20 and 0.10 to the chosen and rejected answers. The current model gives them 0.30 and 0.15. Is this pair closer to having a positive DPO margin?",answer:"Both ratios equal 1.5, so their log difference remains zero. The modeled choice stays at 0.50, even though the chosen answer’s absolute probability rose. Increasing the chosen ratio relative to the rejected one would improve the margin."}
};
