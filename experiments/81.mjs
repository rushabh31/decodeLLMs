export default {
 heading:"How far does the extended hand turn?",
 text:"Watch how far a clock hand moves over one interval. Purple turns 90 degrees, a quarter circle. For a passage four times as long, quarter speed gives 22.5 degrees. Use the slider to change how many laps this hand used to make during training. The green hand shows the speed YaRN would choose in this example.",
 figure:{
   label:'Training turns',min:0,max:36,value:16,step:1,h:294,
   alt:"The green angle rises from 22.5° through the ramp to the unchanged 90°.",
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
   note:"Both hands start at twelve. Change the number of turns and keep the amount of extra reading space fixed.",
 },
 after:"At 1 the green hand moves just 22.5 degrees. At 32 it moves the full 90. At 16 it is just below halfway between them, about 55 degrees. The paper blends the two speeds gradually."
}
