export default {
  reading:{
    title:'Generative Agents · Smallville simulation and replays',
    url:'https://github.com/joonspk-research/generative_agents',
    lesson:'Look at the Smallville map and its character replays. Compare locations visible to the viewer with the smaller hierarchy of surroundings available to one simulated resident.'
  },
  sections:[
    {
      heading:'Turn a written intention into a place on the map',page:12,ref:'§5.1 · Environment tree; Figure 2 on sheet 5',
      text:"The character plans to make tea. An environment tree represents a house with rooms and objects. Choose the house, then kitchen, then kettle; the simulator can navigate to the selected object.",
      figure:{
        label:'Location depth',min:1,max:4,step:1,value:2,h:259,
        alt:'The highlighted route descends from town to house to kitchen and kettle while alternatives stay visible.',
        note:"The house, kitchen and kettle form an invented example of hierarchical location selection.",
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
      after:"The language model supplies a target at a useful level of description. Game pathfinding handles intermediate movement rather than requiring another language prompt for each location on the way."
    },
    {
      heading:'Decide whether enough salient events have accumulated',page:10,ref:'§4.2 · Reflection',
      text:"The current importance sum is 139. Hearing about a bake sale adds 5 to reach 144. Meeting the organizer adds 8 to reach 152. The reported reflection trigger takes effect when the accumulated sum exceeds 150.\n\nThe newer event did not score 150 by itself. Its impact comes because previous events already nearly met the reflection threshold.",
      figure:{
        label:'Importance accumulated',kind:'trace',names:['Before','Sale','Meet'],
        frames:[[139,null,null],[139,144,null],[139,144,152]],
        "captions": [
          "The initial total is 139.",
          "The sale adds five, leaving the total below the trigger.",
          "The meeting raises it to 152 and triggers reflection."
        ],
        note:"The event ratings and initial total are invented. The threshold of 150 comes from the study."
      }
    },
    {
      heading:'Keep sources for a higher-level reflection',page:10,ref:'§4.2 · Figure 7',
      text:"One note records a resident bringing a kettle and another records taking tea orders. A reflection infers that the resident helps organize gatherings and keeps pointers to those notes. Later observations can cause a new reflection building on that inference.\n\nTrace the references to understand how a later conclusion depends on observations and previous inferences. An inaccurate reflection can pass into the next prompt if left unchecked.",
      figure:{
        label:'Evidence trail',kind:'tokens',names:['Kettle','Orders','Helps','Later act'],
        frames:[[2,2,0,0],[2,2,4,0],[1,1,2,4]],
        "captions": [
          "Store the kettle and order observations.",
          "Write a reflection that links back to both.",
          "Combine that reflection with a later observed act when appropriate."
        ],
        note:"The people and memories shown are invented to demonstrate provenance."
      }
    },
    {
      heading:'Revise the day from a local interruption',page:11,ref:'§4.3 · Planning and Reacting',
      text:"A daily plan includes music practice. As it approaches, expand it to shorter intervals including setup. A visitor arrives and the system can alter the remaining plan to accommodate them. Its morning history stays unchanged.\n\nThe interruption can justify replanning if it affects the activity. A passing event with no relevance need not disturb the rest of the day.",
      figure:{
        label:'Schedule state',kind:'tokens',names:['Morning','Music','Set up','Visitor','Replan'],
        frames:[[2,1,0,0,0],[2,2,1,4,0],[2,2,3,2,4]],
        "captions": [
          "Recall the completed morning and planned music time.",
          "Insert a visitor observation before setup.",
          "Revise future steps while keeping history available."
        ],
        note:"The miniature schedule illustrates the paper’s hierarchical planning and reaction process."
      }
    },
    {
      heading:'Interpret ranked believability judgments',page:14,ref:'§6.5.1 · Figure 8',
      text:"One panel of raters may prefer the full agent’s coherent party plan over a memory-only answer. Another may value the facts in a short response to a direct question. The paper aggregates relative rankings from interview questions into TrueSkill estimates.\n\nAn aggregate rank summarizes preferences on those prompts. It does not measure how humans behave in comparable social situations.",
      figure:{
        label:'Panel cards read',kind:'tiles',names:['Full agent','Memory only','Other'],
        frames:[[1,0,0],[2,0,0],[2,1,0]],
        "captions": [
          "Rate one response to the interview prompt.",
          "Put the fuller plan ahead when that helps the stated task.",
          "Record the relative ranking for the comparison."
        ],
        note:"The panel rankings are hypothetical. Figure 8 reports the real evaluation."
      }
    }
  ]
};
