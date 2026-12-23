export default {
  heading:"Which file comes first in the training sequence?",
  text:"Read the filenames as a trail of dependencies. The report needs a rule from scale.py. That rule uses settings from config.py. Which file would you want to read first to understand the other two?",
  figure:{
    label:'Files ordered',min:1,max:3,step:1,value:2,h:245,
    alt:"The visual shows the dependency prerequisites before their users.",
    note:"In this example each file uses an earlier one. In a real project two files may depend on each other.",
    draw(v,g){
      const files=['config.py','scale.py','report.py'], xs=[116,320,524];
      let svg=g.text(320,32,'Dependency must appear first',25);
      xs.forEach((x,i)=>{
        const included=i<v;
        svg+=g.tag(x,87,files[i],included?'#e2d7fb':'#f2eff8',included?'#4935a0':'#686982',145,49,23);
        if(i<2) svg+=g.arrow(x+80,87,x+124,87,i+1<v?'#694ece':'#c9c2d9',4);
      });
      svg+=g.rect(38,137,564,86,'#e3f4ed',12);
      for(let i=0;i<v;i++) svg+=g.tag(124+i*195,180,files[i],'#b6e7d5','#146758',151,52,23);
      return svg;
    },
    readout(v){
      return ['config.py is first because it has no prerequisite here.','scale.py comes next and can see its configuration dependency earlier in the sequence.','report.py follows scale.py, so both dependencies are available in this order.'][v-1];
    }
  },
  after:"Read config.py for the settings and scale.py for the rule that uses them. Now you can make sense of the report. A new project may store its settings somewhere else."
};
