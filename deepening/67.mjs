export default {
  reading:{
    title:'Workflows and agents — LangGraph',
    url:'https://docs.langchain.com/oss/python/langgraph/workflows-agents',
    lesson:'Compare the parallelization, routing, and orchestrator diagrams. All can contain several model calls, and the arrows show whether routing, predefined branches, or an LLM decides what tasks to run.'
  },
  sections:[
    {
      heading:'Use parallel workers for latency or for agreement',page:1,ref:'Workflow: Parallelization',
      text:"The article distinguishes sectioning from voting. For a room reservation request, independent reviewers might check date, headcount, and accessibility simultaneously. For a disputed date, several reviewers might instead work on the same question and vote. Move through an invented three-worker trace to compare the division of work, the slowest currently completed worker, and the differing results of two routing choices.\nIn the first stages the bars represent different checks, and each check must finish before combining the result. In the final state they represent several judgments about one value. Read the labels before comparing the two kinds of parallel work.",
      figure:{
        label:'Worker snapshot',min:1,max:4,step:1,value:2,h:255,
        alt:'Bars fill as independent workers finish. In the last view three result chips group under their voted date.',
        note:'Parallel calls can still raise total cost. The slowest required branch controls when the result can be combined.',
        draw(v,g){
          if(v===4){
            let s=g.text(320,36,'Same question, three readings',25);
            ['Tuesday','Tuesday','Thursday'].forEach((n,i)=>{
              const x=116+204*i;
              s+=g.tag(x,89,n,i<2?'#d5eee6':'#f6dec2','#34536b',160,50,23)
                +g.arrow(x,122,i<2?239:518,168,i<2?'#2c8d78':'#ba7430',3);
            });
            return s+g.tag(238,193,'2 votes','#b8e7d6','#146758',162,47,23)
              +g.tag(518,193,'1 vote','#f7dfc0','#804c17',161,47,23);
          }
          let s=g.text(320,36,'Independent checks in parallel',25);
          const now=[0,2,5][v-1];
          ['Date','Headcount','Access'].forEach((n,i)=>{
            const y=60+i*55, duration=[2,3,5][i], done=Math.min(now,duration);
            s+=g.text(143,y+30,n,23,'#202238',600,'end')+g.rect(165,y,340,44,'#ede8f5',8)
              +g.rect(165,y,68*done,44,done===duration?'#89cfbc':'#b99de8',8);
            if(done===duration)s+=g.text(547,y+30,'Done',22,'#146758');
          });
          return s;
        },
        readout(v){
          return ['Three independent work items start together.','The date check finishes at two seconds. The remaining checks continue.','All checks finish at five seconds. Sequentially they would have taken ten seconds.','Voting sends the same question to three workers. Tuesday wins two votes to one.'][v-1];
        }
      },
      after:'Sectioning divides the information needed for the result. Voting repeats a judgment. Agreement can be misleading when reviewers share the same evidence or failure mode.'
    },
    {
      heading:'Find when a cheap routing decision pays off',page:1,ref:'Workflow: Routing',
      text:"Routing sends cases to specialized follow-up instructions, tools, or models. Suppose a toy batch contains ten requests. A large path costs five credits per request and a small path costs one. Routing itself costs one credit per request. If six requests can safely take the small path, the combined cost is 36 credits, compared with 50 for the all-large path. The savings disappear if routing sends answers to unsuitable branches.\nThe routing charge is incurred for every request in the example. Sending only two requests to the cheap path saves eight credits on model choice and adds ten in classification, so it costs two credits more overall.",
      figure:{
        label:'Routing mix',kind:'bars',names:['Router','Small','Large'],
        frames:[[0,0,50],[10,2,40],[10,6,20]],
        captions:['Send all ten requests to the large path for 50 credits.','Routing two to the small path costs 52 credits after classification.','Routing six to the small path costs 36 credits when the branch choices are sound.'],
        note:'Costs are invented and omit retry, quality, and maintenance costs. A classifier needs its own evaluation.'
      }
    },
    {
      heading:'Decide when a failed check should stop a chain',page:1,ref:'Workflow: Prompt chaining',
      text:"Prompt chaining gives one model call’s output to the next. A program-controlled gate can reject an invalid intermediate result before any downstream action uses it. A toy receipt workflow must extract the amount, check that a currency is present, and write a record. If the extraction says only 30, recording the result could corrupt a report that combines amounts across currencies.\nThe missing field is a reason to stop rather than guess a currency. If the receipt has both USD and EUR amounts, even an extracted currency symbol needs to be tied to the amount recorded in the next step.",
      figure:{
        label:'Validation state',kind:'tokens',names:['Extract','Currency','Store'],
        frames:[[2,1,0],[2,3,0],[2,2,4]],
        captions:['The model extracts the amount 30. The currency check still needs evidence.','The required field is missing and the chain stops before storage.','Finding USD in the receipt lets validation pass and enables storage.'],
        note:'Choose a gate with a concrete condition. It should fail in a visible way that the surrounding program can handle.'
      }
    },
    {
      heading:'Choose a tool interface that prevents ambiguity',page:1,ref:'Appendix 2 · Prompt engineering your tools',
      text:"A tool needs input fields the model can supply reliably as its context changes. Anthropic describes a file-operations example where using absolute paths reduced errors after moving across directories. Here, an invented editing session begins in the project root and then switches to a reports folder. The same relative path refers to two different targets after the switch, while a root-qualified path still names the intended report.\nThe environment’s working directory can change between calls, while a path written earlier in the conversation stays the same string. One reason to specify full locations is that the model may otherwise act on a path whose meaning quietly changed.",
      figure:{
        label:'Path resolution',kind:'tokens',names:['Root','Change dir','Relative','Absolute'],
        frames:[[2,0,1,0],[2,2,3,0],[2,2,3,4]],
        captions:['A relative path appears to work while the process stays at the project root.','Changing folders makes that same path resolve against a different working location.','A root-qualified path reaches the intended file independent of the current folder.'],
        note:'The broader design principle is to pick arguments with predictable meaning and give the model testable examples.'
      }
    },
    {
      heading:'Budget for a route that may need human input',page:1,ref:'Agents · Working with human input and stopping conditions',
      text:"An agent can choose its own steps while a program limits the time or actions. In an invented event-booking task it can inspect three venue listings, but its final choice depends on whether the guest needs step-free entry. The agent can gather comparable facts and pause when the missing preference would change the booking. A working limit bounds the cost of any later search.\nCompare the inventory of information with the action gate. It is possible to have every public fact about the venues and still lack the private constraint that decides between them. Asking for that constraint is part of finishing the task correctly.",
      figure:{
        label:'Decision readiness',kind:'tiles',names:['Listings','Needs known','Book action'],
        frames:[[1,0,0],[3,0,0],[3,1,1]],
        captions:['One listing gives a starting point for the comparison.','Three listings are available, but the accessibility choice still needs a user answer.','The user confirms step-free entry and the workflow can act on the matching venue.'],
        note:'Use the pause to request the decisive input. Continuing to search cannot discover a private user preference on its own.'
      }
    }
  ]
};
