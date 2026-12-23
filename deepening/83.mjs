export default {
 reading:{
  title:'Anthropic · Introducing Contextual Retrieval',
  url:'https://www.anthropic.com/engineering/contextual-retrieval',
  lesson:'Find the ACME filing and the diagram showing how context is added before indexing. Which part of the search below might that change? Self-Route makes its decision later, after the passages have been selected.'
 },
 sections:[
  {
   heading:'What makes one passage outrank another?',
   ref:'§3.2 · Cosine similarity and chunk selection',page:3,
   text:"One chunk represents delay at 15° and another price at 75°. Rotate the toy question vector and compare the cosine of its angle with each chunk. The closer direction wins, so delay leads below 45° and price leads above. At exactly 45° they tie and the retrieval order needs a tie rule.",
   figure:{
    label:'Question direction in degrees',min:0,max:90,value:45,step:5,h:322,
    alt:'A rotating question arrow approaches two fixed passage directions. Their cosine scores tie at 45 degrees, reversing their rank as the question moves on.',
    draw(v,{line,circle,arrow,text,rect}){
     const rad=Math.PI/180
     const vec=(angle,r,c)=>arrow(58,258,58+r*Math.cos(angle*rad),258-r*Math.sin(angle*rad),c,5)
     let art=line(58,258,314,258,'#b2aecb',3)+line(58,258,58,24,'#b2aecb',3)
     for(const [angle,y,c,name] of [[15,85,'#6540ce','Delay'],[75,185,'#087d70','Price']]){
       const score=Math.cos((v-angle)*rad)
       art+=vec(angle,211,c)+text(348,y,name,24,c,700,'start')+text(602,y,score.toFixed(2),24,c,700,'end')
       art+=rect(348,y+17,254,22,'#e4e1f3',8)+rect(348,y+17,254*score,22,c,8)
     }
     return art+vec(v,160,'#c04722')+circle(58,258,7,'#c04722')+text(182,298,'Question at '+v+'°',24,'#b33d1d',700)
    },
    readout(v){
     const score=a=>Math.cos((v-a)*Math.PI/180).toFixed(2)
     return 'Delay scores '+score(15)+' and price scores '+score(75)+'. '+(v===45?'Either could come first in the tie.':v<45?'The delay passage ranks first.':'The price passage ranks first.')
    },
    note:"The rank changes and candidate scores are invented."
   },
   after:"The best-scored chunk can be topically related and lack the specific answer. Score answerability against the retrieved text afterward."
  },
  {
   heading:'Where does the routing decision live?',
   ref:'Figure 1 and §4.2 · The two reading paths',page:1,
   text:"All four questions get short inputs. The date and chair are supported, and the open issues go to full reading. The unsupported reason nevertheless gets a first-pass guess. The full reader can recover the issues, yet it cannot fix a question it never receives.",
   figure:{
    kind:'tokens',label:'Decision for each question',names:['Date','Chair','Reason','Issues'],
    frames:[[1,1,1,1],[2,2,1,4],[2,2,3,2]],
    "captions": [
      "Start all four with retrieved passages.",
      "Route issues to full context, but leave a confident unsupported reason in the short route.",
      "The full pass resolves the issues; the unsupported reason survives."
    ],
    note:"The four questions show invented route decisions."
   },
   after:"This example separates fallback quality from the model’s ability to recognize when fallback is needed."
  },
  {
   heading:'At what point does a wider search cost more?',
   ref:'Appendix B · Table 7 and Figure 3',page:11,
   text:"Set full context to 100 input units. With one retrieved chunk, retrieval costs 5.26 and the complete routed approach costs 39.64. Five chunks raise retrieval to 17.02 while routing falls to 38.63. At fifty the short cost is 95.29 and the combined bill is 102.97.",
   figure:{
    kind:'bars',label:'Input tokens per 100 full-context tokens',names:['RAG','Self-Route','Full read'],
    frames:[[5.26,39.64,100],[17.02,38.63,100],[95.29,102.97,100]],
    "captions": [
      "One chunk leads to a routed cost of 39.64.",
      "Five chunks reduce the routed cost to 38.63.",
      "Fifty chunks raise the combined bill to 102.97."
    ],
    note:"Figures show reported relative input cost, normalized to full reading at 100."
   },
   after:"Count both passes. Higher first-pass coverage can eliminate enough full passes to make a slightly wider short prompt cheaper overall."
  },
  {
   heading:'Can switching retrievers improve every task?',
   ref:'Table 2 · Dragon compared with Table 1',page:6,
   text:"The average routed score nudges from 46.41 with Contriever to 46.81 with Dragon. HotpotQA changes from 55.18 to 56.58. Qasper changes from 45.23 to 43.82. Comparing the average conceals the reverse direction on a particular task.",
   figure:{
    kind:'grid',label:'Routed scores with two retrievers',names:['Contriever','Dragon'],rows:['Overall','HotpotQA','Qasper'],
    frames:[[[46.41,46.81],[null,null],[null,null]],[[46.41,46.81],[55.18,56.58],[null,null]],[[46.41,46.81],[55.18,56.58],[45.23,43.82]]],
    "captions": [
      "Dragon increases the overall mean by 0.40.",
      "The HotpotQA change is +1.40.",
      "The Qasper change is −1.41."
    ],
    note:"These are reported routed scores with the named retrievers."
   },
   after:"When changing a retriever, inspect the tasks most like your own questions as well as the average."
  },
  {
   heading:'Could the model have known the answer already?',
   ref:'Table 5 · MuSiQue without easy prior-knowledge cases',page:7,
   text:"On 200 questions, full reading scores 40.22, Self-Route 40.66 and retrieval 26.56. The filtered 133 question set gives 31.76, 31.32, and 15.51, respectively. The study uses this filter to probe effects of models that might answer without seeing the input.",
   figure:{
    kind:'grid',label:'Gemini scores by question set',names:['Full read','Self-Route','RAG'],rows:['All 200','Kept 133'],
    frames:[[[40.22,40.66,null],[null,null,null]],[[40.22,40.66,null],[31.76,31.32,null]],[[40.22,40.66,26.56],[31.76,31.32,15.51]]],
    "captions": [
      "Self-Route leads full reading by 0.44 on all 200.",
      "Full reading leads Self-Route by 0.44 in the kept 133.",
      "Retrieval falls from 26.56 to 15.51."
    ],
    note:"The rows are reported for the chart’s original and filtered subsets."
   },
   after:"The comparison changes the set of evaluated items. It illustrates why possible prior knowledge can affect how much the source appears to help."
  }
 ]
}
