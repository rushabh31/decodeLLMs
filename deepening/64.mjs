export default {
  reading:{
    title:'Agent Memory: How to Build Agents That Learn and Remember',
    url:'https://www.letta.com/blog/agent-memory/',
    lesson:'Use the memory hierarchy illustration to locate current context, recall, and archival data. The tool trace here isolates when an archived result becomes visible to the model.'
  },
  sections:[
    {
      heading:'Resume the model after a memory tool returns',page:3,ref:'§2.2–2.4 · Figure 3',
      text:"A single user message can require several model inferences. In a toy question about hotel dates, the model first asks recall storage for the city. The returned city enters its context. A heartbeat request schedules immediate inference so the model can look up the hotel booking without waiting for another user turn. The same mechanism can give the model a chance to retry after a function error.\nCheck what changes between tool calls. The city name returned by the first search gives the next invocation a usable key. Without the extra inference step, a helper that merely prints the city would stop with partial information.",
      figure:{
        label:'Function event',min:1,max:4,step:1,value:2,h:245,
        alt:'A cursor advances across a short tool trace as the recall result and booking details enter view.',
        note:'Heartbeat requests schedule another inference. Retrieval and interpretation can still fail.',
        draw(v,g){
          const names=['Ask dates','Find city','Find stay','Reply'];
          const vals=['User turn','Bath','May 4–6','May 4–6'];
          let s=g.text(320,31,'One user question, several calls',25)
            +g.line(87,107,553,107,'#dbd4eb',6)+g.line(87,107,87+(v-1)*155,107,'#7657cc',6);
          names.forEach((n,i)=>{
            const x=87+155*i;
            s+=g.circle(x,107,i===v-1?14:8,i<v?'#7657cc':'#d5cbe9')+g.text(x,149,n,22);
            if(i<v)s+=g.tag(x,193,vals[i],i===v-1?'#c9eddf':'#ece7f8','#35556b',128,44,21);
          });
          return s;
        },
        readout(v){
          return ['The user asks when the trip takes place. This context lacks the trip record.','Recall returns Bath. A heartbeat continues without asking the user for another message.','The follow-up call uses Bath as a lookup key and retrieves May 4 to 6.','The reply uses the booking result now present in context.'][v-1];
        }
      },
      after:'A long-lived interaction depends on the order of these events. The second search has a usable query only after the first result enters context.'
    },
    {
      heading:'Account for tokens before and after a flush',page:3,ref:'§2.2 · Queue Manager',
      text:"Suppose this toy context has a budget of 100 tokens. System instructions and editable memory use 35. A message queue uses 30, then grows to 67. A warning lets the model identify an important preference before eviction. In the final snapshot a smaller queue and a short recursive summary together occupy 35 tokens. The archived messages remain searchable outside the counted prompt.\nUse the numbers under the strip because the strips themselves all take up the same width. Add the pieces to decide whether they fit. A growing queue can cross the budget even when the working facts and instructions stay exactly the same size.",
      figure:{
        label:'Context snapshot',kind:'shares',names:['Fixed','Working','Queue','Summary'],
        frames:[[20,15,30,0],[20,15,67,0],[20,15,25,10]],
        captions:['The starting prompt uses 65 tokens of the invented 100-token budget.','The queue reaches 67 tokens and the prompt would exceed the limit.','After eviction the working prompt uses 70 tokens including its new summary.'],
        note:'The strip normalizes each snapshot. Use the printed counts to compare totals against the fixed budget.'
      }
    },
    {
      heading:'Track how a nested lookup can fail',page:7,ref:'§3.2 · Figures 7–8',
      text:"The paper measures retrieval in records that map keys to values, where a value can name another key. Try an invented three-hop chain. A model that stops after the first valid lookup returns an intermediate address rather than the final value. Missing the second entry also prevents the third lookup even when that answer exists in storage.\nTry predicting how many tool results are still needed once K33 appears. The name indicates where to look next, while Teal is usable as the final output. Storing every key externally cannot help if the model stops at the first pointer.",
      figure:{
        label:'Lookup completed',kind:'tokens',names:['Start','K14','K33','Teal'],
        frames:[[2,1,0,0],[2,2,1,0],[2,2,2,4]],
        captions:['Lookup Start and use the result K14 as the next query.','The K14 record points to K33. This value is another key.','The K33 record returns Teal, the final value in the invented chain.'],
        note:'The retrieval benchmark checks whether the chain reaches the correct endpoint.'
      }
    },
    {
      heading:'Separate storage breadth from how much gets read',page:6,ref:'§3.2.1 · Figures 5–6',
      text:"MemGPT’s document task compares a context-limited baseline with an agent that can search external passages. Suppose an invented index contains ten text passages, two on the correct book, and one paragraph stating the exact date. Searching can bring a few promising passages into context. The answer gains support only if one available passage actually contains the date and the model reads it accurately.\nThe first two retrieved passages may still be useful because they tell the agent which book it has found. The answer needs a narrower clue. Keep track of the difference between recognizing the right subject and finding evidence for the precise question.",
      figure:{
        label:'Search stage',kind:'tiles',names:['Indexed','Selected','Answer clue'],
        frames:[[10,0,0],[10,2,0],[10,3,1]],
        captions:['Ten passages exist in the toy index, more than the current prompt should read.','A first search selects two passages about the right book without finding its date.','A more precise query retrieves one passage that directly names the date.'],
        note:'The system indexes more material than fits in the prompt. That benefit depends on the quality of individual searches.'
      }
    },
    {
      heading:'Compare exact-answer judgment with string overlap',page:5,ref:'§3.1.1 · Table 2',
      text:"The deep memory retrieval table reports both accuracy and ROUGE-L recall. A toy reference answer “the green garden gate” and model answer “the green garden wall” share three words in the expected order, yielding 0.75 token recall in this simplified example. The wall still identifies the wrong place. Both metrics can help distinguish reproducing phrasing from recovering the particular fact a question requests.\nImagine both candidate replies naming a green object by the garden. Their overlap can look similar, and only one identifies the gate. Treat the overlap score as information about shared wording and check the decisive answer separately.",
      figure:{
        label:'Response compared',kind:'tiles',names:['Matching','Correct fact'],
        frames:[[2,0],[3,0],[4,1]],
        captions:['A vague answer shares two tokens in order but gives the wrong object.','The mistaken wall reply preserves three words while changing the decisive noun.','The exact reference shares all four tokens and states the correct object.'],
        note:'The invented example illustrates ordered overlap and factual correctness as different signals. Table 2 gives the paper’s measured metrics.'
      }
    }
  ]
};
