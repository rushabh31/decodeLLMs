export default {
  heading:'Try changing the examples before the ticket',
  text:'Keep the test ticket “The book drop won’t open” fixed. Reveal up to three made-up examples in the prompt template. Which examples show the distinction between returning a book and repairing a broken object?\nWatch the labels as the sample pairs appear. The first shows an account problem and the second a building fault. Predict whether the word “book” in the new ticket could pull the model toward borrowing even with those examples present. Then look at what the damaged hatch example teaches about the physical object.',
  figure:{
    label:'Worked examples',min:0,max:3,step:1,value:2,h:278,
    alt:'Three example ticket and department pairs are revealed before an unchanged query.',
    note:'The labels are invented training-context demonstrations. The slider assembles input text and does not report an actual model prediction.',
    draw(v,g){
      const tickets=['Late book return','Reading-room light out','Return hatch jammed'], labels=['Borrowing','Facilities','Facilities'];
      let svg=g.text(320,30,'Fill the same prompt template',24);
      tickets.forEach((ticket,i)=>{
        const y=49+46*i, active=i<v;
        svg+=g.rect(34,y,572,38,active?'#e6ddff':'#f6f5fb',7);
        if(active) svg+=g.text(51,y+26,ticket,22,'#235cb4',600,'start')+g.arrow(355,y+20,398,y+20,'#6141c8',2.5)+g.text(506,y+26,labels[i],22,'#6141c8');
      });
      return svg+g.rect(34,201,572,52,'#dceaff',9)+g.text(320,235,'New ticket: “The book drop won’t open”',23,'#235cb4');
    },
    readout(v){return ['Only the instruction and target ticket enter the prompt.','The first example teaches one borrowing case.','The second adds a facilities example but describes a light.','The third shows a broken return hatch, the closest example to the query.'][v];}
  },
  after:'Example selection changes what the prompt demonstrates. To test its effect, compare versions on held-out tickets with the same extractor and model.\nThe experiment displays a prompt, so it stops before running any classification. In a deployment test you could try an equal number of examples under each setup, swapping a distant facilities case for a hatch-specific case while holding label balance constant. That separates similarity from simply giving the model more examples.'
};
