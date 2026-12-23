export default {
  heading:"Which note has reached the answer?",
  text:"Set the number of working steps allowed for the volunteer rota. At one step the notes name Mia. At two, they mention her class. At three, Jo is available as the replacement. At each stop, look at what the final reply has to work with.",
  figure:{
    label:'Working steps allowed',alt:"The prefix reveals a tentative assignment, then its clash and replacement as more work is allowed.",note:"The report budgets generated tokens. The cards are illustrative writing steps.",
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
  after:"Three steps let the example write down Jo. At two steps the model still receives the original schedule. The difference is what it has managed to put in its own notes before answering."
};
