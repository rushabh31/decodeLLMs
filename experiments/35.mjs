export default {
  heading:"What changes when a preference target is clamped?",
  text:"Watch how the toy grader’s choice is written into a training example. At 50%, its stored chance for answer A stays 50%. At 80%, the stored chance is reduced to 60%. Try 20% to find the lower limit. Clamping means keeping the stored chance between 40% and 60%. The grade can still prefer A or B.",
  figure:{
    label:'Raw preference for A %',alt:"The raw label moves while the training target stays within the 40–60% band.",note:"This operation applies to soft training labels in the paper’s chain-of-thought feedback variant.",
    min:20,max:80,step:10,value:50,h:250,
    draw(v,{text,rect,circle,line}){
      const n=Math.max(40,Math.min(60,v)),x=75,w=490;
      return text(320,30,'How certain should this label be?',25)+
        text(320,76,'Raw choice '+v+'%',23,'#235cb4')+line(x,100,x+w,100,'#ded7ed',5)+circle(x+w*v/100,100,10,'#235cb4')+
        rect(x+w*.4,147,w*.2,48,'#c8f2e6',7)+line(x,171,x+w,171,'#ded7ed',5)+circle(x+w*n/100,171,10,'#00796e')+
        text(320,225,'Training label '+n+'%',24,'#00796e');
    },
    readout(v){const n=Math.max(40,Math.min(60,v));return 'The raw '+v+'% preference becomes '+n+'%. '+(n===50?'Neither answer is favored.':n>50?'A remains favored.':'B remains favored.');}
  },
  after:"At 80% the stored preference is capped at 60%. At 20% it is raised to 40%. This keeps a strong choice from turning into an overly certain teaching signal in the toy display."
};
