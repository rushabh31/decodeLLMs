export default {
  heading:"Which demonstration explains the book-drop fault?",
  text:"Keep ‘The book drop won’t open’ in view. Add a card example, a building example and then the jammed hatch example. Which teaches the closest difference between a repair and a normal book-return request?",
  figure:{
    label:'Worked examples',min:0,max:3,step:1,value:2,h:278,
    alt:"The examples change the prefix while the test report stays the same.",
    note:"All labels and tickets are invented. The control assembles prompts without running a model.",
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
  after:"A borrowing example and a building example teach the basic labels. The jammed hatch is the closest test of the tricky boundary because it involves books and still needs a physical repair."
};
