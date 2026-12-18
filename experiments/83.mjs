export default {
 heading:'Find the point where routing costs more',
 text:'Try ten questions. Every short pass takes 2,000 input tokens. Every full pass costs another 10,000. These are example budgets. Move the slider until routing costs as much as reading the whole file ten times.\nThe upper bar is the reference cost. Ten questions multiplied by 10,000 tokens each gives 100,000, written as 100k. The lower bar starts with a green section. All ten questions have to go through the first pass, even if the answer is “unanswerable” ten times.\nEach orange block adds the cost of reading the whole file for one question. Start at four retries. Add the cost of ten short passes to the cost of four full readings. Which part of the bar will move when you ask for one more retry?',
 figure:{
   label:'Full retries',min:0,max:10,step:1,value:4,h:272,
   alt:'Ten short prompts cost twenty thousand tokens together. The hybrid bar meets the full-reading cost at eight retries and exceeds it at nine.',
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
   note:'The vertical line marks the cost of ten full readings. The green portion is paid even when every question needs a retry.'
 },
 after:'Four retries cost 40,000 tokens. Together with the initial 20,000, the bill is 60,000. There is room for four more orange blocks before the bars finish at the same point.\nEight retries leave no input savings. With fewer retries you still need to measure answer quality. Rejecting fewer questions saves money even when the reader is simply overconfident.\nYou could make a system look very cheap by forcing it to answer from whatever it found. Score its answers against the meeting record as well as counting tokens. This is how you tell a saving from a mistake that went undetected.'
}
