export default {
  heading:'Try letting each word pick its best visual match',
  text:"Increase the invented similarity between 2024 and the heading patch. Travel has fixed similarities 0.8 to the label and 0.2 to the heading. The 2024 token compares its adjustable heading score with 0.4 at the label.\nAt low values, the date already has a stronger match on the label patch, so improving the heading does not immediately affect the total. Move the slider over the equality point and follow the line for 2024 as it changes destinations.",
  figure:{
    label:'Heading similarity %',min:10,max:90,step:10,value:60,h:245,
    alt:'Paths from each query word shift to their best patch, and separate bars show heading similarity and the page score.',
    note:'The percentage label is a display scale for invented dot products. ColPali does not require its dot products to be probabilities.',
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
  after:"Below 0.4, improving the heading match leaves the page score flat. Once it beats the label, it becomes the maximum for 2024, and further improvements affect the ranking.\nThe travel term always contributes its own best match in the toy setup. The total rises only when the heading beats the existing date match. This helps explain why improving a patch that never wins can leave the page score flat."
};
