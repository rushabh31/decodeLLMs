export default {
  id:'react',title:'ReAct: Synergizing Reasoning and Acting in Language Models',authors:'Shunyu Yao et al.',year:2022,source:'https://arxiv.org/abs/2210.03629v3',
  intro:'Which river runs through the city that hosts the Kite Museum? Suppose its page tells you the city but leaves out the river. How can a model turn that first clue into a second search?',
  sections:[
    {
      heading:'Let one result decide the next search',
      text:'Our fictional museum is in Port Vale. Its page gives the city and the city’s page names the Lark River. A **ReAct** prompt demonstrates how to write a short thought, take an action, and continue after seeing an observation. Here a thought helps the model plan to find the city. A search requests the museum page. The observation gives a new clue, “Port Vale,” which becomes the next search target.\nA model can then answer from the river named in the second observation. We will trace where each part of that answer enters the conversation.\nThis is a **multi-hop question**. The first document supplies an intermediate fact, and that fact tells you which second document to consult. Move through the stages and note when the model first has enough evidence to name the river. At the first result, it can name the city but the answer still needs a second source.',
      figure:{alt:'Toy museum question moves from the first search to a city clue, then to a second search and a river answer.',label:'Search progress',min:1,max:3,step:1,value:2,h:246,note:'Invented museum, city and river. This is a simplified two-hop lookup modeled on the setup in Figure 1.',readout:v=>['Start by finding the Kite Museum','The first reply supplies Port Vale','The second reply supplies Lark River'][v-1],draw:(v,g)=>{
        const {text,tag,flow}=g;
        let svg=text(320,29,'Find the river by first finding the city',25)+tag(107,118,'Kite Museum','#dceaff','#235cb4',167,48,23)+tag(320,118,v>=2?'Port Vale':'? ',v>=2?'#c8f2e6':'#f0edf7',v>=2?'#00796e':'#61667a',164,48,23)+tag(529,118,v===3?'Lark River':'? ',v===3?'#c8f2e6':'#f0edf7',v===3?'#00796e':'#61667a',165,48,23);
        svg+=flow(195,118,231,118,'#6141c8');if(v>=2)svg+=flow(405,118,439,118,'#6141c8');
        return svg+text(107,175,'Search target',21)+text(320,175,'City clue',21)+text(529,175,'River clue',21)+text(320,229,'Each observation can guide a new action',22,'#61667a');
      }}
    },
    {
      heading:'Tell the environment which action to take',
      text:'The paper gives the model a small Wikipedia interface. `search[entity]` requests the first five sentences from a named page, or returns similar entities if the page is absent. `lookup[text]` requests the next sentence containing those words on the current page. `finish[answer]` ends the task. The environment, a program outside the model, runs the action and returns an observation.\nA search message is a request for data. The reply is a separate piece of text added to the model’s prefix. The model never has to invent what the tool just returned.\nAn action has a format the Wikipedia interface can recognize. For instance, a correctly formatted search for the museum asks the tool to retrieve a page. A sentence that merely promises to search does not run the lookup. The interface returns a bounded excerpt, so the next choice depends on what appears in that text.',
      figure:{alt:'Different actions retrieve a page, locate a sentence within it, or finish the toy task.',label:'Wikipedia action',min:1,max:3,step:1,value:1,h:221,note:'Commands illustrate the kinds of interface calls in Section 3.1. Replies are invented.',readout:v=>['Search opens the Port Vale page','Lookup scans the open page for river','Finish returns the proposed answer'][v-1],draw:(v,g)=>{
        const {text,tag,flow,rect}=g;const [cmd,result]=[['search[Port Vale]','Port Vale is a city.'],['lookup[river]','The Lark River runs through it.'],['finish[Lark River]','Task complete.']][v-1];
        let svg=tag(320,39,cmd,'#e6ddff','#6141c8',v===3?306:251,46,25)+flow(320,69,320,106)+rect(49,117,542,58,v===3?'#c8f2e6':'#dceaff',10)+text(320,154,result,24,v===3?'#00796e':'#235cb4');
        return svg+text(320,213,v===3?'Final answer':'Environment response',22,'#61667a');
      }}
    },
    {
      heading:'Use a thought to update the plan',
      text:'A thought is text that joins the history without calling the environment. After seeing “Kite Museum, Port Vale,” the model can write “I have the city. Now I need its river.” That note can carry the goal into its next action. The next prediction sees the original question, the note, and all earlier actions and observations. In the paper, the few-shot examples supplied these patterns using human-written traces.\nThe note “I have the city” is useful because it preserves progress. The model does not need to look up the museum again just to remember where it is. A short plan also ties the next command to the pending part of the question. The observation supplied the city and the model supplied the plan.',
      figure:{alt:'In a ReAct turn the history goes through thought, action and outside observation, each of which may enter the prefix.',label:'What just entered the history?',min:1,max:3,step:1,value:2,h:224,note:'The external action produces the observation. The previous thought does not query the source by itself.',readout:v=>['Thought · write the new subgoal','Action · ask about Port Vale','Observation · now the river name enters the context'][v-1],draw:(v,g)=>{
        const {text,tag,flow}=g; const xs=[109,320,530], names=['Thought','Action','Observation'], values=['Find the river','Search Port Vale','Lark River']; let svg=text(320,31,'One round after finding the city',25);
        for(let i=0;i<3;i++){const x=xs[i],active=i<v;svg+=tag(x,105,names[i],active?(i===2?'#dceaff':'#e6ddff'):'#f0edf7',active?(i===2?'#235cb4':'#6141c8'):'#61667a',175,46,23);svg+=text(x,158,active?values[i]:'Waiting',21);if(i+1<v)svg+=flow(x+89,105,x+116,105);}
        return svg+text(320,213,'The history grows with each completed step',22,'#61667a');
      }},
      aside:{title:'What counts as an action?',formula:'Expanded action space = external commands ∪ language thoughts',body:'An external command can change the state or return text. A thought only changes the model’s context. In the paper’s question-answering setup, examples alternate thought and action. In interactive decision tasks, thoughts are included only when useful.',ref:'§2'}
    },
    {
      heading:'Recover if a lookup gives you no clue',
      text:'Suppose “Kite Museum” returns no matching page. The model can inspect suggested titles, try a different query, then carry on from the result. A note like “Try the city’s museum index” can help it avoid repeating an unsuccessful action. It can also make the same wrong query again. ReAct provides a way to respond to feedback. It does not independently check that an observation is reliable or sufficient.\nUse the missing-page response to choose the next search. It might name related pages or reveal that the query was too broad. A new observation can unblock the search, but the model should still verify that a result refers to the specific museum.',
      figure:{alt:'A failed search can loop back to the same query or reroute through a different proposed title.',label:'Follow-up after a miss',min:1,max:2,step:1,value:2,h:215,note:'Toy recovery path. The paper discusses repeated search steps as a failure mode and gives an example of successful reformulation.',readout:v=>v===1?'Repeating the exact search gains no evidence':'Using a different title can open a new source',draw:(v,g)=>{
        const {text,tag,flow,path}=g;let svg=tag(151,56,'No exact match','#ffdeeb','#ba3863',226,45,23);
        if(v===1)svg+=path('M151 83 v47 h186 v-74 h-69','#ba3863',3)+text(450,116,'Same query again',23,'#ba3863');
        else svg+=flow(273,56,344,56)+tag(482,56,'Try another title','#e6ddff','#6141c8',239,45,23)+flow(482,84,482,120)+tag(482,159,'New source','#c8f2e6','#00796e',207,44,23);
        return svg;
      }}
    },
    {
      heading:'Does retrieval help every benchmark?',
      text:'On HotpotQA, ReAct alone reached 27.4% exact match and a chain-of-thought prompt reached 29.4%. On FEVER verification, ReAct scored 60.9% accuracy versus 56.3% for chain of thought. The best reported prompting runs combined retrieval and a strategy that samples several reasoning traces and takes the prevailing answer. This let one method cover some failures of the other.\nHotpotQA asks for a short answer that matches a reference after normalization. FEVER asks whether a factual claim is supported, refuted or cannot be decided from the available evidence. Retrieval can help verification even when the text it finds is too limited or distracting for some multi-step questions, so these two scores can move in different directions.',
      figure:{alt:'A comparison shows a lower exact-match score on HotpotQA for ReAct alone and a higher FEVER accuracy score.',label:'Benchmark',min:1,max:2,step:1,value:1,h:231,note:'Table 1 reports PaLM-540B prompting. Exact match and verification accuracy are different evaluation metrics.',readout:v=>v===1?'HotpotQA exact match · ReAct 27.4%, CoT 29.4%':'FEVER label accuracy · ReAct 60.9%, CoT 56.3%',draw:(v,g)=>{
        const {text,rect}=g;const [name,a,b]=v===1?['HotpotQA · exact match',27.4,29.4]:['FEVER · label accuracy',60.9,56.3];let svg=text(320,32,name,25);
        for(const [i,[label,n,ink]] of [['ReAct',a,'#6141c8'],['Chain of thought',b,'#235cb4']].entries()){const y=60+i*62;svg+=text(23,y+22,label,22,ink,650,'start')+rect(227,y,307,25,'#f0edf7',7)+rect(227,y,3.07*n,25,ink,7)+text(589,y+21,`${n}%`,23,ink);}
        return svg;
      }},
      after:'The authors also tested a simulated household and shopping site. Actions there changed the environment as well as returning text. Across these studies, useful search and useful reasoning were both still sources of failure.'
    }
  ],
  takeaway:'ReAct uses new observations to guide the next action while keeping the goal and the evidence in the same history.',
  check:{question:'The museum page gives Port Vale, but the city page is missing. Should the model state a river from its guess or return to the search?',answer:'It should distinguish the observed city from the unknown river. A new query or a related page may establish the river. An unsupported guess is not an observation, even if it later matches the answer.\nWrite down which part is established and which remains uncertain. The museum location can still steer a search for Port Vale landmarks or a different page about the city. If usable evidence for the river remains unavailable, report the city and say the river is unverified.'}
};
