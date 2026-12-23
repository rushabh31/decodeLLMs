export default [
 {section:1,refs:[['1',71],['2',72],['3',74]],h:236,label:'Circuit view',min:1,max:3,step:1,value:1,
  alt:'Compare the full circuit, a simplified three-stage circuit and the effect of a dominant response.',
  draw(v,g){
   const {text,circle,line,arrow,rect}=g
   const labels=v===1?['Retina','Projection','Association','Responses']:['Retina','Association','Responses']
   const xs=labels.map((_,i)=>89+i*462/(labels.length-1)),ys=[81,119,157]
   return labels.map((name,i)=>{
    const x=xs[i], count=i===labels.length-1?2:3
    return text(x,204,name,22)+Array.from({length:count},(_,j)=>{
     const y=ys[j],on=v===3?j===0:j<2
     return circle(x,y,13,on?(i===labels.length-1?'#00796e':'#6746ce'):'#e6ddff')
      +(i<labels.length-1?line(x+16,y,xs[i+1]-17,ys[Math.min(j,i===labels.length-2?1:2)],on?'#6746ce':'#e4def1',on?3:2):'')
    }).join('')
   }).join('')+(v===3?arrow(547,49,330,49,'#b52e62',3)+text(432,34,'Feedback inhibits rivals',21,'#b52e62'):'')
  },
  readout(v){return ['The full circuit includes a projection layer between sensory and association stages.','The simpler three-stage version omits the projection layer; source-set wiring supports competing responses.','After a response dominates, negative feedback can suppress rival activity.'][v-1]},
  note:"Schematic comparison of the photo-perceptron and the simplified circuit. Watch where the projection area is bypassed while the association and response stages remain."},
 {section:2,refs:[],h:227,label:'Active units in a beta source set',min:1,max:5,step:1,value:2,
  alt:'A fixed source-set gain is divided among whichever units are active.',
  draw(v,g){const {text,rect,circle}=g
   return text(320,34,'Four units of gain to share',23)
    +Array.from({length:5},(_,i)=>{const x=106+i*107,on=i<v;return circle(x,81,19,on?'#6746ce':'#f2f0f7')
      +rect(x-20,141-(on?14*4/v:0),40,on?14*4/v:1,on?'#00796e':'#e5e1ef',5)
      +text(x,178,on?(4/v).toFixed(2):'0',22,on?'#00796e':'#777389')}).join('')
    +text(320,210,'Per-unit gain falls as more share it',22)
  },
  readout(v){return v+' active units each receive '+(4/v).toFixed(2)+' of the total four, before rounding.'},
  note:"Invented total gain of four under Table 1’s beta rule. Increase the active count and see each member’s share shrink."},
 {section:3,refs:[['4',76],['5',77],['6',77]],h:236,label:'Activation comparison',min:1,max:3,step:1,value:3,
  alt:'Compare the stimulus area, two separated stimuli and two overlapping stimuli that can share activity.',
  draw(v,g){const {text,rect,circle}=g
   const pos=v===1?[128,476]:v===2?[170,470]:[259,365],r=v===1?[38,65]:[68,68]
   return rect(42,45,556,122,'#f2f0f7',8)+pos.map((x,i)=>circle(x,108,r[i],i?'#c8f2e6':'#dceaff',i?'#00796e':'#285db5',2)).join('')
    +(v===3?rect(310,76,20,62,'#6746ce',4):'')+text(320,207,['Vary the illuminated area','Compare two disjoint flashes','Increase the shared retinal area'][v-1],23)
  },
  readout(v){return ['Figure 4 varies illuminated area and threshold-related parameters to calculate activity.','Figure 5 looks at shared association activity even when flashes do not share sensory points.','Figure 6 varies overlap and shows, under the assumed wiring, how overlap can increase common activation.'][v-1]},
  note:"Teaching schematics after Figures 4–6. Compare geometric overlap with the response of an association unit under a specified threshold."},
 {section:4,refs:[['7',79],['8',80],['9',81],['10',81]],h:246,label:'Ideal-environment calculation',min:1,max:4,step:1,value:1,
  alt:'Select qualitative probability trends under changing memory load, activation and reinforcement rules.',
  draw(v,g){const {text,line,path}=g,a=[
   ['Stimuli per response','M91 53Q318 62 347 124T549 186','M91 53Q220 108 252 145T549 186'],
   ['Stimuli per response','M91 53Q250 62 293 125T549 186','M91 58Q173 70 231 128T549 186'],
   ['Baseline fraction active','M91 73Q121 50 280 80T549 186','M91 99Q238 123 406 143T549 186'],
   ['Stimuli per response','M91 54Q226 68 292 132T549 186','M91 57Q157 124 203 157T549 186']
  ][v-1]
   return text(30,33,'Recognition of practiced inputs',23,'#202238',650,'start')+line(91,48,91,190)+line(91,190,549,190)
    +line(91,186,549,186,'#bbc0cf',2)+path(a[1],'#6746ce',4)+path(a[2],'#285db5',3)
    +text(320,228,a[0],23)
  },
  readout(v){return ['Figure 7 shows interference as trained associations per response accumulate.','Figure 8 changes model conditions affecting how rapidly recognition falls toward chance.','Figure 9 varies baseline activation at fixed training load, with multiple association-system sizes.','Figure 10 compares alpha, beta and gamma rules when the number of stimuli linked to a response varies.'][v-1]},
  note:"Schematic trends from Figures 7–10. The chance line is the expected score for unfamiliar balanced random assignments."},
 {section:5,refs:[['11',83]],h:235,label:'Practice items in the teaching sequence',min:0,max:5,step:1,value:3,
  alt:'Two model curves for new and familiar inputs approach a similar learning limit, with the current exposure level marked.',
  draw(v,g){const {text,line,circle,path}=g, x=94+88*v
   const y1=69+108*Math.exp(-0.72*v),y2=69+112*Math.exp(-0.49*v)
   return text(20,30,'Probability of correct response',23,'#202238',650,'start')
    +line(94,58,94,184)+line(94,184,566,184)+line(94,68,566,68,'#ddd7ec',2)
    +[0,1].map(i=>path(Array.from({length:51},(_,j)=>(j?'L':'M')+(94+8.8*j)+' '+(69+(108+4*i)*Math.exp(-(0.72-.23*i)*j/10))).join(' '),i?'#285db5':'#6746ce',3)).join('')
    +line(x,71,x,184,'#c8c0df',2)+circle(x,y1,8,'#6746ce','#fff',2)+circle(x,y2,8,'#285db5','#fff',2)
    +text(192,217,'Practiced examples',21,'#6746ce')+text(459,217,'New class examples',21,'#285db5')
  },
  readout(v){return 'At teaching step '+v+', both curves move toward the same limit. The figure separates familiar-item recognition from generalization to a new item.'},
  note:"Qualitative Figure 11 redraw. The source’s model parameters come from square–circle discrimination, and its curves compare training recognition with generalization."},
 {section:6,refs:[['12',85]],h:214,label:'Number of independent bits that must all be right',min:1,max:10,step:1,value:5,
  alt:'More output bits must all succeed, and the displayed probability falls for a fixed per-bit chance.',
  draw(v,g){const {text,rect}=g
   return text(320,34,'Each bit is right 90% of the time',23)
    +Array.from({length:10},(_,i)=>rect(59+53*i,62,45,33,i<v?'#6746ce':'#eee9f7',5)).join('')
    +rect(57,123,528,29,'#e6ddff',6)+rect(57,123,528*.9**v,29,'#00796e',6)
    +text(320,193,'All bits right: '+(100*.9**v).toFixed(1)+'%',24,'#00796e')},
  readout(v){return 'For '+v+' independent bits, the chance all are correct is 0.9 to the power '+v+', or '+(100*.9**v).toFixed(1)+'%.'},
  note:"Teaching calculation inspired by Figure 12. The per-bit chance stays fixed while every extra bit must also be correct."},
  {
    section:3,refs:[],h:248,
    label:'Shift between the two flashes',
    min:0,max:3,step:1,value:1,
    alt:'Two stimuli light contiguous pairs on the same sensor strip. Each adjacent pair has its own association unit. The strip shows whether the trained unit fires for both stimuli.',
    draw(v,g){
      const {text,rect,line}=g
      const cells=(y,start,ink,fill)=>Array.from({length:5},(_,i)=>rect(220+i*73,y,61,35,i>=start&&i<start+2?ink:fill,6)).join('')
      return text(24,60,'Training flash',23,'#285db5',650,'start')+cells(34,0,'#285db5','#dceaff')
        +text(24,117,'New flash',23,'#6746ce',650,'start')+cells(91,v,'#6746ce','#e6ddff')
        +line(220,144,354,144,'#00796e',3)+line(220,141,220,151,'#00796e',3)+line(354,141,354,151,'#00796e',3)
        +text(286,178,'Trained pair',22,'#00796e')
        +text(320,227,v===0?'A1 fires for both flashes':'A1 fires only for the training flash',23,v===0?'#00796e':'#b52e62')
    },
    readout(v){
      return ['The flashes share both original sensors. The reinforced A1 unit fires for both.','The flashes share one sensor. A1 needs both original lights, so it is silent on the new flash.','The two flashes share no sensor. A1 is silent on the new flash.','The flashes are far apart and A1 is silent on the new flash.'][v]
    },
    note:'Toy fixed-threshold circuit. Sensor overlap is a different quantity from shared association activity, and one shared light is insufficient for this unit.'
  }
]
