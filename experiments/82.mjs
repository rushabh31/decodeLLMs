export default {
 heading:'Can your window keep the exception?',
 text:'Arrange twelve equal pieces of the claim file in order. Piece 1 holds the general policy, 7 holds the exception, and 12 holds the itinerary. Model the benchmark’s middle truncation by keeping equal amounts from both ends. How much room do you need to see all three clues?\nThink of a colored piece as text that reaches the model. Purple marks an important clue, green marks other material that also takes up space, and the pale gaps mark pieces left out. The question and answer choices stay available throughout this small example.\nStart with a budget of eight. Count four pieces from the left and four from the right. Before pressing the next arrow, name the pieces you expect to come back. Will either of them contain the memo?',
 figure:{
   label:'Pieces kept',min:2,max:12,step:2,value:8,h:239,
   alt:'The ends of a twelve-piece document grow toward the middle as the reading window expands. The exception in piece seven returns last.',
   draw(v,{text,rect,line}){
     let svg=''
     for(let i=1;i<=12;i++){
       const x=45+(i-1)*50,kept=i<=v/2||i>12-v/2
       const fill=!kept?'#edeaf3':[1,7,12].includes(i)?'#6344ba':'#a1e6db'
       svg+=rect(x-21,89,42,63,fill,8)+text(x,129,i,23,fill==='#6344ba'?'white':kept?'#213042':'#756f85')
     }
     for(const [x,name,X] of [[45,'Policy',78],[345,'Exception',345],[595,'Trip',575]]){
       svg+=line(x,84,X,52,'#463585',3)+text(X,39,name,24)
     }
     return svg+text(320,207,v===12?'Three clues available':'Missing the exception',27,v===12?'#00796e':'#b13760')
   },
   readout(v){return v===12?'All twelve pieces fit. Now the reader can apply the exception.':'Keeping '+v/2+' pieces at each end leaves piece 7 outside the window.'},
   note:'This deliberately small example treats each piece as equal in size. Real input limits count tokens.'
 },
 after:'Moving from eight to ten restores pieces 5 and 8. Pieces 6 and 7 are still missing. It takes all twelve to bring back the exception at 7. The slider jumps by two because the rule always adds one piece at each end.\nIf the exception moved to piece 2, four pieces would suffice. Moving a single clue can turn the same budget from inadequate to sufficient, without changing the question.\nThis is a useful check on any reading system. Save the exact input after shortening it. Can you point to a sentence in that input that supports each step of the answer?'
}
