export default {
 heading:"When does trying again cost more than reading it all?",
 text:"Count the pieces of text, or tokens, that the reader sees. Ten short attempts cost 10 × 2,000 = 20,000 tokens. Ten full readings would take 100,000. Each retry adds another 10,000. How many retries use up the saving?",
 figure:{
   label:'Full retries',min:0,max:10,step:1,value:4,h:272,
   alt:"At eight retries the two strategies spend the same input tokens; the hybrid costs more at nine.",
   draw(v,{text,rect,line}){
     const bill=20+10*v
     let svg=text(40,39,'Always read fully',24,'#282349',600,'start')+text(600,39,'100k',25,'#282349',700,'end')+
       rect(40,55,460,36,'#cfc6f8',6)+text(40,143,'Self-Route',24,'#282349',600,'start')+text(600,143,bill+'k',25,'#282349',700,'end')+
       rect(40,158,92,36,'#178771',5)+line(500,50,500,207,'#403662',3)
     for(let i=0;i<v;i++)svg+=rect(134+i*46,158,43,36,'#ec864f',5)
     return svg+rect(40,228,19,19,'#178771',4)+text(70,246,'First passes',22,'#282349',600,'start')+
       rect(326,228,19,19,'#ec864f',4)+text(356,246,'Full retries',22,'#282349',600,'start')
   },
   readout(v){
     const delta=80-10*v
     return 'With '+v+(v===1?' retry':' retries')+', routing '+(delta===0?'breaks even.':delta>0?'saves '+delta+',000 input tokens.':'uses '+(-delta)+',000 extra input tokens.')
   },
   note:"The made-up costs count only what the program reads.",
 },
 after:"Ten short attempts use 20,000 pieces of text. Four full retries add 40,000 for a total of 60,000. Eight retries bring the total to 100,000, the cost of reading everything from the start."
}
