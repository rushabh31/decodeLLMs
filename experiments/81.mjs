export default {
 heading:'Try choosing which clock to slow',
 text:'The slider chooses a **type of clock**. Its number tells you how many complete turns that clock would make across the original training window. Leave the length of our new book fixed at four times the old length.\nFor a fourfold extension, use the ramp from the paper with a lower cutoff of one turn and an upper cutoff of 32. Set how many turns a coordinate pair completed during training. The violet hand shows the original quarter turn for a fixed interval. Watch what happens to that same interval in green.\nThe two dials let you compare the same starting angle before and after the adjustment. At one training turn, divide a quarter turn by four. The green hand should travel 22.5°. At 32 training turns, predict where the green hand will stop before moving the slider.',
 figure:{
   label:'Training turns',min:0,max:36,value:16,step:1,h:294,
   alt:'Two angle diagrams comparing an original quarter turn with a stretched rotation. At 32 or more training turns the arrows match.',
   draw(v,{text,circle,arrow,line,path}){
     const weight=Math.min(1,Math.max(0,(v-1)/31)),speed=.25+.75*weight
     const dial=(x,s,name,c)=>{
       const t=s*Math.PI/2
       return circle(x,119,98,'#f8f6ff',c,3)+line(x,119,x,38,'#b5adc9',3)+
         path('M'+x+' 52A67 67 0 0 1 '+(x+67*Math.sin(t))+' '+(119-67*Math.cos(t)),c,9)+
         arrow(x,119,x+83*Math.sin(t),119-83*Math.cos(t),c,6)+circle(x,119,7,c)+
         text(x,176,+(90*s).toFixed(1)+'°',28,c,700)+text(x,262,name,26)
     }
     return dial(166,1,'Original','#6842ce')+dial(474,speed,'Extended','#007b68')
   },
   readout(v){
     const w=Math.min(1,Math.max(0,(v-1)/31))
     return 'At '+v+(v===1?' turn':' turns')+' the original frequency gets '+Math.round(100*w)+'% of the blend. The new angle is '+ +(90*(.25+.75*w)).toFixed(1)+'°.'
   },
   note:'The new frequency is a blend of the original speed and one quarter of that speed. Both arrows begin at twelve o’clock.'
 },
 after:'Try 0, 16 and 32. Only the middle part of the ramp changes continuously. A small change near either end eventually stops affecting the result.\nAt 16 turns the original speed gets 15 parts out of 31. The other 16 parts use one-quarter speed. That gives (15 + 16 ÷ 4) ÷ 31 = 19 ÷ 31 of the original rotation. Multiply by 90° to get about 55.2°, the angle on the second dial.'
}
