export default {
  heading:'Try turning supplies into a reusable skill',
  text:"Step through an invented Voyager session. The goal is to make a torch. The first attempt fails because the inventory contains a stick but no coal. Later steps separate getting a torch from saving the code.\nChange the session step and track both the game state and the library. At the first stop, guess which piece of evidence the next model call needs. At the torch stop, check what would actually prove that the goal succeeded.",
  figure:{
    label:'Session step',min:1,max:5,step:1,value:3,h:250,
    alt:'The route highlight moves from the first crafting attempt through inventory feedback to verified skill storage.',
    note:'Voyager records successful programs in its skill library. It can retrieve their code for a later goal.',
    draw(v,g){
      const states=['Try craft','Read error','Mine coal','Verify torch','Save skill'];
      let svg=g.text(320,37,'Goal: craft a torch',26)+g.line(66,105,574,105,'#bdb7d6',5)+g.line(66,105,66+(v-1)*127,105,'#6449c2',5);
      states.forEach((s,i)=>{
        const x=66+i*127;
        svg+=g.circle(x,105,i===v-1?15:9,i<v?'#6449c2':'#d8d2ee')+g.text(x,151,s,20);
      });
      const labels=['Stick only','Coal missing','Coal acquired','Torch observed','Code stored'];
      return svg+g.tag(320,204,labels[v-1],'#dcf3eb','#146758',236,54,24);
    },
    readout(v){
      return ['The first crafting program cannot produce a torch with one stick alone.','The feedback identifies coal as the missing ingredient.','The revised program obtains coal. It can retry with both ingredients.','Inventory now contains a torch. Verification can mark the goal complete.','Store the verified crafting program so another goal can retrieve and call it.'][v-1];
    }
  },
  after:"Execution feedback guides revision. Verification then links a specific successful attempt to a program the skill library can reuse.\nThe library changes after the world provides that evidence. This distinction matters on a retry. Saving the first attempt would give future goals a routine that still expects unavailable coal, while repeating the entire conversation would give the next task text it has to interpret from scratch."
};
