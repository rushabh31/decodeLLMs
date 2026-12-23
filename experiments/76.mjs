export default {
  heading:"How many pages do you need to keep the drawing?",
  text:"This toy worksheet keeps the newest pages. The question is at the end. The second of five pages carries the diagram defining the positive direction. Expand the kept portion and check when the diagram first joins the final question.",
  figure:{
    label:'Pages retained',min:1,max:5,step:1,value:3,h:238,
    alt:"The retained suffix first includes the diagram at four pages and the opening setup at five.",
    note:"Our example keeps the newest pages. The Gemini team tested a range of questions combining different kinds of material.",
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
  after:"Keep the last three pages and page two is missing. Keep four and the arrow comes back into view. Now the writer has the information it needs to choose the sign."
};
