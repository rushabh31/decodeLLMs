export default {
  heading:"When does the torch program enter the library?",
  text:"At first the explorer has a stick but no coal, so the torch recipe fails. Track when the missing resource arrives, when a torch is actually visible in inventory and when the code is finally saved.",
  figure:{
    label:'Session step',min:1,max:5,step:1,value:3,h:250,
    alt:"The trial moves from failed execution to revised actions and then verified storage.",
    note:"The torch session is invented to illustrate observations, verification and skill recording.",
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
  after:"Giving a command doesn’t prove it worked. Wait until the list of carried items includes a torch before saving this way of making one."
};
