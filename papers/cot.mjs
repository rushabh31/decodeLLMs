export default {
  id:'cot', title:'Chain-of-Thought Prompting Elicits Reasoning in Large Language Models', authors:'Jason Wei et al.', year:2022,
  source:'https://arxiv.org/abs/2201.11903v6',
  intro:"A sticker problem needs a count before it needs subtraction. Wei and colleagues compare examples that show those counts with examples that supply just the answer.",
  sections:[
    {
      heading:"What does the worked prompt supply?",
      text:"Show a completed question above the new sticker problem. The completed one asks about two envelopes of five cards, with two given away. Its short answer is 8. In an example with steps, first write 2 × 5 = 10 cards and then 10 − 2 = 8. Demonstrating the intermediate work inside a request is called **chain-of-thought prompting**. The program can see which operations the example used, and it still needs to do them with different numbers for the stickers.",
      figure:{alt:'A prompt example either shows just the result or includes the intermediate calculation before the result.', label:'Example format',min:1,max:2,step:1,value:2,h:242,note:"Invented demonstration inspired by Figure 1. The paper usually uses eight worked math examples.",readout:v=>v===1?'Standard · demonstrate the answer alone':'Show an example with the arithmetic before its answer.',draw:(v,g)=>{
        const {text,tag,flow}=g;let svg=text(320,34,'Two envelopes of 5. Give away 2.',27);
        if(v===2)svg+=tag(163,99,'2 × 5 = 10','#e6ddff','#6141c8',213,46,25)+flow(275,99,363,99)+tag(483,99,'10 − 2 = 8','#e6ddff','#6141c8',213,46,25);
        svg+=flow(320,v===1?70:130,320,160)+tag(320,193,'Answer: 8','#c8f2e6','#00796e',215,49,26);
        return svg+text(320,235,'The sticker question follows this example',22,'#61667a');
      }}
    },
    {
      heading:"Where can the answer use the earlier product?",
      text:"Three packs with four stickers each give 3 × 4 = 12 stickers in all. Hand out five and the count falls to 12 − 5 = 7. A writing model makes the calculation as text from left to right. By the time it writes the subtraction, the earlier total of 12 is among the words it can read. That helps when the earlier total is right. If the earlier text gave an incorrect total, the same route can carry the mistake into the answer.",
      figure:{alt:'A worked sticker solution multiplies to get twelve stickers, subtracts five, and delivers seven.',label:'Work shown',min:1,max:3,step:1,value:1,h:222,note:"Reveal the arithmetic one line at a time. First count the whole supply, then check what is left.",readout:v=>['First write the total · 3 × 4 = 12','Use that total · 12 − 5 = 7','Return the final result · 7 stickers'][v-1],draw:(v,g)=>{
        const {text,tag,flow}=g;let svg=text(320,32,'3 packs · 4 stickers each · give away 5',25);
        for(const [i,s] of ['3 × 4 = 12','12 − 5 = 7','7 stickers'].entries()){const x=111+209*i, active=i<v;svg+=tag(x,115,active?s:'…',active?(i===2?'#c8f2e6':'#e6ddff'):'#f0edf7',active?(i===2?'#00796e':'#6141c8'):'#61667a',170,50,24);if(i<2&&i<v)svg+=flow(x+92,115,x+116,115);}
        return svg+text(320,195,'Generated steps enter the visible prefix',23,'#61667a');
      }}
    },
    {
      heading:"Can the answer use a calculation printed later?",
      text:"Figure 5 holds tasks fixed and changes what the demonstrations show. It compares written steps with equations only, an answer followed by its explanation, and a long string of dots. Dots increase the number of generated positions without stating a count or operation.\nFor the sticker example, writing 12 − 5 before 7 gives the model that arithmetic in its prefix. Writing the explanation after 7 puts it outside the answer token’s available prefix. Compare the alternatives to see how the paper isolates what the content and order can contribute.",
      figure:{alt:'Switch three example arrangements to see whether a calculating step is available before the final answer.',label:'Example arrangement',min:1,max:3,step:1,value:1,h:192,note:"Invented response arrangement following Figure 5. Generated text after the answer cannot feed the earlier prediction.",readout:v=>['Calculation first · the answer can use 12 − 5','Answer first · the calculation is still in the future','Dots first · extra tokens carry no sticker calculation'][v-1],draw:(v,g)=>{
        const {tag,text,flow}=g;const [first,last]=[['12 − 5 = 7','Answer: 7'],['Answer: 7','12 − 5 = 7'],['. . . . . . .','Answer: 7']][v-1];
        return tag(164,83,first,v===2?'#c8f2e6':'#e6ddff',v===2?'#00796e':'#6141c8',244,55,25)+flow(294,83,345,83)+tag(475,83,last,v===2?'#e6ddff':'#c8f2e6',v===2?'#6141c8':'#00796e',244,55,25)+text(320,155,'Earlier text can influence later text',24,'#61667a');
      }},
      aside:{title:'What the model actually conditions on',formula:'p(answer | question, examples, generated steps)',body:"At each step next-token prediction conditions on the text already supplied or generated. A written intermediate can influence a later token, while the visible explanation is not a measurement of the network’s hidden calculation.",ref:'§§2, 3.3'}
    },
    {
      heading:"Did showing work help at every scale?",
      text:"On GSM8K, a set of grade-school math problems, Table 2 reports a 56.9% solve rate for the PaLM model with 540 billion adjustable numbers with worked examples, versus 17.9% with answer-only demonstrations. That is a gain of 39.0 points. For PaLM 8B, the comparable scores go from 4.9% to 4.1%, a loss of 0.8 points. The model is fixed within each pair and rated on a final answer to a written math problem.\nSwitch sizes to see how the same prompting change behaves differently. Across families, pretraining and model choices may differ in addition to size.",
      figure:{alt:'Three PaLM sizes show their GSM8K solve rates under standard and chain-of-thought prompting.',label:'PaLM model size',min:1,max:3,step:1,value:3,h:224,note:"Reported GSM8K scores from Table 2, with greedy generation and no external calculator.",readout:v=>['8B · 4.9% standard, 4.1% with steps','62B · 9.6% standard, 29.9% with steps','540B · 17.9% standard, 56.9% with steps'][v-1],draw:(v,g)=>{
        const {text,rect}=g;const [a,b]=[[4.9,4.1],[9.6,29.9],[17.9,56.9]][v-1];let svg=text(320,30,'Correct answers on GSM8K',25);
        for(const [i,[name,n,ink]] of [['Standard',a,'#235cb4'],['With steps',b,'#6141c8']].entries()){const y=56+65*i;svg+=text(24,y+24,name,23,ink,650,'start')+rect(181,y,349,27,'#f0edf7',7)+rect(181,y,3.49*n,27,ink,7)+text(593,y+24,`${n}%`,23,ink);}
        return svg;
      }}
    },
    {
      heading:"Can two wrong steps still give seven?",
      text:"Audit “3 × 4 = 11, then 11 − 5 = 7.” The final label matches the answer key. Both steps fail because the true product is 12 and 11 − 5 is 6. On GSM8K, the score checks the final answer. Section 3.2 of the linked paper reports two incorrect traces among 50 correct LaMDA 137B answers, while Appendix D.1 reports one invalid trace and 49 valid ones for its 50-example inspection. Both passages make clear that a right answer alone can count flawed work as correct. Other model outputs can misread a quantity or skip an operation.\nTry a new version with six given away. Checking the intermediate count makes it easier to see whether the model can apply the same operation to the new situation.",
      figure:{alt:'Inspect a valid or invalid trace. The two steps change, but the marked final answer stays seven.',label:'Trace to audit',min:1,max:2,step:1,value:2,h:230,note:"Invented valid and invalid traces with the same final answer. The paper separately inspects examples with accidentally correct results in §3.2 and Appendix D.1.",readout:v=>v===1?'Both operations are correct and the final answer is 7.':'Both operations are wrong even though the final answer is 7.',draw:(v,g)=>{
        const {text,tag,flow}=g;const valid=v===1,fill=valid?'#c8f2e6':'#ffdeeb',ink=valid?'#00796e':'#ba3863';
        let svg=text(320,33,'Check each line against the problem',25)+tag(157,88,valid?'3 × 4 = 12':'3 × 4 = 11',fill,ink,231,46,25)+tag(483,88,valid?'12 − 5 = 7':'11 − 5 = 7',fill,ink,231,46,25);
        svg+=flow(279,88,360,88,ink)+text(157,141,valid?'Correct product':'Product should be 12',21,ink)+text(483,141,valid?'Correct subtraction':'11 − 5 is 6',21,ink);
        return svg+tag(320,193,'Reported answer · 7','#c8f2e6','#00796e',300,44,24);
      }},
      after:"A trace gives a reader arithmetic to verify. It can also show a justification that fails to capture how the model produced the result."
    }
  ],
  takeaway:"A worked example can give the model written steps to use on a related problem. Check the final answer and the steps separately.",
  check:{question:"Change the question to four packs of three stickers and give away six instead of five. Which count stays fixed, and what result should now change?",answer:"The pack roles change, but 4 × 3 still gives 12 stickers. Subtract 6 rather than the example’s 5, which leaves 6. Keeping “stickers” on the product prevents subtracting giveaway stickers from the number of packs."}
};
