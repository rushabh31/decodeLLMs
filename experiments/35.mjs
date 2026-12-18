export default {
  heading:'Try softening a constitutional judgment',
  text:"Suppose an AI judge compares two replies after reading a privacy principle. Set its raw probability of choosing reply A. The paper’s chain-of-thought variant clamps that value to the range from 40 to 60%.\n\nStart with the raw probability in the middle of the highlighted range. It can be copied straight to the training label. Set the raw choice above 60%. The marker on the top scale continues to move, but the bottom marker stays at the edge of the accepted range. Check the case below 40% to see the same behavior at the other end.",
  figure:{
    label:'Raw preference for A %',alt:'The raw preference marker moves freely and the training label remains inside the shaded 40 to 60 percent zone.',note:'The clamp was studied for the chain-of-thought labeler. It adjusts training labels, not generation probabilities.',
    min:20,max:80,step:10,value:50,h:250,
    draw(v,{text,rect,circle,line}){
      const n=Math.max(40,Math.min(60,v)),x=75,w=490;
      return text(320,30,'How certain should this label be?',25)+
        text(320,76,'Raw choice '+v+'%',23,'#235cb4')+line(x,100,x+w,100,'#ded7ed',5)+circle(x+w*v/100,100,10,'#235cb4')+
        rect(x+w*.4,147,w*.2,48,'#c8f2e6',7)+line(x,171,x+w,171,'#ded7ed',5)+circle(x+w*n/100,171,10,'#00796e')+
        text(320,225,'Training label '+n+'%',24,'#00796e');
    },
    readout(v){const n=Math.max(40,Math.min(60,v));return 'The raw '+v+'% preference becomes '+n+'%. '+(n===50?'Neither answer is favored.':n>50?'A remains favored.':'B remains favored.');}
  },
  after:"Clamping preserves which answer the judge chose and leaves ties unchanged. It makes extreme confidence carry less weight during preference-model training.\n\nThe more likely reply remains the more likely reply after clamping, though several very confident judgments now share the same target. That protects the learner from being asked to reproduce precisely how extreme the judge sounded."
};
