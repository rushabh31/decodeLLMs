export default {
  heading:'Try checking a synthetic solution against executed tests',
  text:"An invented training pair defines discount(price) as a 10% reduction for every nonnegative price. The candidate returns price minus 10, with the output clamped at zero. Increase the test price and compare its actual and expected outputs.\nRaise the price and compare the two output bars at the same input. At 100 the numerical answers coincide. Try an input on either side and decide what the extra tests show about how the code calculated its result.",
  figure:{
    label:'Test price',min:10,max:120,step:10,value:60,h:234,
    alt:'Expected and actual output bars lengthen at different rates and coincide at one test price.',
    note:'The report describes a language-specific verification sandbox with generated tests and execution results.',
    draw(v,g){
      const want=v*.9, got=Math.max(0,v-10), values=[want,got];
      let svg=g.text(320,30,'Test input: price '+v,26);
      ['Expected','Candidate'].forEach((name,i)=>{
        const y=68+i*76,col=i?'#4ba99a':'#8d6fd2';
        svg+=g.text(159,y+33,name,23,'#202238',600,'end')
          +g.rect(177,y,337,48,'#f1eef8',7)+g.rect(177,y,values[i]*3,48,col,7)
          +g.text(568,y+33,String(values[i]),24);
      });
      return svg;
    },
    readout(v){
      const want=v*.9, got=Math.max(0,v-10);
      return 'Price '+v+' gives expected output '+want+' and executed output '+got+'. '+(want===got?'The candidate passes this test.':'This test exposes the incorrect fixed reduction.');
    }
  },
  after:"The training candidate passes at price 100 by coincidence. Testing several inputs gives the verifier evidence it could not get from one example alone.\nThe candidate uses the same reduction at every price, while a percentage scales with the input. Checking several prices exposes that difference. Passing one sample can justify keeping a draft for further checks without establishing that it follows the instruction."
};
