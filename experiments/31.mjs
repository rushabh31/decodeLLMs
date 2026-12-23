export default {
  heading:"How quickly does filler erode the old gate feature?",
  text:"Both toy memories start at 7. A filler word adds nothing, but each rule keeps only a fraction of its previous number. One keeps 80% each time and the other keeps 98%. Advance four filler words and compare what remains. Each step multiplies the amount that is already left.",
  figure:{
    label:'Filler tokens read',alt:"The retention factors multiply repeatedly, making the higher-retention state decay more slowly.",note:"The numbers illustrate a scalar state. Mamba learns a richer recurrent representation.",
    min:0,max:8,step:2,value:4,h:236,
    draw(v,{text,rect}){
      let art=text(320,29,'Stored gate feature began at 7',26);
      for(const [i,[label,retention,ink]] of [['Keep 80%',.8,'#235cb4'],['Keep 98%',.98,'#00796e']].entries()){
        const n=7*retention**v,y=64+i*67;
        art+=text(28,y+23,label,23,ink,650,'start')+rect(173,y,361,28,'#f2edf7',7)+rect(173,y,361*n/7,28,ink,7)+text(590,y+23,n.toFixed(2),24,ink);
      }
      return art+text(320,213,v+' filler '+(v===1?'token':'tokens')+' seen',24);
    },
    readout(v){return 'After '+v+' filler '+(v===1?'token':'tokens')+', fixed retention leaves '+(7*.8**v).toFixed(2)+' and selective retention leaves '+(7*.98**v).toFixed(2)+'.';}
  },
  after:"Both rules start at 7 and add nothing on each filler word. They shrink what is left by different amounts, so the rule that keeps 98% preserves more over several steps. This is why always using the same shrink rate can be a problem."
};
