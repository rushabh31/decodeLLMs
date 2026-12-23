export default {
  heading:"Can one repeated character expose a counting shortcut?",
  text:"The first draft counts every digit. Try three different digits, then three digits with a repeat. Work out the right answer by hand before trusting the proposed correction. Finally try both inputs again.",
  figure:{
    label:'Testing stage',min:1,max:4,step:1,value:2,h:246,
    alt:"The same public and generated inputs distinguish length from distinct count after a repeat is present.",
    note:"The string inputs and fixes are invented to illustrate the testing loop.",
    draw(v,g){
      const examples=[['123',3,3],['112',2,v<4?3:2],['000',1,v<4?3:1]];
      let svg=g.text(320,32,v===4?'Revised: count distinct digits':'Candidate: count characters',25);
      const shown=v===4?3:v;
      examples.slice(0,shown).forEach((row,i)=>{
        const [input,expected,actual]=row, y=58+i*56;
        svg+=g.tag(89,y+21,input,'#e7dcff','#4935a0',112,43,23)
          +g.arrow(153,y+21,202,y+21,'#7052cf',3)
          +g.tag(360,y+21,'Expected '+expected+'  ·  Got '+actual,'#f2edf8','#33344d',300,43,22)
          +g.circle(559,y+21,21,expected===actual?'#bfe9d9':'#f9c4cb')
          +g.text(559,y+31,expected===actual?'✓':'×',27,expected===actual?'#146758':'#a63c54');
      });
      return svg;
    },
    readout(v){
      return ['The public test 123 passes because each digit appears once.','For 112 the expected count is two, but the candidate returns three.','For 000 the expected count is one. The extra case confirms the duplicate problem.','Track a set of distinct digits. The revised candidate now passes all three shown tests.'][v-1];
    }
  },
  after:"The repeated digit tells us why counting every character failed. Run the first example again to make sure the change didn’t spoil it."
};
