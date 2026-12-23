export default {
  heading:"Which price reveals the difference between ten cents and ten percent?",
  text:"Now try a new offer of 10% off. The program still subtracts a fixed ten cents, stopping at zero. At price 100 both computations return 90. Test a smaller and a larger input to expose the difference.",
  figure:{
    label:'Test price',min:10,max:120,step:10,value:60,h:234,
    alt:"Expected and actual output diverge away from the coincidental agreement at 100.",
    note:"These examples use a made-up rule about how a discount works.",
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
  after:"At 60 cents a tenth is 6 cents. The shopper should pay 54, but the program subtracts 10 and charges 50. The two rules happened to agree at 100."
};
