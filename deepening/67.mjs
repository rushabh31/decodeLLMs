export default {
  reading:{
    title:'Workflows and agents — LangGraph',
    url:'https://docs.langchain.com/oss/python/langgraph/workflows-agents',
    lesson:'Compare the parallelization, routing, and orchestrator diagrams. All can contain several model calls, and the arrows show whether routing, predefined branches, or an LLM decides what tasks to run.'
  },
  sections:[
    {
      heading:'Use parallel workers for latency or for agreement',page:1,ref:'Workflow: Parallelization',
      text:"Assign three workers to independently check date, headcount and accessibility. They produce different facts for one reservation decision. If you instead ask each worker for the same uncertain date, combine votes to estimate which date is most likely.",
      figure:{
        label:'Worker snapshot',min:1,max:4,step:1,value:2,h:255,
        alt:'Bars fill as independent workers finish. In the last view three result chips group under their voted date.',
        note:"The workers and times are invented to show two parallelization patterns.",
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
      after:"Parallel sections can reduce latency, with combined readiness set by the slowest needed result. Voting spends resources on redundant judgments of one item."
    },
    {
      heading:'Find when a cheap routing decision pays off',page:1,ref:'Workflow: Routing',
      text:"Ten requests cost 50 credits on an all-large path at five credits each. Routing costs ten credits. With two small-path requests, the total is 10 + 2 + 40 = 52. With six small, it is 10 + 6 + 20 = 36.\n\nThe economics only work if the cheaper branch still serves the routed tasks. A false assignment can erase savings through errors or repeated work.",
      figure:{
        label:'Routing mix',kind:'bars',names:['Router','Small','Large'],
        frames:[[0,0,50],[10,2,40],[10,6,20]],
        "captions": [
          "The all-large path costs 50 credits.",
          "Two cheap assignments plus routing cost 52 credits.",
          "Six cheap assignments reduce the total to 36."
        ],
        note:"Costs and task counts are invented."
      }
    },
    {
      heading:'Decide when a failed check should stop a chain',page:1,ref:'Workflow: Prompt chaining',
      text:"A receipt chain extracts amount, checks currency and stores the result. A parsed value of 30 with no currency should stop at the gate. If the receipt says 30 euros, the program can continue with both fields bound together.\n\nThe check uses a requirement known before running the workflow. It prevents an incomplete extraction from growing into inconsistent stored data.",
      figure:{
        label:'Validation state',kind:'tokens',names:['Extract','Currency','Store'],
        frames:[[2,1,0],[2,3,0],[2,2,4]],
        "captions": [
          "Extract an amount from the receipt.",
          "Stop when the currency field is missing.",
          "Save only once both amount and currency pass validation."
        ],
        note:"The receipt records place a validation gate before the save action."
      }
    },
    {
      heading:'Choose a tool interface that prevents ambiguity',page:1,ref:'Appendix 2 · Prompt engineering your tools',
      text:"An editing tool starts at the project root and moves into reports. A relative path can now identify a different file even though the input string stayed fixed. The article’s example uses an absolute path to keep the target unambiguous across tool calls.\n\nThe choice of argument shape can prevent errors stemming from state changes. Clear descriptions also help the model predict how the same argument will be interpreted later.",
      figure:{
        label:'Path resolution',kind:'tokens',names:['Root','Change dir','Relative','Absolute'],
        frames:[[2,0,1,0],[2,2,3,0],[2,2,3,4]],
        "captions": [
          "Start with an intended file relative to the root.",
          "Change the working directory and the path resolves elsewhere.",
          "Use an absolute path to preserve the intended target."
        ],
        note:"The folder names illustrate the paper’s tool design example."
      }
    },
    {
      heading:'Budget for a route that may need human input',page:1,ref:'Agents · Working with human input and stopping conditions',
      text:"A venue request lacks an accessibility requirement. The model can read three listings and prepare comparable options. It must ask whether step-free access is required before committing if the answer could change the booking.\n\nA stopping condition can allow evidence gathering without forcing an irreversible decision. Additional public listings cannot substitute for the user’s private constraint.",
      figure:{
        label:'Decision readiness',kind:'tiles',names:['Listings','Needs known','Book action'],
        frames:[[1,0,0],[3,0,0],[3,1,1]],
        "captions": [
          "Inspect the first listing.",
          "Compare all three but keep the booking on hold.",
          "Once the preference is known, evaluate the booking gate."
        ],
        note:"The counts are invented. The article asks for checkpoints and bounded agent action."
      }
    }
  ]
};
