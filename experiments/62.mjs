export default {
  heading:'Try filtering candidate tool calls',
  text:'Test four toy calculator outcomes. Without any tool the original suffix has loss 2.0. With only the call text the loss is 1.6. The returned result must lower the better baseline by at least 0.5 to earn a place in the training corpus.\nRead the no-call and request-only bars first. The lower of those two is 1.6. A successful result has to reach a loss of 1.1 or lower because the required gain is 0.5. Predict which candidate passes before you select it, using that fixed comparison point.',
  figure:{
    label:'Candidate response',min:1,max:4,step:1,value:2,h:267,
    alt:'A returned-result loss bar shrinks across four candidate outcomes and crosses the acceptance boundary.',
    note:'A smaller loss means easier prediction of the existing suffix. The scores are invented and follow the paper’s comparison rule.',
    draw(v,g){
      const observed=[1.8,1.4,1.1,.8][v-1],x=n=>178+n*174,y=[55,108,161];
      const names=['No call','Request only','With result'],values=[2,1.6,observed],pass=observed<=1.1;
      let svg=g.text(320,29,'Prediction loss for the same suffix',24);
      values.forEach((n,i)=>{
        const ink=i!==2?'#235cb4':pass?'#00796e':'#ba3863';
        svg+=g.text(164,y[i]+25,names[i],22,ink,600,'end')+g.rect(178,y[i],174*n,37,ink,5)
          +g.text(x(n)+10,y[i]+25,n.toFixed(1),22,ink,600,'start');
      });
      return svg+g.line(x(1.1),48,x(1.1),210,'#6141c8',2)+g.text(320,248,pass?'Accept – result helps enough':'Reject – insufficient improvement',23,pass?'#00796e':'#ba3863');
    },
    readout(v){const loss=[1.8,1.4,1.1,.8][v-1],gain=1.6-loss;return 'Loss '+loss.toFixed(1)+' means a gain of '+gain.toFixed(1)+' from 1.6. '+(loss<=1.1?'Keep the call.':'Discard the call.');}
  },
  after:'The third result just meets the cutoff. A call that sounds helpful still has to reduce loss beyond the advantage already supplied by the command itself.\nA returned result can be useful but still fail the cutoff if it only helps by a tiny amount. The threshold controls how much supporting evidence the example needs before it becomes training data. It does not act as a check of the tool’s reliability in every later case.'
};
