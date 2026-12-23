export default {
  heading:"When does improving a match change the document score?",
  text:"The best scores for hiking and boots stay at 70 and 90 in this toy match, where the decimal scores are multiplied by 100. Waterproof already scores 55 against ‘rubber.’ Increase its score against ‘sealed’ from 50 to 55 to 60. The best match matters, so check when this change first increases the total.",
  figure:{
    label:'Match to sealed (%)',min:30,max:90,step:5,value:65,h:277,
    alt:"One improving similarity changes the score only when it outranks the previous maximum for its query row.",
    note:"The scaled values are invented. ColBERT sums one MaxSim value for each query vector.",
    draw(v,g){
      const m=Math.max(v,55);
      return g.text(320,30,'Two document matches for waterproof',24)
        +g.text(125,88,'rubber',23,'#235cb4')+g.rect(197,65,2.65*55,32,v<55?'#00796e':'#dceaff',5)+g.text(522,88,'55',22)
        +g.text(125,143,'sealed',23,'#6141c8')+g.rect(197,119,2.65*v,32,v>55?'#00796e':'#e6ddff',5)+g.text(522,143,String(v),22)
        +g.rect(45,180,550,63,'#c8f2e6',10)+g.text(320,221,m+' + 70 + 90 = '+(m+160),28,'#00796e');
    },
    readout(v){return 'Sealed match '+v+'%. '+(v<55?'Rubber leads':v===55?'The two matches tie':'Sealed leads')+' at '+Math.max(v,55)+'. The document score is '+(Math.max(v,55)+160)+'.';}
  },
  after:"At 55, ‘sealed’ ties the old match from ‘rubber.’ Only above 55 does the best waterproof score rise. Improving a weaker match cannot move the total while a stronger match is still available."
};
