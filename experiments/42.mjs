export default {
  heading:'Try following the two prompting passes',
  text:"There are three packs of four labels, and five get used. This invented trace shows what the model can use before it writes each part, then how the second prompt extracts the count.\n\nMove through the work as though you were reading the prompt from left to right. At the first state the model has no computed subtotal. At the next it sees twelve. The following subtraction uses that subtotal. Only the last frame is the separate request for a clean numerical answer.",
  figure:{
    label:'Prefix available',alt:'Arithmetic and the answer cue enter the prefix in order, and a connector shows which text can inform the next generation.',note:'The method reuses the same model. The second prompt includes the generated reasoning and a new answer cue.',
    min:1,max:4,step:1,value:2,h:261,
    draw(v,{text,tag,flow}){
      const steps=['Think in steps','3 × 4 = 12','12 − 5 = 7','Number only'];
      let art=text(320,30,v<4?'First prompt · generate the work':'Second prompt · extract the answer',24);
      for(let i=0;i<4;i++){
        const x=151+(i%2)*338,y=88+Math.floor(i/2)*65,available=i<v;
        const active=i===v-1;
        art+=tag(x,y,available?steps[i]:'Still unwritten',active?'#c8f2e6':available?'#dceaff':'#f2edf6',active?'#00796e':available?'#235cb4':'#686982',232,44,23);
      }
      return art+flow(320,176,320,209,'#6141c8')+text(320,241,['Write the first calculation','Reuse 12 in the subtraction','Ask for just the final number','Return 7'][v-1],24,'#00796e');
    },
    readout(v){return ['Only the problem and the reasoning cue are available.','The prefix now supplies 12 for the first intermediate result.','Both calculations are visible, including the answer 7.','The full prior trace and a numeric cue support a clean final answer.'][v-1];}
  },
  after:"The extraction prompt can read the earlier work. It gives the answer a predictable format, but any arithmetic error in that work can carry through.\n\nImagine changing the first line to eleven and leaving the rest of the procedure intact. The second prompt would see that error in the supplied work, and it could extract six without checking the multiplication. A visible chain helps you locate such mistakes if you examine it instead of reading only the final number."
};
