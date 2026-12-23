export default {
 heading:"How much space keeps the middle exception?",
 text:"A toy file has 12 equally sized pieces. The policy is first, the exception is seventh, and the itinerary is last. The window keeps the same number of pieces from each end. Increase the budget and see when each clue becomes available.",
 figure:{
   label:'Pieces kept',min:2,max:12,step:2,value:8,h:239,
   alt:"The first and last items stay visible throughout. The seventh item returns only when the full file fits.",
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
   readout(v){return v===12?'All twelve pieces fit. Now the reader can apply the exception.':'Keeping '+v/2+(v===2?' piece':' pieces')+' at each end leaves piece 7 outside the window.'},
   note:"Here the pieces are equal in size. A real program counts small units of text called tokens.",
 },
 after:"Keeping ten leaves pieces 6 and 7 out. The dinner bill and the trip dates may both be visible while the special limit is missing. Keeping all twelve restores it."
}
