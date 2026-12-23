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
   text:"A short version of the claim file includes two amounts relevant to other kinds of travel. Add the exception and you know the day-trip rule but still need the trip type. Add the itinerary and the $20 limit applies to that $25 receipt.",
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
    note:"The expense file is invented. The exercise isolates required evidence."
   },
   after:"When a claim depends on multiple sources, test which exact item is missing. A plausible number can appear before the complete chain of reasoning is available."
  },
  {
   heading:'How much influence does each length group have?',
   page:6,ref:'§3.4 · Dataset statistics',
   text:"A toy benchmark has five short, six medium, and three long questions. Solving all short questions gives 5/14, about 36% overall. Solving all medium ones as well reaches 11/14, about 79%. The last three deserve three of fourteen total score units regardless of their length.",
   figure:{
    kind:'tiles',label:'Correct answers in a miniature benchmark',names:['Short','Medium','Long'],
    frames:[[5,0,0],[5,6,0],[5,6,3]],
    "captions": [
      "All short items give five correct out of 14.",
      "All medium items add six, yielding eleven correct.",
      "Solve the remaining three to reach 14 out of 14."
    ],
    note:"The 14 questions are invented to demonstrate weighting."
   },
   after:"An item-weighted overall score weights a category by its share of questions. Equal weighting across length groups would calculate a different statistic."
  },
  {
   heading:'What can the question reveal on its own?',
   page:8,ref:'§4.3 · Table 3, ablation without context',
   text:"Uniform guessing has expected accuracy 25%. In the report’s no-context comparison August GPT-4o gets 33.1%. Providing the source raises it to 50.1%. The 17-point difference measures the benefit of context for that setup, while the score without context leaves room for prior knowledge and clues in the options.",
   figure:{
    kind:'trace',label:'Overall accuracy in percent',names:['Guess','No text','With text'],
    frames:[[25,null,null],[25,33.1,null],[25,33.1,50.1]],
    "captions": [
      "Uniform random choice is worth 25% in expectation.",
      "August GPT-4o scores 33.1% without context.",
      "The context condition scores 50.1%."
    ],
    note:"These GPT-4o results are the report’s paired context ablation. Chance is a calculation."
   },
   after:"Report both conditions to see whether a benchmark’s questions can sometimes be answered without reading the supplied text."
  },
  {
   heading:'Does a longer input always make a question harder?',
   page:7,ref:'Table 2 · Length groups and task composition',
   text:"Table 2 gives direct GPT-4o accuracy 47.5, 47.9, and 39.8 for short, medium, and long groups. With a reasoning prompt the values are 59.6, 48.6, and 43.5. The gains are 12.1, 0.7, and 3.7 percentage points. Within the direct condition medium comes out just above short.",
   figure:{
    kind:'grid',label:'GPT-4o November accuracy in percent',names:['Short','Medium','Long'],rows:['Direct','Reason'],
    frames:[[[47.5,47.9,39.8],[null,null,null]],[[47.5,47.9,39.8],[59.6,48.6,null]],[[47.5,47.9,39.8],[59.6,48.6,43.5]]],
    "captions": [
      "Direct accuracy is 47.5, 47.9, and 39.8.",
      "Reasoning boosts short by 12.1 points and medium by 0.7.",
      "The long group gains 3.7 points."
    ],
    note:"The cells give November GPT-4o accuracy in percent under the tested prompts."
   },
   after:"Grouping by context length does not control for the evidence or task mix. Keep conclusions about prompt effects attached to the given length group."
  },
  {
   heading:'How should “I don’t know” count?',
   page:26,ref:'Appendix E · Table 5, compensated results',
   text:"On twenty toy questions, ten correct, six wrong, and four blank gives 50% strict accuracy. Randomly guessing the four blanks adds one correct and three wrong in expectation, giving 55%. One real set of four guesses can produce a different count.",
   figure:{
    kind:'shares',label:'Twenty responses under two scoring rules',names:['Correct','Wrong','Blank'],
    frames:[[10,6,4],[10,9,1],[11,9,0]],
    "captions": [
      "Initially ten correct out of 20 gives 50%.",
      "Three of the four guesses are wrong in expectation.",
      "The remaining expected correct answer brings the rate to 55%."
    ],
    note:"These are toy responses. The last two frames distribute the expected outcomes of guessing."
   },
   after:"The convention for blank and unparseable outputs affects reported results. Record it alongside the answer extraction and selection protocol."
  }
 ]
}
