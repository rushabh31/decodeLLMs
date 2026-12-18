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
   text:'The minutes mention both a delivery delay and a price increase. Give each topic a direction on a two-dimensional map. Place two passages at angles of 15° and 75° from the horizontal. We make both arrows equally long so that the comparison depends only on their directions. These axes are a teaching device. A trained retriever learns many coordinates that may have no simple topic labels.\nLet the question move from “Was delivery delayed?” toward “Did the price rise?” Rank the passages by the cosine of the gap between each passage and the question. A smaller gap gives a larger score here.',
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
    note:'The paper retrieves five chunks by default. We compare just two and pretend only one will fit, so a rank change determines what the reader sees.'
   },
   after:'A passage can rank first while omitting the reason the chair changed her mind. Similarity answers a different question from whether the selected evidence is sufficient.\nTry the middle setting. A tie gives the search engine no preference between the topics. Taking both would cover more of the question, but a decisive sentence could still be missing from both passages.'
  },
  {
   heading:'Where does the routing decision live?',
   ref:'Figure 1 and §4.2 · The two reading paths',page:1,
   text:'Put four questions through one short pass each. The first asks for the meeting date. The second asks who chaired it. The third asks why a proposal failed, and the fourth asks which objections remained unresolved. Suppose the retrieved text names the date and chair but omits the objections.\nWatch what happens if the first reader confidently invents a reason for the failed proposal. Only a refusal sends the question to the full reader. We can spot this mistake here because we wrote the questions and know which evidence is missing.',
   figure:{
    kind:'tokens',label:'Decision for each question',names:['Date','Chair','Reason','Issues'],
    frames:[[1,1,1,1],[2,2,1,4],[2,2,3,2]],
    captions:['All four questions start with short passages. Each needs a decision about whether those passages suffice.','Two answers are supported. The reason gets a confident guess. Only the open issues trigger a full reading.','Assume the full pass recovers the issues. The unsupported reason survives because the router never requested help.'],
    note:'A check marks a correct answer in this example. The cross marks a wrong one. The gold dot marks the single request for more context.'
   },
   after:'A cautious reader can make the opposite mistake by requesting a long pass for a simple date. That costs tokens even if the final answer stays correct. Measure unnecessary escalations and missed escalations separately.\nFor each wrong short answer, ask a full reader the same question. If the full reader also fails, changing only the routing decision would not have rescued the case.'
  },
  {
   heading:'At what point does a wider search cost more?',
   ref:'Appendix B · Table 7 and Figure 3',page:11,
   text:'Read the two rightmost columns of Table 7. The denominator is the input token count for reading the full context. A value of 100 means the two approaches use the same number of tokens. Every first pass is paid for, even when its answer is discarded.\nStart with one retrieved chunk, then take five, then fifty. The chart uses the study’s aggregate ratios. The second row includes the full reading whenever the short pass declines.',
   figure:{
    kind:'bars',label:'Input tokens per 100 full-context tokens',names:['RAG','Self-Route','Full read'],
    frames:[[5.26,39.64,100],[17.02,38.63,100],[95.29,102.97,100]],
    captions:['One chunk costs little on its own. Including fallback brings the total to 39.64 per 100.','Five chunks raise the first bill but lower the combined bill to 38.63.','At fifty chunks the first pass alone costs 95.29. Fallback pushes the total above a full reading.'],
    note:'From five to fifty chunks, Self-Route’s reported performance rises from 43.33 to 45.19 while its token ratio rises by 64.34 percentage points.'
   },
   after:'Would ten chunks be a useful compromise? The omitted row gives 44.38 at 53.66% of the tokens. Under a 60% input budget it fits. The fifty-chunk setting does not.\nThis is a limit on average input use. One difficult question can still exceed the cost of a single full read because the first request is already paid for when the fallback begins.'
  },
  {
   heading:'Can switching retrievers improve every task?',
   ref:'Table 2 · Dragon compared with Table 1',page:6,
   text:'Keep Gemini 1.5 Pro and the routing policy fixed. Replace Contriever with Dragon. The overall score for the combined method changes from 46.41 to 46.81. Before choosing the retriever for a particular application, look at individual task results. A positive change in the mean can coexist with a loss on the task you care about.\nThe cells below track the combined method. A blank means we have not revealed that value yet. Read across a row to compare retrievers on one task.',
   figure:{
    kind:'grid',label:'Routed scores with two retrievers',names:['Contriever','Dragon'],rows:['Overall','HotpotQA','Qasper'],
    frames:[[[46.41,46.81],[null,null],[null,null]],[[46.41,46.81],[55.18,56.58],[null,null]],[[46.41,46.81],[55.18,56.58],[45.23,43.82]]],
    captions:['Dragon gains 0.40 points on the average of all nine tasks.','On HotpotQA the gain is larger, at 1.40 points.','On Qasper the change goes the other way. Dragon loses 1.41 points.'],
    note:'The two displayed tasks are examples from the nine. Their arithmetic mean cannot reconstruct the overall row.'
   },
   after:'The first pass can change both its answer and its decision to escalate. To distinguish those effects, record which passages changed and which questions switched routes.\nTake one case where the two retrievers disagree. Did either recover the fact the other missed? Inspecting that pair tells you more about how to improve retrieval than a small difference in the overall score.'
  },
  {
   heading:'Could the model have known the answer already?',
   ref:'Table 5 · MuSiQue without easy prior-knowledge cases',page:7,
   text:'A retrieval system can get credit even when its documents contributed nothing. The authors probe this by removing MuSiQue questions that the model could answer without the context. For Gemini, the sample shrinks from 200 to 133 questions. The remaining examples are a different mix.\nFirst compare full reading with routing on the whole set. Then reveal the scores for the restricted set. Finally look at how retrieval alone moves.',
   figure:{
    kind:'grid',label:'Gemini scores by question set',names:['Full read','Self-Route','RAG'],rows:['All 200','Kept 133'],
    frames:[[[40.22,40.66,null],[null,null,null]],[[40.22,40.66,null],[31.76,31.32,null]],[[40.22,40.66,26.56],[31.76,31.32,15.51]]],
    captions:['On all 200 questions, routing is 0.44 points above full reading.','On the remaining 133, routing is 0.44 below full reading. The small gap has reversed.','Retrieval alone falls from 26.56 to 15.51. The filtered questions are particularly difficult for the short pass.'],
    note:'The columns are scores on each subset. Subtracting them does not tell us how many individual answers changed.'
   },
   after:'Answering without a document might reflect general knowledge, memorization or luck. This check cannot identify the cause. It tests how strongly a reported comparison depends on questions the model could already solve.\nFor a further check, invent a fresh meeting with a different time, delivery date and vote. An answer that follows all three changes is more convincing than a correct guess about the original event.'
  }
 ]
}
