export default {
  heading:'Try improving just one document-token match',
  text:'Keep the best scores for hiking and boots at 70 and 90 on a toy 0–100 scale. The query token waterproof already matches “rubber” at 55. Change its score against “sealed” and watch where the maximum changes.\nThe two rows compete only over the waterproof clue. At 50, “rubber” still wins with 55. At 55 the two passage words tie. At 60 “sealed” becomes the stronger match. Compare the total box just below the chart to the bars that move above it.',
  figure:{
    label:'Match to sealed (%)',min:30,max:90,step:5,value:65,h:277,
    alt:'Two candidate matches compete for one query token. The total moves only when its strongest match increases.',
    note:'The paper sums MaxSim values across query token embeddings. The scaled values are invented to make that sum easy to inspect.',
    draw(v,g){
      const m=Math.max(v,55);
      return g.text(320,30,'Two document matches for waterproof',24)
        +g.text(125,88,'rubber',23,'#235cb4')+g.rect(197,65,2.65*55,32,v<55?'#00796e':'#dceaff',5)+g.text(522,88,'55',22)
        +g.text(125,143,'sealed',23,'#6141c8')+g.rect(197,119,2.65*v,32,v>55?'#00796e':'#e6ddff',5)+g.text(522,143,String(v),22)
        +g.rect(45,180,550,63,'#c8f2e6',10)+g.text(320,221,m+' + 70 + 90 = '+(m+160),28,'#00796e');
    },
    readout(v){return 'Sealed match '+v+'%. '+(v<55?'Rubber leads':v===55?'The two matches tie':'Sealed leads')+' at '+Math.max(v,55)+'. The document score is '+(Math.max(v,55)+160)+'.';}
  },
  after:'Once a token has a stronger match, nudging weaker alternatives cannot help the sum. The score begins to change at the point where the winner changes.\nHiking and boots contribute 70 + 90 throughout this exercise. Raising “sealed” below the tie changes the pairwise similarity but leaves the document total unchanged. Once “sealed” is ahead, further increases travel all the way through the maximum to the final score.'
};
