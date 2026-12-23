export default {
  reading:{
    title:'Voyager project walkthrough',
    url:'https://voyager.minedojo.org/',
    lesson:'Compare the automatic curriculum and iterative prompting diagrams. Follow the inventory into task choice and then watch execution feedback return to the program writer.'
  },
  sections:[
    {
      heading:'Reuse a skill inside a larger program',page:4,ref:'§2.2 · Figure 4',
      text:"To craft a stone pickaxe, retrieve descriptions for the table and stick programs and include their code as helpers. Together the helpers prepare ingredients and equipment. A wrapper still has to obtain stone and call the appropriate recipe.",
      figure:{
        label:'Composition stage',min:1,max:4,step:1,value:2,h:254,
        alt:'Library skills link into the new pickaxe program as prerequisites are checked.',
        note:"The paper retrieves five candidate skills. These three invented entries isolate the role of composition.",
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
      after:"The model writes a new composition over verified actions rather than recreating each command. It still has to supply the right inputs and check its final inventory."
    },
    {
      heading:'Change the curriculum after a blocked goal',page:3,ref:'§2.1 · Figure 3',
      text:"A wooden pickaxe makes mining stone for cobblestone a reasonable next task but leaves iron blocked. After crafting the stone tool, the iron step becomes feasible, followed by furnace work. The curriculum can react to this changed inventory instead of blindly repeating the earlier target.\n\nA failed goal can guide the next curriculum prompt without supplying a successful program to the skill library.",
      figure:{
        label:'World and skill state',kind:'tokens',names:['Wood','Stone','Iron','Furnace'],
        frames:[[2,1,3,0],[2,2,1,0],[2,2,2,1]],
        "captions": [
          "Wood is available but the attempted iron task is blocked.",
          "Getting a stone tool opens the possibility of mining iron.",
          "An iron ore task can now lead to using a furnace."
        ],
        note:"The four states illustrate progression under the game’s available resources."
      }
    },
    {
      heading:'Separate task completion from code execution',page:6,ref:'§2.3 · Figure 6',
      text:"A target of four torches requires an inventory count of four. One program can reach a station with no torches and another can find two. Both appear to do something reasonable, but neither meets the verified goal until four are observed.\n\nPartial progress can inform the next attempt without being saved as the complete routine. The verifier must check the actual target, not whether the execution finished normally.",
      figure:{
        label:'Attempts observed',kind:'trace',names:['Walk','Loot','Craft'],
        frames:[[0,null,null],[0,2,null],[0,2,4]],
        "captions": [
          "Reaching the station leaves zero torches.",
          "A chest raises the inventory to two.",
          "Four observed torches satisfy the goal."
        ],
        note:"The count is an invented goal check. Voyager uses language-model self-verification from observations."
      }
    },
    {
      heading:'Distinguish critic feedback from a supplied curriculum',page:9,ref:'§3.5 · Figure 10',
      text:"A human critic can point out a door hole is one block off. A human curriculum can instead give successive subtasks such as foundations, wall and roof. The first offers a correction after execution. The second affects which goal is attempted next.\n\nBoth inputs can help a construction task. They enter different parts of the loop, and the game agent still has to translate each into executable work.",
      figure:{
        label:'Building assistance',kind:'tokens',names:['Base','Wall','Inspect','Align','Roof'],
        frames:[[2,2,1,0,0],[2,2,2,4,0],[2,2,2,2,4]],
        "captions": [
          "Build a partial structure from the current goal.",
          "A critic points to the location that needs correction.",
          "A curriculum can place the roof after the wall has been repaired."
        ],
        note:"The example is invented. The study explores text feedback for visual details and planned development tasks."
      }
    },
    {
      heading:'Read component removal as a relative item-count change',page:9,ref:'§3.4 · Figure 9',
      text:"Normalize the full agent’s discoveries to 100. With random tasks replacing its curriculum, a reported 93% drop leaves 7. Removing self-verification lowers the count by 73%, leaving 27. They are separate component removals.\n\nA normalized count does not identify which particular items disappeared. Do not add the two losses to predict behavior if both pieces are removed together.",
      figure:{
        label:'Relative study result',kind:'bars',names:['Full','Random','No verifier'],
        frames:[[100,0,0],[100,7,0],[100,7,27]],
        "captions": [
          "The full setup defines 100 on the relative scale.",
          "Random goals reduce it to about 7.",
          "Without self-verification the corresponding value is about 27."
        ],
        note:"The percentages come from the study’s ablations, relative to the full agent."
      }
    }
  ]
};
