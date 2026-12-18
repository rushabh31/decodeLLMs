export default {
 id:'perceptron',year:1958,title:'The Perceptron: A Probabilistic Model for Information Storage and Organization in the Brain',
 authors:'Frank Rosenblatt',source:'https://archive.org/download/sim_psychological-review_1958-11_65_6/sim_psychological-review_1958-11_65_6.pdf',
 intro:'Flash a square at a row of light sensors. Can a machine learn the “square” response from repeated examples without keeping a separate copy of each image?',
 sections:[
  {heading:'Send the flash through three groups of units',
   text:'Light switches on part of a simulated retina. Those sensory points send signals to **association units**, then active association units support possible responses. Rosenblatt uses a system with largely statistical wiring to ask how learning can be stored through changes in the effectiveness of connected units. His perceptron is a family of models. We’ll follow a tiny example of the simplified three-stage design.\n\nFollow the first two lit sensors on the left. The sensory stage records which small spots of the retina have received light. It supplies no word for the object that produced it. The middle stage collects signals from groups of sensors. A unit wired to two neighboring spots has a chance to register that both are lit. The last stage turns activity like that into competition between responses.\n\nIn this little circuit, the first two sensors can activate A1 and give “square” some support. That is a clue about the toy input. Two lit dots alone would not be enough to name arbitrary shapes.',
   figure:{h:205,alt:'Light sensors activate association units whose signals support a square or circle responses.',label:'Parts of the signal path revealed',min:1,max:3,step:1,value:3,draw(v,g){
    const {text,line,circle,tag}=g, y=i=>76+i*33
    return text(109,33,'Sensors',23)+text(307,33,'Associate',23)+text(531,33,'Responses',23)
     +[0,1,2,3].map(i=>(v>=2?line(122,y(i),284,y(Math.max(0,i-1)),i<2?'#285db5':'#d9d2ee',i<2?3:2):'')+circle(107,y(i),11,i<2?'#285db5':'#dceaff')).join('')
     +[0,1,2].map(i=>(v===3?line(319,y(i),453,i===0?96:144,i===0?'#00796e':'#ded7ef',i===0?4:2):'')+circle(303,y(i),12,v>=2&&i===0?'#6746ce':'#e6ddff')).join('')
     +tag(530,96,'Square',v===3?'#c8f2e6':'#f2f0f7',v===3?'#00796e':'#555571',139,39,22)+tag(530,145,'Circle','#f2f0f7','#555571',139,39,22)
   },readout:v=>['The first two sensors pick up the flash.','The lit sensors give enough input to activate the first association unit.','The active association unit passes support to the square response.'][v-1],note:'Toy network inspired by Figures 1–2. Only a few of the possible links are drawn.'}},
  {heading:'Turn a pattern of light into active clues',
   text:'Each association unit receives input from its own set of sensory points. Some inputs can excite a unit and others inhibit it. In Rosenblatt’s fixed-threshold model, the unit fires when the net signal reaches its threshold. In our toy, the three association units each need two lights from one designated pair. Shift the light pattern and see which pair is satisfied.\n\nMove the control from the first lit pair to the middle pair. The number of lit spots stays at two. One old spot remains illuminated, but the association unit looking for the first pair no longer gets both of its inputs. A different unit now has enough signal to fire. This gives a readout of which particular arrangement the sensor row saw.\n\nA threshold is a cutoff. Think of a toy cutoff requiring two units of stimulation. If one lit input contributes one, it falls short. Add another excitatory input and the total reaches two. Inhibitory connections can instead subtract from the net stimulation.',
   figure:{h:237,alt:'A pair of lights moves along a sensor row and activates the association unit that reads the matching pair.',label:'Lit pair of sensors',min:1,max:3,step:1,value:1,
    draw(v,g){const {text,circle,line}=g
     return text(320,31,'Two adjacent lights',23)+[0,1,2].map(i=>{
      const x=110+140*i,on=i+1===v
      return line(x,85,x+70,144,on?'#6746ce':'#e4ddf5',on?3:2)+line(x+140,85,x+70,144,on?'#6746ce':'#e4ddf5',on?3:2)
       +circle(x+70,153,19,on?'#6746ce':'#e6ddff')+text(x+70,201,'A'+(i+1),23,on?'#6746ce':'#555571')
     }).join('')+[0,1,2,3].map(i=>circle(110+140*i,68,18,i+1===v||i===v?'#285db5':'#dceaff')).join('')},
    readout(v){return 'Both inputs of association unit '+v+' are lit, so that unit crosses its threshold of two.'},
    note:'Teaching exercise with no inhibitory links. The original model allowed both signs and drew input sets statistically.'}},
  {heading:'Compare the strength of the two responses',
   text:'When several clues fire, the response units collect their signals. For a partly shifted square, suppose A1 and A2 both fire. A1 supports square with strength 3. A2 supports circle with strength 1. Square has the stronger net input. In Rosenblatt’s simplified design, it can then inhibit the competing response and units outside its own source set.\n\nPull the square signal down to one. The toy net support for square now matches the support for circle. A tie gives this simple comparison no clear winner. Pull it to zero and the circle signal is larger even though A1 is still active. You can separate two questions in the figure. First ask which association units fired. Then ask how strongly each of those units supports a response.\n\nA small change to effectiveness can break a tie without changing what the retina saw. This is where a history of practice can change the outcome.',
   figure:{h:215,alt:'Two support bars show which response wins when the effectiveness of A1 is changed.',label:'Strength of A1’s square signal',min:0,max:5,step:1,value:3,
    draw(v,g){const {text,rect}=g
     return text(320,31,'Both association clues fire',23)+[['Square',v],['Circle',1]].map(([n,w],i)=>{
      const y=57+i*52
      return text(27,y+26,n,24,'#202238',650,'start')+rect(170,y,348,37,'#f2f0f7',5)+rect(170,y,68*w,37,i?'#285db5':'#6746ce',5)+text(185+68*w,y+26,w,23,i?'#285db5':'#6746ce')
     }).join('')+text(320,197,v===1?'Equal toy totals':v>1?'Square has stronger input':'Circle has stronger input',22)},
    readout(v){return v===1?'The toy scores tie. The strengths alone do not resolve this comparison.':v>1?'Square gets '+v+' versus 1 for circle.':'Circle gets 1 versus zero for square.'},
    note:'Invented scores. The bars simplify response competition. They are not measured probabilities.'}},
  {heading:'Make an active clue more effective',
   text:'If a training square activates the useful association units while the square response is enforced, a reinforcement rule can increase their effectiveness. A later, similar image may activate some of the same units, and those units now exert more influence. The 1958 paper compares several reinforcement rules. It studies whether practiced flashes are recognized and, separately, whether new flashes from the same class elicit the right response.\n\nAdvance the practice count and watch one link grow while another remains steady. The highlighted input lights the clue on the active link. Reinforcement makes that clue matter more in a subsequent response comparison. The inactive clue has no momentary signal to contribute on the current trial.\n\nNow suppose a later square is slightly displaced. It can borrow this training effect if it still activates a clue whose link was strengthened. If the displacement triggers entirely different clues, the earlier strengthening may add nothing to the new trial’s square support.',
   figure:{h:219,alt:'Training repeats strengthen one active link while an inactive connection stays unchanged in this toy reinforcement rule.',label:'Reinforced square presentations',min:0,max:4,step:1,value:2,
    draw(v,g){const {text,line,circle,tag}=g
     return tag(104,78,'Active A1','#e6ddff','#6746ce',154,44,23)+tag(104,143,'Inactive A3','#f2f0f7','#555571',154,44,23)
      +line(185,78,440,96,'#6746ce',2+v*3)+line(185,143,440,113,'#d5cde6',2)
      +tag(529,103,'Square','#c8f2e6','#00796e',148,47,23)+text(320,192,'A1 strength: '+(1+v)+' · A3 strength: 1',23,'#6746ce')},
    readout(v){return 'A1 starts at 1 and gains one per reinforcement, for '+(1+v)+'. Inactive A3 stays at 1.'},
    note:'Toy gain rule modeled on the paper’s uncompensated case. This differs from the modern signed-linear perceptron update and from backpropagation.'},
   aside:{title:'What changes when a unit becomes more effective?',ref:'Table 1 and the organization of a perceptron',formula:'Toy input to square = 1 × A1 value + 0 × A3 value',body:'An inactive unit contributes zero at that moment even when it has a stored value. An active unit with a greater value has more influence on the response. Different models in the paper allocate reinforcement gains differently.'}},
  {heading:'Ask why learning should carry over',
   text:'A square and a new square need to share useful active clues more often than a square and a circle do. Rosenblatt calls a setting with this kind of systematic similarity a **differentiated environment**.\n\nIn the randomized setting used for comparison, class labels offer no such pattern for a new example. The paper derives probability curves for these settings under assumed wiring, stimulus statistics and learning rules. Its curves help explain the conditions for success rather than measuring a general-purpose image classifier.\n\nSlide the green ring toward the marker for ordinary association activity. Notice the difference between finding any shared signal and finding signal that is especially common within a class. A large flash may overlap many sensors simply because it lights more of the retina. Useful generalization depends on how the amount of shared activity compares with that routine overlap and with a flash from another class.\n\nThe toy levels summarize an ordering, while the paper’s curves examine probabilities under particular assumptions. Changing the sensor wiring, how large the flashes are, or which examples are familiar can change the measured relationship.',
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
    note:'Schematic of the differentiated-environment analysis. The red marker is level 2 and the blue usual-activity reference is level 5. The levels are separate from Rosenblatt’s reported curves.'}}
 ],
 takeaway:'Rosenblatt’s models learn by altering the influence of active connections, and they generalize when related inputs tend to reuse useful activity.',
 check:{question:'What happens if every new square lights association units that never fired during any square training example?',answer:'The reinforced units have no effect on that new input. The toy learner needs some overlap in useful activity between old and new examples for the square response to carry over.\n\nImagine A1 and A2 learned strong square connections but both are silent on the next square. Their current signals are zero, and multiplying either of those by a larger value still gives zero. The learned preference can travel to that square only through clues the new image actually activates.'}
}
