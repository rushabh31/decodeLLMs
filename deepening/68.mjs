export default {
  reading:{
    title:'Generative Agents · Smallville simulation and replays',
    url:'https://github.com/joonspk-research/generative_agents',
    lesson:'Look at the Smallville map and its character replays. Compare locations visible to the viewer with the smaller hierarchy of surroundings available to one simulated resident.'
  },
  sections:[
    {
      heading:'Turn a written intention into a place on the map',page:12,ref:'§5.1 · Environment tree; Figure 2 on sheet 5',
      text:"The model produces an intention in language, but the world engine needs a concrete location. An agent represents known areas as a containment tree. It chooses a branch, then a subarea, and repeats the choice down to a leaf. In this invented version, a plan to make tea moves from house to kitchen to kettle before ordinary game pathfinding supplies the movement.\nAt each depth the scene narrows the question. “Where should I go?” becomes “which place in the house?” Once the kettle is selected, the game can move the character along a route without asking the model to name every intermediate square.",
      figure:{
        label:'Location depth',min:1,max:4,step:1,value:2,h:259,
        alt:'The highlighted route descends from town to house to kitchen and kettle while alternatives stay visible.',
        note:'The agent’s known locations are only a subset of the simulator’s full map.',
        draw(v,g){
          const x=[320,199,451,140,270,140],y=[41,103,103,163,163,223];
          const name=['Town','House','Café','Kitchen','Porch','Kettle'];
          const edges=[[0,1],[0,2],[1,3],[1,4],[3,5]], levels=[1,2,9,3,9,4];
          let s='';
          edges.forEach(([a,b])=>{
            const on=v>=levels[b];
            s+=g.arrow(x[a],y[a]+20,x[b],y[b]-22,on?'#278f7b':'#c9c0dc',on?4:2);
          });
          name.forEach((n,i)=>s+=g.tag(x[i],y[i],n,v>=levels[i]?'#c5eadf':'#ede6f8',v>=levels[i]?'#146758':'#57466f',118,41,22));
          return s;
        },
        readout(v){
          return ['At the town root, the agent compares the known house and café.','The chosen house contains a kitchen and a porch.','The kitchen is suitable for making tea and contains the remembered kettle.','The kettle is the chosen leaf. The engine plans a route to that location.'][v-1];
        }
      },
      after:'A previously visited space can be remembered with stale object state. Returning to that area allows new observations to update the stored tree.'
    },
    {
      heading:'Decide whether enough salient events have accumulated',page:10,ref:'§4.2 · Reflection',
      text:"The authors trigger reflection when the sum of importance scores for the latest experiences exceeds 150. In this toy fragment, the accumulated total begins at 139. Hearing about a bake sale is rated 5, bringing it to 144. Meeting its organizer is rated 8, bringing it to 152. Both scores are invented; the threshold is reported. The newer event crosses the threshold together with the earlier history.\nMark the moment the example goes above 150 and distinguish it from the rating of one event. The organizer event contributes eight points, and it can trigger a reflection now because the earlier accumulated entries have already supplied 144.",
      figure:{
        label:'Importance accumulated',kind:'trace',names:['Before','Sale','Meet'],
        frames:[[139,null,null],[139,144,null],[139,144,152]],
        captions:['Earlier events have already accumulated 139 importance points.','The bake sale adds five, which keeps the total below 150.','Meeting the organizer adds eight and crosses the reflection threshold.'],
        note:'Retrieval still decides which memories are relevant to the chosen reflection question.'
      }
    },
    {
      heading:'Keep sources for a higher-level reflection',page:10,ref:'§4.2 · Figure 7',
      text:"A reflection is stored like a memory, with pointers to the records the model cited. Imagine a resident brings a spare kettle on Monday and collects tea orders on Tuesday. A model infers that the resident helps prepare gatherings. The next reflection may use this inference plus a new observation. If the early claim was mistaken, tracing its backing records can help a reader see where the mistake entered.\nThe later act is a new observation. It can be combined with the earlier reflection to form an even broader claim. Follow the references backward if you want to distinguish something the resident saw from something the model inferred.",
      figure:{
        label:'Evidence trail',kind:'tokens',names:['Kettle','Orders','Helps','Later act'],
        frames:[[2,2,0,0],[2,2,4,0],[1,1,2,4]],
        captions:['Two observed events enter the resident’s evolving memory stream.','The first reflection cites the events and proposes a broader tendency.','A later observation can combine with that inference to support a higher-level reflection.'],
        note:'Citations expose the chain of inputs used to form a reflection, while their presence alone does not establish that the inference follows.'
      }
    },
    {
      heading:'Revise the day from a local interruption',page:11,ref:'§4.3 · Planning and Reacting',
      text:"A broad daily plan is recursively expanded into hourly and roughly five-to-fifteen-minute actions. Suppose the resident plans an afternoon music practice, with the first interval devoted to setting up. A visitor arrives just before practice begins. The agent can react and revise the remaining schedule while leaving the morning history in place. This gives an interruption consequences beyond a single improvised reply.\nThe interruption changes a part of the schedule that has not happened yet. The morning remains available as history. If the visitor is irrelevant to the music activity, the character could instead keep the planned setup and avoid a needless schedule change.",
      figure:{
        label:'Schedule state',kind:'tokens',names:['Morning','Music','Set up','Visitor','Replan'],
        frames:[[2,1,0,0,0],[2,2,1,4,0],[2,2,3,2,4]],
        captions:['The broad plan places music practice in the afternoon.','The music block specifies setup, then the environment introduces a visitor.','Setup moves to a later slot while the new plan includes talking with the visitor.'],
        note:'The model can also continue an existing action when an observation does not warrant a reaction.'
      }
    },
    {
      heading:'Interpret ranked believability judgments',page:14,ref:'§6.5.1 · Figure 8',
      text:"The paper compares architecture variants by asking evaluators to rank answers from agents with access to different memory and planning capabilities. An invented panel puts a full agent above a memory-only variant when it recalls a party invitation and chooses a feasible plan. Another panel could favor the variant with the clearer short answer. Rankings provide relative preference evidence for the selected questions, and each interview samples only part of the unfolding simulation.\nA ranking tells you which answer a group preferred on that comparison. It does not supply the size of the difference in everyday terms. A judge can like a well-supported plan in one case and prefer a plainly stated fact in the next.",
      figure:{
        label:'Panel cards read',kind:'tiles',names:['Full agent','Memory only','Other'],
        frames:[[1,0,0],[2,0,0],[2,1,0]],
        captions:['The first toy panel prefers the full agent’s supported plan.','The second also prefers the full agent when the answer uses a remembered event.','The third prefers the memory-only reply for a short factual question.'],
        note:'Illustrative votes explain what preference captures. Figure 8 reports aggregate comparative rankings with uncertainty.'
      }
    }
  ]
};
