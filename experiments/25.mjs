export default {
  heading:'Try closing the volunteer rota early',
  text:"In this invented trace, the model proposes Mia for Tuesday, notices a clash, then switches to Jo. Select how far the thinking section is allowed to go before the reply starts.\n\nLook at the three cards before and after the conflict enters the prefix. At one step, Mia is the only proposal the final reply can reuse from the work. At two steps, the note about her clash is visible, but Jo’s availability has not arrived. Make a prediction before revealing the third step.",
  figure:{
    label:'Working steps allowed',alt:'As more steps enter the thinking prefix, a conflict becomes visible and the proposed assignment changes.',note:'Illustrative steps represent amounts of text. The report’s actual budget is measured in generated tokens.',
    min:0,max:3,step:1,value:2,h:255,
    draw(v,{text,tag,flow,line}){
      const labels=['Mia is free','Mia has a clash','Jo can cover'];
      let art=text(320,29,'Fill the Tuesday shift',27)+line(105,103,538,103,'#d8d0ed',4);
      for(let i=0;i<3;i++){
        const shown=i<v,x=109+i*211;
        art+=tag(x,103,shown?labels[i]:'Unwritten',shown?'#dceaff':'#f2eef7',shown?'#235cb4':'#686982',197,46,22);
      }
      return art+flow(v===0?111:109+(v-1)*211,130,320,183,'#6141c8')+
        tag(320,221,['No plan recorded','Suggest Mia','Flag clash','Assign Jo'][v],'#c8f2e6','#00796e',270,48,24);
    },
    readout(v){return ['The reply starts without a written work trace.','The prefix contains the first tentative assignment.','The prefix now contains the clash, but no replacement.','The prefix contains the correction to Jo.'][v];}
  },
  after:"Closing the thinking section changes what the model has already written when it starts the reply. The outcome from a real model can vary even with a fixed budget.\n\nA model might still infer Jo’s availability from the original question after a two-step cutoff. The diagram illustrates which notes it has explicitly written, while its final reply can also draw on the original information supplied by the user."
};
