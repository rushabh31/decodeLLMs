export default {
  reading:{
    title:'Voyager project walkthrough',
    url:'https://voyager.minedojo.org/',
    lesson:'Compare the automatic curriculum and iterative prompting diagrams. Follow the inventory into task choice and then watch execution feedback return to the program writer.'
  },
  sections:[
    {
      heading:'Reuse a skill inside a larger program',page:4,ref:'§2.2 · Figure 4',
      text:"A skill entry stores executable code under a vector representation of its description. The retrieval stage uses a suggested approach and environment feedback to find helpful entries. Walk through an invented request to make a stone pickaxe. The new program can call existing table and stick skills, then handle the remaining stone-specific work. The model writes a composition over the available code instead of regenerating every action.\nMove through the calls and name what each helper returns to the larger task. A table and sticks are prerequisites, and neither is sufficient on its own. If mining takes place in an unsuitable location, the wrapper has to handle that even when the first two routines work.",
      figure:{
        label:'Composition stage',min:1,max:4,step:1,value:2,h:254,
        alt:'Library skills link into the new pickaxe program as prerequisites are checked.',
        note:'The paper retrieves five program candidates. These three simplified entries illustrate reuse within the next skill.',
        draw(v,g){
          const names=['Table skill','Stick skill','Mine stone'];
          let s=g.text(320,30,'Goal: stone pickaxe',26);
          names.forEach((name,i)=>{
            const x=119+201*i, use=i<v-1;
            s+=g.tag(x,80,name,use?'#c9eddf':'#eae3f8',use?'#146758':'#534276',163,49,22);
            if(use) s+=g.arrow(x,108,268+i*52,166,'#218b78',3);
          });
          s+=g.rect(149,169,342,52,v===4?'#c9eddf':'#e8ddf9',8)
            +g.text(320,203,v===4?'Ready to craft and verify':'Build the caller',24);
          return s;
        },
        readout(v){
          return ['The planner receives the stone pickaxe request. It searches descriptions for likely relevant code.','Call the table skill if the current state lacks a table.','Reuse the stick skill where the recipe demands handles.','Add the stone step and attempt final crafting. Verify the pickaxe before saving the new caller.'][v-1];
        }
      },
      after:'A retrieved program is a candidate capability. The caller still has to check whether its inputs exist and whether the environment can execute it.'
    },
    {
      heading:'Change the curriculum after a blocked goal',page:3,ref:'§2.1 · Figure 3',
      text:"The curriculum prompt includes recently completed or failed tasks, inventory, tools, and surroundings. In this toy sequence, mining iron is too early when the bot holds only a wooden pickaxe. A stone-tool task is reachable and opens the route forward. Once that succeeds, the same iron task can sit just beyond the bot’s current progress. These are illustrative choices the prompted model might make, rather than a fixed script.\nNotice how the iron step stays on the route after the first rejection. The new fact is that the stone tool exists. The example illustrates why a curriculum based on current observations can recover when a fixed recipe order would commit to an inaccessible step.",
      figure:{
        label:'World and skill state',kind:'tokens',names:['Wood','Stone','Iron','Furnace'],
        frames:[[2,1,3,0],[2,2,1,0],[2,2,2,1]],
        captions:['Wooden tools are available. A stone pickaxe is the next feasible upgrade.','The stone tool now makes mining iron ore feasible.','With ore collected, building or finding a furnace can enable smelting.'],
        note:'A failed task supplies useful curriculum history even though its unsuccessful code is not saved as a skill.'
      }
    },
    {
      heading:'Separate task completion from code execution',page:6,ref:'§2.3 · Figure 6',
      text:"A program can finish without an exception and still leave the goal unsatisfied. Suppose an invented task asks for four torches. One program walks to the station and returns with zero. Another discovers two in a chest. Only the third leaves the requested inventory count. The verifier uses the returned state and the task wording to decide whether a further attempt is needed.\nAt the loot step, the inventory has improved and the module has good evidence of partial progress. Completion still depends on the stated target of four. Changing the success condition to “find a torch” would make the same state sufficient.",
      figure:{
        label:'Attempts observed',kind:'trace',names:['Walk','Loot','Craft'],
        frames:[[0,null,null],[0,2,null],[0,2,4]],
        captions:['The bot reaches the station but has zero of the requested torches.','Two torches are visible in inventory. The task asks for four.','Four torches satisfy the toy verifier’s stated inventory target.'],
        note:'The recorded count is the toy success criterion. The paper uses language-model self-verification from observations and task context.'
      }
    },
    {
      heading:'Distinguish critic feedback from a supplied curriculum',page:9,ref:'§3.5 · Figure 10',
      text:"The paper illustrates two human roles for a construction task. A critic judges a result already built, such as pointing out an offset opening in a wall. A human curriculum instead divides the goal into reachable stages, such as foundations, walls, and roof. In the invented build below, the model first learns which wall needs to change from feedback. The same observation does not automatically tell it how to order the rest of the project.\nA human can say “shift the opening one block left” after looking at a structure. The executor still has to convert that critique into game actions. Choosing to lay a roof after repairing the wall is a curriculum choice with a different effect on the next prompt.",
      figure:{
        label:'Building assistance',kind:'tokens',names:['Base','Wall','Inspect','Align','Roof'],
        frames:[[2,2,1,0,0],[2,2,2,4,0],[2,2,2,2,4]],
        captions:['The foundation and wall exist. The initial build is ready for an inspection.','A human points to a spatial error and the program adjusts the wall.','A supplied sequence can additionally decide when to start the next construction stage.'],
        note:'The reported GPT-4 setup used text feedback. Human observers could supply visual details the agent did not perceive directly.'
      }
    },
    {
      heading:'Read component removal as a relative item-count change',page:9,ref:'§3.4 · Figure 9',
      text:"The paper reports that replacing the automatic curriculum with random tasks reduced the discovered item count by 93%, and removing self-verification reduced it by 73%, compared with the full agent in the study. Normalize the full agent’s count to 100 to get 7 and 27 respectively. These are separate experiments. The effects may interact if both mechanisms are changed together.\nOn this scale, a bar of seven says that roughly seven items remain for every hundred the full system would discover under the comparison. It cannot tell you which individual items disappear or whether the apparent loss would recur with the same size in a different world.",
      figure:{
        label:'Relative study result',kind:'bars',names:['Full','Random','No verifier'],
        frames:[[100,0,0],[100,7,0],[100,7,27]],
        captions:['Set the full system to 100% of its observed discovered-item count.','Random curriculum retains roughly 7% relative to that comparison count.','Turning off verification retains roughly 27% in its own separate comparison.'],
        note:'Values are relative to the reported full run. They do not state an absolute number of items or generalize to every world.'
      }
    }
  ]
};
