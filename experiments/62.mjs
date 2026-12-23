export default {
  heading:"Does seeing the result improve the next guess?",
  text:"The words left to predict are called the suffix. Loss measures how surprising they are to the writer. Lower is better. With no calculator request the loss is 2.0. The request alone brings it down to 1.6. We want the result to cut at least another 0.5. The highest passing loss is therefore 1.6 − 0.5 = 1.1.",
  figure:{
    label:'Candidate response',min:1,max:4,step:1,value:2,h:267,
    alt:"Some executed results lower suffix loss enough to pass and others do not.",
    note:"The numbers are invented. Compare the result with both reading the passage alone and seeing the request without its answer.",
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
  after:"The request alone scores 1.6. Reaching 1.1 cuts the surprise by 0.5, exactly enough here. Reaching 1.4 cuts it by only 0.2, so that example drops out."
};
