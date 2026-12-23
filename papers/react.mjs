export default {
  id:'react',title:'ReAct: Synergizing Reasoning and Acting in Language Models',authors:'Shunyu Yao et al.',year:2022,source:'https://arxiv.org/abs/2210.03629v3',
  intro:"A museum page gives us Port Vale. It takes a second lookup to find the river. ReAct lets a writing program use the result of the first action when deciding what to ask for next.",
  sections:[
    {
      heading:"At what point can the model name the river?",
      text:"Ask which river runs through the town of the invented Kite Museum. Search the museum and read that it is in Port Vale. Call that returned information an **observation**. It gives us a new search term, Port Vale. A second search brings back “Lark River.” Only then do we have both parts of the answer. **ReAct** makes room for a short written plan, an action and the observation it returns, so another step can use the new information.",
      figure:{alt:'Toy museum question moves from the first search to a city clue, then to a second search and a river answer.',label:'Search progress',min:1,max:3,step:1,value:2,h:246,note:"The museum is made up for this lesson. Follow its name to a town, then follow the town to a river. The paper has similar searches on Wikipedia in Figure 1.",readout:v=>['Start by finding the Kite Museum','The first reply supplies Port Vale','The second reply supplies Lark River'][v-1],draw:(v,g)=>{
        const {text,tag,flow}=g;
        let svg=text(320,29,'Find the river by first finding the city',25)+tag(107,118,'Kite Museum','#dceaff','#235cb4',167,48,23)+tag(320,118,v>=2?'Port Vale':'? ',v>=2?'#c8f2e6':'#f0edf7',v>=2?'#00796e':'#61667a',164,48,23)+tag(529,118,v===3?'Lark River':'? ',v===3?'#c8f2e6':'#f0edf7',v===3?'#00796e':'#61667a',165,48,23);
        svg+=flow(195,118,231,118,'#6141c8');if(v>=2)svg+=flow(405,118,439,118,'#6141c8');
        return svg+text(107,175,'Search target',21)+text(320,175,'City clue',21)+text(529,175,'River clue',21)+text(320,229,'Each observation can guide a new action',22,'#61667a');
      }}
    },
    {
      heading:"Which message runs a tool call?",
      text:"Writing “I should find Port Vale” is a plan. Sending the action search[Port Vale] asks a separate program to fetch a page. In the paper’s search interface, a result gives the first five sentences or a list of similar names if the page is missing. The action lookup[text] finds another matching sentence, and finish[answer] ends the task. A line that looks like a plan cannot fetch anything on its own.",
      figure:{alt:'Different actions retrieve a page, locate a sentence within it, or finish the toy task.',label:'Wikipedia action',min:1,max:3,step:1,value:1,h:221,note:"Illustrative action syntax from §3.1 with invented Wikipedia replies.",readout:v=>['Search opens the Port Vale page','Lookup scans the open page for river','Finish returns the proposed answer'][v-1],draw:(v,g)=>{
        const {text,tag,flow,rect}=g;const [cmd,result]=[['search[Port Vale]','Port Vale is a city.'],['lookup[river]','The Lark River runs through it.'],['finish[Lark River]','Task complete.']][v-1];
        let svg=tag(320,39,cmd,'#e6ddff','#6141c8',v===3?306:251,46,25)+flow(320,69,320,106)+rect(49,117,542,58,v===3?'#c8f2e6':'#dceaff',10)+text(320,154,result,24,v===3?'#00796e':'#235cb4');
        return svg+text(320,213,v===3?'Final answer':'Environment response',22,'#61667a');
      }}
    },
    {
      heading:"What belongs in the next prefix?",
      text:"After the result “Port Vale,” the model can write a note that the city is known and the river remains to be found. That note joins the original question and previous actions and observations. The next prediction can use it to choose the city lookup. The note does not make a tool call by itself. The paper’s demonstrations use human-written action and planning traces.",
      figure:{alt:'In a ReAct turn the history goes through thought, action and outside observation, each of which may enter the prefix.',label:'What just entered the history?',min:1,max:3,step:1,value:2,h:224,note:"Invented history. The observation comes from the external tool and the note comes from the model.",readout:v=>['Thought · write the new subgoal','Action · ask about Port Vale','Observation · now the river name enters the context'][v-1],draw:(v,g)=>{
        const {text,tag,flow}=g; const xs=[109,320,530], names=['Thought','Action','Observation'], values=['Find the river','Search Port Vale','Lark River']; let svg=text(320,31,'One round after finding the city',25);
        for(let i=0;i<3;i++){const x=xs[i],active=i<v;svg+=tag(x,105,names[i],active?(i===2?'#dceaff':'#e6ddff'):'#f0edf7',active?(i===2?'#235cb4':'#6141c8'):'#61667a',175,46,23);svg+=text(x,158,active?values[i]:'Waiting',21);if(i+1<v)svg+=flow(x+89,105,x+116,105);}
        return svg+text(320,213,'The history grows with each completed step',22,'#61667a');
      }},
      aside:{title:'What counts as an action?',formula:'Expanded action space = external commands ∪ language thoughts',body:"The paper alternates notes and actions in the knowledge examples. In interactive decision tasks it adds notes when useful rather than at every turn.",ref:'§2'}
    },
    {
      heading:"What is the next step after a missed page?",
      text:"Suppose a search for the Kite Museum returns related titles. Try a narrower query or a museum index. Check that any new result names the intended museum before treating its city as reliable. Keeping a record of the failed query can help the model avoid sending it again.\nA reformulated query can expose useful information, but some traces repeat the same unhelpful search. A set of returned words still has to be checked for relevance.",
      figure:{alt:'A failed search can loop back to the same query or reroute through a different proposed title.',label:'Follow-up after a miss',min:1,max:2,step:1,value:2,h:215,note:"Invented recovery route. The paper records both successful reformulation and repeated searches.",readout:v=>v===1?'Repeating the exact search gains no evidence':'Using a different title can open a new source',draw:(v,g)=>{
        const {text,tag,flow,path}=g;let svg=tag(151,56,'No exact match','#ffdeeb','#ba3863',226,45,23);
        if(v===1)svg+=path('M151 83 v47 h186 v-74 h-69','#ba3863',3)+text(450,116,'Same query again',23,'#ba3863');
        else svg+=flow(273,56,344,56)+tag(482,56,'Try another title','#e6ddff','#6141c8',239,45,23)+flow(482,84,482,120)+tag(482,159,'New source','#c8f2e6','#00796e',207,44,23);
        return svg;
      }}
    },
    {
      heading:"Did the tool help both tests?",
      text:"On HotpotQA, PaLM-540B with ReAct reaches 27.4% exact match, the share of answers matching the key after standard formatting, and chain-of-thought prompting reaches 29.4%. On FEVER, ReAct scores 60.9% and chain of thought 56.3% accuracy. The first test checks normalized reference answers. The second evaluates whether a statement is supported, refuted or has insufficient evidence. The best prompting combinations in Table 1 marry retrieval with reasoning and multiple sampled traces.",
      figure:{alt:'A comparison shows a lower exact-match score on HotpotQA for ReAct alone and a higher FEVER accuracy score.',label:'Benchmark',min:1,max:2,step:1,value:1,h:231,note:"Reported PaLM-540B results from Table 1. The benchmark-specific metrics measure distinct tasks.",readout:v=>v===1?'HotpotQA exact match · ReAct 27.4%, CoT 29.4%':'FEVER label accuracy · ReAct 60.9%, CoT 56.3%',draw:(v,g)=>{
        const {text,rect}=g;const [name,a,b]=v===1?['HotpotQA · exact match',27.4,29.4]:['FEVER · label accuracy',60.9,56.3];let svg=text(320,32,name,25);
        for(const [i,[label,n,ink]] of [['ReAct',a,'#6141c8'],['Chain of thought',b,'#235cb4']].entries()){const y=60+i*62;svg+=text(23,y+22,label,22,ink,650,'start')+rect(227,y,307,25,'#f0edf7',7)+rect(227,y,3.07*n,25,ink,7)+text(589,y+21,`${n}%`,23,ink);}
        return svg;
      }},
      after:"The paper also tests simulated household and shopping environments where some actions change state. There, a useful observation needs to help complete a longer task, as well as guide a factual answer."
    }
  ],
  takeaway:"ReAct lets the program pause and look something up. The result goes into the notes it can read to decide what to search next or what answer to give.",
  check:{question:"The museum page establishes Port Vale, but the city page is missing. Which part should the model carry forward, and what should it say if alternate searches also fail?",answer:"Carry Port Vale as the observed location and seek another relevant source for the river. If none verifies the river, report the established city and the unresolved river rather than presenting a completion as retrieved evidence."}
};
