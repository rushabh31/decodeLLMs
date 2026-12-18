export default {
  id:'cot', title:'Chain-of-Thought Prompting Elicits Reasoning in Large Language Models', authors:'Jason Wei et al.', year:2022,
  source:'https://arxiv.org/abs/2201.11903v6',
  intro:'Three packs hold four stickers each. You give away five stickers. Can a language model keep track of what it needs to multiply before it subtracts?',
  sections:[
    {
      heading:'Give the model an example that shows its work',
      text:'Imagine a practice problem about two envelopes with five cards each. Two cards are given away. A standard prompt might include only the question and the answer, eight. A **chain-of-thought prompt** includes the intermediate statements too. Two envelopes hold ten cards. Giving away two leaves eight. We then append the new sticker question and let the model continue.\nThe model’s weights stay fixed. The difference is whether the worked examples show an intermediate calculation before the answer.\nA **prompt** is the text the model receives before it starts generating. The solved envelope problem is an example inside that text. It tells the model what an answer to this kind of question can look like. The sticker question still requires reading its own numbers. Ask which part of the earlier solution carries over. The sequence multiply-then-subtract helps, while the result ten belongs only to the envelopes.',
      figure:{alt:'A prompt example either shows just the result or includes the intermediate calculation before the result.', label:'Example format',min:1,max:2,step:1,value:2,h:242,note:'This invented example illustrates the comparison in Figure 1. The paper normally supplied eight such examples for the math tasks.',readout:v=>v===1?'Standard · demonstrate the answer alone':'Chain of thought · demonstrate steps before the answer',draw:(v,g)=>{
        const {text,tag,flow}=g;let svg=text(320,34,'Two envelopes of 5. Give away 2.',27);
        if(v===2)svg+=tag(163,99,'2 × 5 = 10','#e6ddff','#6141c8',213,46,25)+flow(275,99,363,99)+tag(483,99,'10 − 2 = 8','#e6ddff','#6141c8',213,46,25);
        svg+=flow(320,v===1?70:130,320,160)+tag(320,193,'Answer: 8','#c8f2e6','#00796e',215,49,26);
        return svg+text(320,235,'The sticker question follows this example',22,'#61667a');
      }}
    },
    {
      heading:'Carry one result into the next step',
      text:'For the sticker question, first multiply three packs by four stickers per pack. The product, 12, is a count of stickers. Subtract the five given away from that count. Keeping the unit attached matters. Subtracting five from the number of packs would mix different things.\nThe language model generates these statements as text. When it reaches the subtraction, its prefix includes both the question and the multiplication it just wrote. It can use the result as context for the next line.\nCheck the units explicitly. Three packs times four stickers per pack gives twelve stickers because the pack units cancel. Twelve stickers minus five stickers gives seven stickers. Continue one line at a time in the figure. The intermediate twelve becomes part of the visible text used to predict the subtraction, so an early multiplication error can pass downstream too.',
      figure:{alt:'A worked sticker solution multiplies to get twelve stickers, subtracts five, and delivers seven.',label:'Work shown',min:1,max:3,step:1,value:1,h:222,note:'Toy arithmetic illustrates how an intermediate answer becomes available in the next prefix.',readout:v=>['First write the total · 3 × 4 = 12','Use that total · 12 − 5 = 7','Return the final result · 7 stickers'][v-1],draw:(v,g)=>{
        const {text,tag,flow}=g;let svg=text(320,32,'3 packs · 4 stickers each · give away 5',25);
        for(const [i,s] of ['3 × 4 = 12','12 − 5 = 7','7 stickers'].entries()){const x=111+209*i, active=i<v;svg+=tag(x,115,active?s:'…',active?(i===2?'#c8f2e6':'#e6ddff'):'#f0edf7',active?(i===2?'#00796e':'#6141c8'):'#61667a',170,50,24);if(i<2&&i<v)svg+=flow(x+92,115,x+116,115);}
        return svg+text(320,195,'Generated steps enter the visible prefix',23,'#61667a');
      }}
    },
    {
      heading:'Does the order of the answer and work matter?',
      text:'The paper kept the problems fixed and varied what its examples demonstrated. Some prompts showed an equation without prose. Some put the reasoning after the answer. A third variant used dots to give the model more output positions without providing a calculation. These controlled variants help separate the content and order of the demonstration from the fact that it makes the response longer.\nPut the answer first and the model must choose “seven” before producing the later explanation. Put the calculation first and twelve is available when the answer is chosen. The dot condition tests something else. It adds room to generate without writing down values or a method. A comparison between these versions helps show which part of a longer response is doing useful work.',
      figure:{alt:'Switch three example arrangements to see whether a calculating step is available before the final answer.',label:'Example arrangement',min:1,max:3,step:1,value:1,h:192,note:'Toy answer arrangement based on the ablation in Figure 5. A generated justification after the answer cannot enter the prefix that was used to choose that answer.',readout:v=>['Calculation first · the answer can use 12 − 5','Answer first · the calculation is still in the future','Dots first · extra tokens carry no sticker calculation'][v-1],draw:(v,g)=>{
        const {tag,text,flow}=g;const [first,last]=[['12 − 5 = 7','Answer: 7'],['Answer: 7','12 − 5 = 7'],['. . . . . . .','Answer: 7']][v-1];
        return tag(164,83,first,v===2?'#c8f2e6':'#e6ddff',v===2?'#00796e':'#6141c8',244,55,25)+flow(294,83,345,83)+tag(475,83,last,v===2?'#e6ddff':'#c8f2e6',v===2?'#6141c8':'#00796e',244,55,25)+text(320,155,'Earlier text can influence later text',24,'#61667a');
      }},
      aside:{title:'What the model actually conditions on',formula:'p(answer | question, examples, generated steps)',body:'Each token is predicted given the prefix available at that point. When intermediate tokens come first, they may influence the answer. The visible steps are text produced by the model and are not a measurement of its internal computation.',ref:'§§2, 3.3'}
    },
    {
      heading:'The gain depends on the model and the test',
      text:'On GSM8K, which asks elementary-school math questions in prose, PaLM 540B solved 56.9% with worked examples and 17.9% with answer-only examples. At 8B, the scores went from 4.9% to 4.1%. Table 2 keeps model size fixed inside each pair. The authors also compared other model families. Sizes, instruction training, and task difficulty vary across those families.\nAt 540B, the difference is 56.9 − 17.9 = 39 percentage points. At 8B, it is 4.1 − 4.9 = −0.8 points. A model size in billions counts learned parameters, and the prompting change gives the same model a different example format. Read each paired result before trying to interpret the gap between sizes.',
      figure:{alt:'Three PaLM sizes show their GSM8K solve rates under standard and chain-of-thought prompting.',label:'PaLM model size',min:1,max:3,step:1,value:3,h:224,note:'Table 2, GSM8K solve rates using greedy generation and no external calculator. The two bars share a zero baseline.',readout:v=>['8B · 4.9% standard, 4.1% with steps','62B · 9.6% standard, 29.9% with steps','540B · 17.9% standard, 56.9% with steps'][v-1],draw:(v,g)=>{
        const {text,rect}=g;const [a,b]=[[4.9,4.1],[9.6,29.9],[17.9,56.9]][v-1];let svg=text(320,30,'Correct answers on GSM8K',25);
        for(const [i,[name,n,ink]] of [['Standard',a,'#235cb4'],['With steps',b,'#6141c8']].entries()){const y=56+65*i;svg+=text(24,y+24,name,23,ink,650,'start')+rect(181,y,349,27,'#f0edf7',7)+rect(181,y,3.49*n,27,ink,7)+text(593,y+24,`${n}%`,23,ink);}
        return svg;
      }}
    },
    {
      heading:'Check the calculation separately from the answer',
      text:'A continuation can look convincing and still go wrong. For our problem, “3 × 4 = 11, then 11 − 5 = 7” ends at the expected answer after two false statements. On GSM8K the benchmark primarily checks answers. The authors separately inspected 50 correct LaMDA 137B answers and found two with reasoning chains that reached the right number by chance. They also inspected incorrect answers and found mistakes such as missed operations or misunderstood quantities.\nTry recomputing each statement in order. Multiplying three by four gives twelve. Subtracting five from eleven gives six. The proposed trace’s final seven matches the key even though neither step is sound. Keeping a separate check of intermediate facts helps a user decide whether the result is safe to rely on when the numbers change.',
      figure:{alt:'Inspect a valid or invalid trace. The two steps change, but the marked final answer stays seven.',label:'Trace to audit',min:1,max:2,step:1,value:2,h:230,note:'Invented examples with the same final answer. Appendix D.1 includes observed cases of accidentally correct answers.',readout:v=>v===1?'Both operations are correct and the final answer is 7.':'Both operations are wrong even though the final answer is 7.',draw:(v,g)=>{
        const {text,tag,flow}=g;const valid=v===1,fill=valid?'#c8f2e6':'#ffdeeb',ink=valid?'#00796e':'#ba3863';
        let svg=text(320,33,'Check each line against the problem',25)+tag(157,88,valid?'3 × 4 = 12':'3 × 4 = 11',fill,ink,231,46,25)+tag(483,88,valid?'12 − 5 = 7':'11 − 5 = 7',fill,ink,231,46,25);
        svg+=flow(279,88,360,88,ink)+text(157,141,valid?'Correct product':'Product should be 12',21,ink)+text(483,141,valid?'Correct subtraction':'11 − 5 is 6',21,ink);
        return svg+tag(320,193,'Reported answer · 7','#c8f2e6','#00796e',300,44,24);
      }},
      after:'A written trace lets you inspect each operation. It can also contain a post hoc or unfaithful explanation of how the model arrived at its answer.'
    }
  ],
  takeaway:'Showing worked examples can help a sufficiently capable model generate useful intermediate steps before answering.',
  check:{question:'You change the sticker question to four packs of three stickers, still giving away five. Which intermediate result should remain the same, and what wrong operation might a model copy?',answer:'There are still 12 stickers and seven remain. The model could subtract from the pack count or apply the demonstrated numbers without reading the new question. An explicit intermediate count makes those mistakes easier to spot.\nThe computation keeps the product 4 × 3 = 12 stickers and then subtracts the same five. Giving the original arrangement in a worked example helps only if the model reads which values count packs, which count stickers per pack, and what gets taken away. A transfer check can change one of these quantities rather than only swapping their order.'}
};
