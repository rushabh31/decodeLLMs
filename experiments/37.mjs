export default {
  heading:"How much does one correct answer stand out?",
  text:"Follow the first green card. It stays correct and gets one point in every group. Change how many of the other answers are correct. The checker’s reward for this card stays fixed. The group average and its final advantage can still change.",
  figure:{
    label:'Correct replies',alt:"The same successful reply receives a smaller normalized advantage when more peers succeed.",note:"The toy group uses population standard deviation and avoids the all-tied case.",
    min:1,max:3,step:1,value:2,h:253,
    draw(v,{text,rect,tag}){
      const p=v/4,a=(1-p)/Math.sqrt(p*(1-p));
      let art=text(320,30,'First reply is always correct',25);
      for(let i=0;i<4;i++)art+=tag(101+146*i,94,i<v?'Reward 1':'Reward 0',i<v?'#c8f2e6':'#f2edf6',i<v?'#00796e':'#686982',134,46,21);
      return art+text(320,148,'Group average '+p.toFixed(2),23)+rect(72,177,496,24,'#f2edf6',6)+
        rect(72,177,248*a,24,'#6141c8',6)+text(320,232,'First reply advantage +'+a.toFixed(2),25,'#6141c8');
    },
    readout(v){const p=v/4;return 'The mean is '+p.toFixed(2)+'. Standardizing its reward of 1 gives the same correct reply advantage +'+((1-p)/Math.sqrt(p*(1-p))).toFixed(2)+'.';}
  },
  after:"The chosen green card never loses its point. With more correct peers, the average goes up and that one point is less unusual. This is why its training advantage changes even with the same checker reward."
};
