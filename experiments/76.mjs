export default {
  heading:'Try finding a media clue inside a long prompt',
  text:"Move the page window in an invented Gemini-style prompt. A physics question uses an earlier picture to define right as positive. Five pages mix images and text, and the final question only makes sense when its diagram is available.\nSlide from one kept page to four. Identify the first point where the image defining a positive direction is actually present. Before that step, the final question is visible but one of the facts it relies on has been discarded by the toy rule.",
  figure:{
    label:'Pages retained',min:1,max:5,step:1,value:3,h:238,
    alt:'A frame around the retained end of the prompt expands to include the reference diagram and then the opening setup.',
    note:'This is a toy truncation rule that retains the newest pages. The Gemini report does not specify this rule.',
    draw(v,g){
      const labels=['Setup','Diagram','Work','Result','Question'];
      const xs=[78,199,320,441,562], start=5-v;
      let svg=g.text(320,35,'Mixed-media worksheet',25);
      for(let i=0;i<5;i++){
        const x=xs[i], available=i>=start;
        svg+=g.rect(x-50,74,100,78,i===1?'#bfe9dd':'#e7ddf8',10)+g.text(x,104,labels[i],20);
        svg+=i===1?g.arrow(x-29,128,x+29,128,'#146758',4):g.line(x-27,128,x+27,128,'#8067c3',4);
        if(!available) svg+=g.rect(x-50,74,100,78,'#ffffffa8',10);
      }
      svg+=g.rect(xs[start]-58,65,116+(v-1)*121,95,'none',10,'#6446c3',3);
      return svg+g.text(320,209,v>=4?'Diagram stays in context':'Diagram falls outside context',24,v>=4?'#146758':'#a13c57');
    },
    readout(v){
      return 'Retaining '+v+' of five pages. '+(v<4?'The earlier diagram is outside the model input.':v===4?'The diagram with the positive direction is now visible.':'Both the opening setup and the reference diagram are visible.');
    }
  },
  after:"A larger input window can make a needed visual clue available. Gemini’s evaluation separates context capacity from the model’s success in recovering and applying a clue.\nAt five pages the written setup is visible too. A good answer can combine it with the diagram. If the reply still states the wrong sign, insufficient access is no longer the only explanation you would investigate."
};
