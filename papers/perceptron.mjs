export default {
 id:'perceptron',year:1958,title:'The Perceptron: A Probabilistic Model for Information Storage and Organization in the Brain',
 authors:'Frank Rosenblatt',source:'https://archive.org/download/sim_psychological-review_1958-11_65_6/sim_psychological-review_1958-11_65_6.pdf',
 intro:"Two spots light up and a small circuit votes for square. Rosenblatt uses this kind of circuit to ask when practice on one flash helps recognize another.",
 sections:[
  {heading:"Which route connects light to a response?",
   text:"Two lit sensors send signals to a little switch called an **association unit**. In the simplified drawing, the first pair activates A1. A1 passes its signal onward to the square response. Watch the signal pass from sensors to a middle unit and then to an answer. The paper studies several ways to wire those links and strengthen some through practice.",
   figure:{h:205,alt:'Light sensors activate association units whose signals support the square or the circle response.',label:'Parts of the signal path revealed',min:1,max:3,step:1,value:3,draw(v,g){
    const {text,line,circle,tag}=g, y=i=>76+i*33
    return text(109,33,'Sensors',23)+text(307,33,'Associate',23)+text(531,33,'Responses',23)
     +[0,1,2,3].map(i=>(v>=2?line(122,y(i),284,y(Math.max(0,i-1)),i<2?'#285db5':'#d9d2ee',i<2?3:2):'')+circle(107,y(i),11,i<2?'#285db5':'#dceaff')).join('')
     +[0,1,2].map(i=>(v===3?line(319,y(i),453,i===0?96:144,i===0?'#00796e':'#ded7ef',i===0?4:2):'')+circle(303,y(i),12,v>=2&&i===0?'#6746ce':'#e6ddff')).join('')
     +tag(530,96,'Square',v===3?'#c8f2e6':'#f2f0f7',v===3?'#00796e':'#555571',139,39,22)+tag(530,145,'Circle','#f2f0f7','#555571',139,39,22)
   },readout:v=>['The first two sensors pick up the flash.','The lit sensors give enough input to activate the first association unit.','The unit that turned on sends a vote for square.'][v-1],note:"Invented three-stage circuit inspired by Figures 1–2."}},
  {heading:"Why does shifting the same flash change its clue?",
   text:"Each toy switch turns on only when the two sensors it reads are both lit. Each lit sensor supplies one point and the cutoff, called a **threshold**, is 2. Slide the flash to the middle pair. Now A1 gets only one point and a different switch gets two. The paper also lets some signals discourage a switch from turning on, while our little circuit only supplies positive points.",
   figure:{h:237,alt:'A pair of lights moves along a sensor row and activates the association unit that reads the matching pair.',label:'Lit pair of sensors',min:1,max:3,step:1,value:1,
    draw(v,g){const {text,circle,line}=g
     return text(320,31,'Two adjacent lights',23)+[0,1,2].map(i=>{
      const x=110+140*i,on=i+1===v
      return line(x,85,x+70,144,on?'#6746ce':'#e4ddf5',on?3:2)+line(x+140,85,x+70,144,on?'#6746ce':'#e4ddf5',on?3:2)
       +circle(x+70,153,19,on?'#6746ce':'#e6ddff')+text(x+70,201,'A'+(i+1),23,on?'#6746ce':'#555571')
     }).join('')+[0,1,2,3].map(i=>circle(110+140*i,68,18,i+1===v||i===v?'#285db5':'#dceaff')).join('')},
    readout(v){return 'Both inputs of association unit '+v+' are lit, so that unit crosses its threshold of two.'},
    note:"Compare the pairs of lights. The same number of lights can turn on a different part of the circuit."}},
  {heading:"Which response gets the stronger net input?",
   text:"In a partly shifted square, suppose A1 and A2 both fire. A1 sends 3 points to square while A2 adds 1 to circle. Square wins in the picture. Move the square signal down to one and the two tie. At zero, circle wins despite A1 being active. The 1958 simplified model lets the stronger response inhibit competing responses and units outside its source set.",
   figure:{h:215,alt:'Two support bars show which response wins when the effectiveness of A1 is changed.',label:'Strength of A1’s square signal',min:0,max:5,step:1,value:3,
    draw(v,g){const {text,rect}=g
     return text(320,31,'Both association clues fire',23)+[['Square',v],['Circle',1]].map(([n,w],i)=>{
      const y=57+i*52
      return text(27,y+26,n,24,'#202238',650,'start')+rect(170,y,348,37,'#f2f0f7',5)+rect(170,y,68*w,37,i?'#285db5':'#6746ce',5)+text(185+68*w,y+26,w,23,i?'#285db5':'#6746ce')
     }).join('')+text(320,197,v===1?'Equal toy totals':v>1?'Square has stronger input':'Circle has stronger input',22)},
    readout(v){return v===1?'The toy scores tie. The strengths alone do not resolve this comparison.':v>1?'Square gets '+v+' versus 1 for circle.':'Circle gets 1 versus zero for square.'},
    note:"Invented response strengths. The totals compare net support rather than probabilities."}},
  {heading:"Which stored strengths can a square reinforce?",
   text:"Present a square while enforcing the square response. The links from active switches can get stronger when they help produce the chosen answer. The paper calls this kind of improvement from feedback reinforcement. In the invented count control, A1 starts at 1 and gains one per repeated presentation, while inactive A3 remains at 1. On a shifted square, the larger connection matters only where the new flash activates that unit again.",
   figure:{h:219,alt:'Training repeats strengthen one active link while an inactive connection stays unchanged in this toy reinforcement rule.',label:'Reinforced square presentations',min:0,max:4,step:1,value:2,
    draw(v,g){const {text,line,circle,tag}=g
     return tag(104,78,'Active A1','#e6ddff','#6746ce',154,44,23)+tag(104,143,'Inactive A3','#f2f0f7','#555571',154,44,23)
      +line(185,78,440,96,'#6746ce',2+v*3)+line(185,143,440,113,'#d5cde6',2)
      +tag(529,103,'Square','#c8f2e6','#00796e',148,47,23)+text(320,192,'A1 strength: '+(1+v)+' · A3 strength: 1',23,'#6746ce')},
    readout(v){return 'A1 starts at 1 and gains one per reinforcement, for '+(1+v)+'. Inactive A3 stays at 1.'},
    note:"Toy uncompensated reinforcement. The paper compares several ways to distribute gains."},
   aside:{title:'What changes when a unit becomes more effective?',ref:'Table 1 and the organization of a perceptron',formula:'Toy input to square = 1 × A1 value + 0 × A3 value',body:"A unit’s current contribution depends on its activity and its stored effectiveness. Multiplying a zero signal by a stronger value still gives zero."}},
  {heading:"What kind of overlap helps on a new square?",
   text:"A similar square should share useful associations with other squares more often than with circles. The paper calls that class-related regularity a **differentiated environment**. Compare it with a randomized setup where class does not predict shared features. Also compare against routine overlap caused by the size of a flash.\nThe paper develops probability curves under its assumptions about wiring and stimuli. The three toy reference levels show the ranking, without representing those measured or derived curves.",
   figure:{h:207,alt:'The same-class marker moves relative to a fixed other-class overlap marker and a reference for usual association activity.',
    label:'Same-class overlap (toy level)',min:1,max:9,step:1,value:8,
    draw(v,g){
     const {text,line,circle}=g
     return line(92,97,548,97,'#c8c2da',3)+circle(184,97,9,'#b52e62')
       +line(322,77,322,118,'#285db5',2)+circle(92+v*46,97,15,'none','#00796e',3.5)
       +text(184,142,'Other class',22,'#b52e62')+text(320,142,'Usual activity',22,'#285db5')
       +text(320,185,v>2?'Same-class overlap is greater':v===2?'The two overlaps are equal':'Other-class overlap is greater',23,'#00796e')
       +text(320,35,'Move the green ring to vary shared activity',22,'#00796e')
    },
    readout:v=>`Same-class overlap is level ${v} and other-class overlap is level 2. ${v>5?'Same-class overlap also exceeds usual activity, matching the favorable ordering.':v>2?'Same-class overlap is higher than other-class overlap but does not exceed usual activity.':v===2?'Shared activity gives no class preference in this toy comparison.':'The comparison favors the other class.'}`,
    note:"Invented overlap levels. Compare within-class activity with both the other-class and ordinary-activity markers."}}
 ],
 takeaway:"Practice can teach the circuit which patterns of lights favor the square. A square it has never seen can still light enough of the same sensors to get the same answer.",
 check:{question:"A1 has the strongest trained square link, but a shifted square lights only A3. How much support does A1 add on that trial? What would change if both fired?",answer:"A1 adds zero while silent, regardless of its learned strength. If the new flash activates both, A1 can carry its reinforced square support to the response stage. That is one way overlap helps the model generalize."}
}
