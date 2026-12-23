export default {
  reading:{
    title:'Agent Memory: How to Build Agents That Learn and Remember',
    url:'https://www.letta.com/blog/agent-memory/',
    lesson:'Use the memory hierarchy illustration to locate current context, recall, and archival data. The tool trace here isolates when an archived result becomes visible to the model.'
  },
  sections:[
    {
      heading:'Resume the model after a memory tool returns',page:3,ref:'§2.2–2.4 · Figure 3',
      text:"A user asks for a booking date. Recall first returns the city, which supplies a key to find the hotel reservation. The generator requests a heartbeat for follow-up inference after the first result is appended, so the assistant can use that key in a second lookup.",
      figure:{
        label:'Function event',min:1,max:4,step:1,value:2,h:245,
        alt:'A cursor advances across a short tool trace as the recall result and booking details enter view.',
        note:"The hotel lookup is invented. The heartbeat refers to a request for follow-up inference.",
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
      after:"A returned city advances the task but is not yet the requested date. The heartbeat only gives a chance to continue; the model must still interpret the tool output and choose an appropriate action."
    },
    {
      heading:'Account for tokens before and after a flush',page:3,ref:'§2.2 · Queue Manager',
      text:"Instructions use 20 tokens and working context 15. The queue grows from 30 tokens to 67, taking the total from 65 to 102 against a 100-token toy budget. The final state has a 25-token queue and 10-token summary. Those two plus the initial 35 give 70 tokens.\n\nLook at the counts rather than total strip width. The strip shows relative composition and need not reveal whether the full token sum fits the budget.",
      figure:{
        label:'Context snapshot',kind:'shares',names:['Fixed','Working','Queue','Summary'],
        frames:[[20,15,30,0],[20,15,67,0],[20,15,25,10]],
        "captions": [
          "The first snapshot fits 65 tokens.",
          "Queue growth takes the total to 102, above budget.",
          "The final 25-token queue plus summary takes the total to 70."
        ],
        note:"Each row normalizes its visible pieces. The original messages can remain in recall after a flush."
      }
    },
    {
      heading:'Track how a nested lookup can fail',page:7,ref:'§3.2 · Figures 7–8',
      text:"An invented three-hop record chain maps one key to the next. K33 is another lookup address. Teal is the final value. Returning the first successful lookup as an answer can end early even though the full record is present externally.\n\nEach pointer becomes input for the next action. A broken intermediate result or a decision to stop can prevent reaching the endpoint independently of storage capacity.",
      figure:{
        label:'Lookup completed',kind:'tokens',names:['Start','K14','K33','Teal'],
        frames:[[2,1,0,0],[2,2,1,0],[2,2,2,4]],
        "captions": [
          "Look up the first key.",
          "Use its returned pointer for another call.",
          "Stop when the returned record supplies Teal."
        ],
        note:"The chain is fictional. The reported task evaluates reaching the target value."
      }
    },
    {
      heading:'Separate storage breadth from how much gets read',page:6,ref:'§3.2.1 · Figures 5–6',
      text:"The external index in the toy contains ten passages. The first search returns two about the correct book yet none with the exact date. A later search returns one more and brings in the date-bearing paragraph.\n\nHaving a large archive makes the answer accessible in principle. Accuracy requires finding the specific record and reading it correctly after retrieval.",
      figure:{
        label:'Search stage',kind:'tiles',names:['Indexed','Selected','Answer clue'],
        frames:[[10,0,0],[10,2,0],[10,3,1]],
        "captions": [
          "Ten passages are stored while none has yet reached the context.",
          "Two results identify the subject without supplying the date.",
          "A later result gives direct evidence for the date."
        ],
        note:"The three counts illustrate inventory, fetched set and genuinely answering evidence."
      }
    },
    {
      heading:'Compare exact-answer judgment with string overlap',page:5,ref:'§3.1.1 · Table 2',
      text:"The model says “the green garden wall” when the reference is “the green garden gate.” Three ordered words match out of four, producing toy ROUGE-L recall of 0.75 under word tokenization. The asserted location is wrong.\n\nAccuracy can detect the decisive word even if overlap remains high. Reporting both helps distinguish recovering the fact from echoing much of its phrasing.",
      figure:{
        label:'Response compared',kind:'tiles',names:['Matching','Correct fact'],
        frames:[[2,0],[3,0],[4,1]],
        "captions": [
          "Two words of overlap still fail the factual match.",
          "Three common words give more overlap without recovering the location.",
          "The exact target restores the decisive word and passes the answer check."
        ],
        note:"These responses illustrate overlap rather than reproducing Table 2 instances."
      }
    }
  ]
};
