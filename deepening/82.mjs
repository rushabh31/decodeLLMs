export default {
 reading:{
  title:'Chroma · Context Rot',
  url:'https://research.trychroma.com/context-rot',
  lesson:'Find the plots under “Impact of Distractors”. Compare adding unrelated text with adding a plausible alternative answer. Which change does the second travel memo model? Those plots use a separate experiment.'
 },
 sections:[
  {
   heading:'Can a nearby answer be a distraction?',
   page:8,ref:'§4.2 · Retrieval-augmented baselines',
   text:'Go back to the dinner receipt. A search for “dinner cap” returns a $30 rule for overnight travel, a $35 meal allowance for international trips and the $20 rule for day trips. All three passages really do contain dinner caps. Only the itinerary can tell us which one applies.\nThis toy search returns one more passage at each step. The two documents you need are highlighted as soon as they arrive. The other two are distractors. They concern the right subject but the wrong trip. Watch the difference between finding a possible answer and having enough information to justify it.',
   figure:{
    label:'Passages in the search result',min:2,max:4,value:3,h:316,
    alt:'A ranked list gradually includes both the day-trip rule and the itinerary needed to apply it. Two earlier passages describe other trips.',
    draw(v,{rect,text,circle,path,line}){
     let art=''
     for(let i=0;i<4;i++){
       const y=48+i*72,included=i<v,hit=included&&i>=2
       const fill=hit?'#cbf3e9':included?'#ffe5d8':'#efedf8',c=hit?'#087d70':included?'#9e482c':'#69667e'
       art+=rect(20,y-28,600,59,fill,12)+circle(56,y+1,19,c)+text(56,y+9,i+1,22,'white',700)
       art+=text(98,y+10,['Overnight','International','Day trip','Itinerary'][i],25,c,700,'start')
       if(included)art+=text(500,y+10,['$30','$35','$20','Home by 9'][i],25,c,700)
       else art+=line(432,y,568,y,'#d0cde1',9)
       if(hit)art+=path('M337 '+y+'l9 9 17-20',c,5)
     }
     return art
    },
    readout(v){return ['Both amounts concern other kinds of travel. Neither establishes a day-trip allowance.','The $20 rule is now visible. We still need to know whether the traveler stayed overnight.','The itinerary confirms a same-day return. The $20 rule applies and the $25 claim is $5 over.'][v-2]},
    note:'Ranks and amounts are illustrative. The paper varies the number of retrieved chunks. Here we keep the order of discovery visible so you can see when the evidence becomes sufficient.'
   },
   after:'Reverse the first and last passages. The trip type will arrive earlier, but the reader still needs the exception. In a multi-document question, evidence coverage can matter more than the quality of the top hit.\nCover the dollar amounts and look for the passages that describe the traveler instead. This changes what you search for. The itinerary contains no dinner price, yet it is essential evidence.'
  },
  {
   heading:'How much influence does each length group have?',
   page:6,ref:'§3.4 · Dataset statistics',
   text:'The short, medium and long groups contain 180, 215 and 108 questions. A model’s overall accuracy counts each question once. That gives the medium group almost twice the influence of the long group. To see why this matters, imagine a system that gets every short question right and initially misses everything else. Now let it master one more group at a time.',
   figure:{
    kind:'tiles',label:'Correct answers in a miniature benchmark',names:['Short','Medium','Long'],
    frames:[[5,0,0],[5,6,0],[5,6,3]],
    captions:['In a 14-question miniature, answering the five short questions gives 5 ÷ 14, about 36%.','Add all six medium questions. Eleven of fourteen are now correct, about 79%.','The last three questions account for just over a fifth of the total. Solving them takes the score to 100%.'],
    note:'Each colored tile stands for a correct answer. The toy groups have sizes 5, 6 and 3. The empty spaces beyond a group’s size are unused.'
   },
   after:'With the real counts, perfect performance on the first two groups alone gives 395 ÷ 503, or 78.5%. Averaging the three group percentages equally would give 66.7%. Check the denominator before comparing scorecards.\nThe denominator is the quantity you divide by. Here you can divide the number of correct answers by 503, or divide the sum of the three group scores by three. The first describes a typical question in this collection. The second gives each length group an equal say.'
  },
  {
   heading:'What can the question reveal on its own?',
   page:8,ref:'§4.3 · Table 3, ablation without context',
   text:'An ablation removes one input to see how a system behaves without it. Keep the questions and four choices, remove the documents, and evaluate again. If the answer is often obvious from the wording, a high score might tell us more about the answer choices than about reading skill.\nFollow the overall results for the row labeled GPT-4o in Table 3. The first column below is a mathematical reference. The other two come from actual model runs.',
   figure:{
    kind:'trace',label:'Overall accuracy in percent',names:['Guess','No text','With text'],
    frames:[[25,null,null],[25,33.1,null],[25,33.1,50.1]],
    captions:['A uniform guess among four choices has 25% expected accuracy.','Without the documents GPT-4o scores 33.1%. Prior knowledge or clues in the question could help.','With the documents it scores 50.1%. The observed gap between the two runs is 17 percentage points.'],
    note:'The connected points compare three conditions. There is no measurement between them. The GPT-4o score here matches the August zero-shot row in Table 2.'
   },
   after:'That difference is a net change. Two runs could switch which individual questions they solve. To count questions rescued by the document, inspect paired responses.\nSuppose one answer changes from wrong to right and a different answer from right to wrong. Total accuracy stays level. Looking at the individual changes reveals that the document helped in one place and got in the way in another.'
  },
  {
   heading:'Does a longer input always make a question harder?',
   page:7,ref:'Table 2 · Length groups and task composition',
   text:'Find the November GPT-4o checkpoint. On the direct prompt it does slightly better on medium questions than short ones. The table notes that the mix of tasks changes across length groups. A long file of well-structured records might be easier to search than a shorter argument full of implicit references.\nKeep the checkpoint fixed and switch to the prompt that asks for reasoning before the final choice. Compare the same length group across both prompts before looking across different groups.',
   figure:{
    kind:'grid',label:'GPT-4o November accuracy in percent',names:['Short','Medium','Long'],rows:['Direct','Reason'],
    frames:[[[47.5,47.9,39.8],[null,null,null]],[[47.5,47.9,39.8],[59.6,48.6,null]],[[47.5,47.9,39.8],[59.6,48.6,43.5]]],
    captions:['The medium group scores 0.4 points above the short group under the direct prompt.','The reasoning prompt raises the short score by 12.1 points and the medium score by only 0.7.','For the long group the increase is 3.7 points. A single overall gain would hide these differences.'],
    note:'The bins use boundaries of 32k and 128k. Blank cells are hidden until their step. These rows describe one checkpoint and the benchmark’s particular mix of questions.'
   },
   after:'A more controlled length test would hold the question and decisive clues fixed while adding unrelated material at specified positions. Then length and question type would no longer change together.\nMove that extra material from the beginning to the end in a second trial. If the answer changes, the location of the evidence inside the window deserves attention as well as the total length.'
  },
  {
   heading:'How should “I don’t know” count?',
   page:26,ref:'Appendix E · Table 5, compensated results',
   text:'The original accuracy counts a missing valid choice as a miss. The authors also compute a second score. Imagine replacing each invalid response with a uniform guess among four answers. Its expected contribution is one quarter of a correct answer. This is a scoring adjustment. Nobody reruns the exam.\nTry a miniature test with twenty questions. Ten answers are correct, six are wrong and four are blank. If those four blanks were guesses, how far would the expected accuracy move?',
   figure:{
    kind:'shares',label:'Twenty responses under two scoring rules',names:['Correct','Wrong','Blank'],
    frames:[[10,6,4],[10,9,1],[11,9,0]],
    captions:['Ten of twenty are correct, so strict accuracy is 50%. The four blanks get no credit.','In expectation, three of four guesses miss. Move three blanks into the wrong column.','The remaining expected correct answer brings the total to eleven out of twenty, or 55%.'],
    note:'This shows expected counts. In one real set of four guesses, anything from zero to four successes is possible.'
   },
   after:'Compare the human row in Tables 2 and 5. The strict score is 53.7% and the compensated one is 55.7%. The reported 8.2% invalid rate explains roughly two extra percentage points of expected credit. Rounding the displayed inputs can shift the last decimal.\nFor an expense team, a blank response might trigger human review while a confident error leads to a wrong payment. Reporting the number of blanks alongside accuracy helps people judge those different consequences.'
  }
 ]
}
