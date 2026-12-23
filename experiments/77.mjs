export default {
  heading:"When does the year switch to the heading?",
  text:"Hold the match for “travel” at 0.8. The year matches the row label with a score of 0.4. Start with a weaker match at the heading, then raise it. When does the heading beat the label for “2024”?",
  figure:{
    label:'Heading similarity %',min:10,max:90,step:10,value:60,h:245,
    alt:"The travel link stays fixed. The year link ties at 0.4 and favors the heading above it.",
    note:"The scores tell us how closely things match. A score of 0.8 does not mean an 80% chance of being right.",
    draw(v,g){
      const want=v/100, sum=.8+Math.max(.4,want), heading=want>=.4;
      let svg=g.tag(119,67,'travel','#eadffc','#4935a0',137,44,23)
        +g.tag(119,133,'2024','#eadffc','#4935a0',137,44,23)
        +g.tag(510,67,'Label patch','#d6f0e8','#146758',180,44,23)
        +g.tag(510,133,'Heading patch','#d6f0e8','#146758',180,44,23);
      svg+=g.arrow(195,63,413,62,'#7050cc',4)
        +g.arrow(195,129,413,heading?130:73,'#328f81',4);
      svg+=g.rect(439,158,142,8,'#e8f4f0',4)+g.rect(439,158,142*want,8,'#328f81',4);
      if(want===.4) svg+=g.arrow(195,136,413,73,'#328f81',3);
      return svg+g.rect(60,179,517,49,'#edeaf8',9)+g.rect(60,179,sum*285,49,'#d0bcff',9)
        +g.text(320,212,'Page score '+sum.toFixed(2),25);
    },
    readout(v){
      const s=v/100;
      return 'Heading similarity '+s.toFixed(2)+'. 2024 '+(s>.4?'chooses the heading':s===.4?'ties between both patches':'chooses the label')+'. Page score '+(.8+Math.max(.4,s)).toFixed(2)+'.';
    }
  },
  after:"At 40% the two matches for the year tie. The total is 0.8 + 0.4 = 1.2. At 60% the heading wins and the total rises to 1.4."
};
