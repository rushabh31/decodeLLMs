export default {
  heading:'Try a generated case that breaks a plausible solution',
  text:"An invented task counts unique digits in a string. The first solution counts characters. Reveal public and generated tests, then run the same tests after changing the solution to track distinct digits.\nHighlight the difference between the input character count and the number of distinct digits. The public input agrees on both. The repeated-character inputs separate them, making it possible to say exactly which assumption in the first program caused the failure.",
  figure:{
    label:'Testing stage',min:1,max:4,step:1,value:2,h:246,
    alt:'A loop adds an edge case and then changes the candidate can clear the failing test.',
    note:'AlphaCodium uses both public and generated tests to guide iteration. A generated expected result can itself be wrong.',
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
  after:"Public examples can reward a plausible shortcut. Generating a case directly from the definition gives the revision loop a reason to change the code.\nThe repaired version retains a set of digits already seen. Adding a digit that is already present does not change the size. Check the old example again as well as the two new ones to see whether the fix preserves the originally correct behavior."
};
