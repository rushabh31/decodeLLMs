export default {
  heading:"What text is available in each prompting pass?",
  text:"Reveal the two written lines, first finding twelve labels and then subtracting five. For the second request, those lines and the question appear together before the instruction asking for a numeral. Identify what is copied from the work and what new text is generated.",
  figure:{
    label:'Prefix available',alt:"The prefix grows to include the multiplication, the subtraction and the final-format cue.",note:"The two passes use the same model. The last step poses a new completion request.",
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
  after:"The second request can use the first answer’s complete work. It asks for a short final result so the numbers for the packs and the subtotal do not compete with seven."
};
