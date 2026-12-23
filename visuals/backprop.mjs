export default [
  {
    section:1,refs:[['1',2]],label:'Switch on the rightmost light',min:0,max:1,step:1,value:1,h:263,
    alt:'Six input lights feed two units that detect opposite signs of a mismatch. Their activations determine the final symmetry score.',
    draw(v,g) {
      const {text,circle,line,tag}=g
      const bits=[1,0,1,1,0,v]
      const weights=[14.2,-3.6,7.2,-7.2,3.6,-14.2]
      const z=weights.reduce((s,w,i)=>s+w*bits[i],0)
      const a=[z,-z].map(x=>1/(1+Math.exp(1.1-x)))
      const y=1/(1+Math.exp(8.8*(a[0]+a[1])-6.4))
      return bits.map((b,i)=>{
        const x=67+101*i
        return line(x,71,174,112,'#c8bdee',1.5)+line(x,71,467,112,'#bce8df',1.5)
      }).join('')+bits.map((b,i)=>circle(67+101*i,52,22,b?'#e6ddff':'#f2f0f7')
        +text(67+101*i,60,b,23,'#6746ce')).join('')
        +tag(174,132,'Hidden A: '+a[0].toFixed(2),'#e6ddff','#4935a0',210,43,22)
        +tag(467,132,'Hidden B: '+a[1].toFixed(2),'#c8f2e6','#00796e',210,43,22)
        +line(174,160,319,198,'#6746ce',2)+line(467,160,321,198,'#00796e',2)
        +tag(320,221,'Symmetry score: '+y.toFixed(2),v?'#c8f2e6':'#ffdeeb',v?'#00796e':'#b52e62',263,44,23)
    },
    readout(v) {return v?'Matching halves keep both units near 0.25. The output approaches 0.88.':'The mismatch drives one hidden unit nearly to one and the other near zero. The output falls to about 0.08.'},
    note:'Figure 1 redrawn using its logistic units, biases and weights rounded to a shared mirror pattern. Neither actual hidden activation is exactly zero for a match.'
  },
  {
    section:2,refs:[],label:'Sensitivity of second unit (tenths)',min:-8,max:2,step:1,value:-3,h:228,
    alt:'Two signed contributions combine at a hidden unit. Turning down the second contribution can reverse the total.',
    draw(v,g) {
      const {text,line,arrow,rect}=g
      const x=n=>320+260*n,total=.4+v/10
      return text(320,32,'Combine contributions to one unit',23)+line(84,162,556,162)+line(320,49,320,163)
        +text(83,79,'Path A',22,'#285db5')+arrow(320,75,x(.4),75,'#285db5',4)
        +text(83,134,'Path B',22,'#b52e62')+(v===0?rect(317,123,6,6,'#b52e62',1):arrow(320,129,x(v/10),129,'#b52e62',4))
        +text(x(.4)+42,82,'+0.40',22,'#285db5')
        +text(v<0?x(v/10)+43:x(v/10)+40,135,(v>0?'+':'')+(v/10).toFixed(2),21,'#b52e62')
        +text(320,208,'Total slope: '+total.toFixed(2),24,'#00796e')
    },
    readout(v) {const s=.4+v/10;return 'The combined slope is '+s.toFixed(2)+'. After the hidden activation slope of 0.25, the result is '+(s*.25).toFixed(3)+'.'},
    note:"Toy derivative sum for Equation 7. At second sensitivity −0.4 the two path contributions cancel before the hidden unit’s S-curve."
  },
  {
    section:3,refs:[],label:'Momentum coefficient (tenths)',min:0,max:9,step:1,value:9,h:203,
    alt:'The new weight change combines a fixed gradient step with a varying fraction of the previous step.',
    draw(v,g) {
      const {text,rect,line}=g
      const unit=5600, x=113
      return text(320,33,'New update',24)
        +rect(x,64,.02*unit,47,'#dceaff',6)
        +rect(x+.02*unit,64,.005*v*unit,47,'#c8f2e6',6)
        +line(x,118,x+.065*unit,118)
        +text(170,76,'Current',21,'#285db5')
        +text(170,104,'+0.020',20,'#285db5')
        +text(320,174,'Total change: '+(.02+.005*v).toFixed(3),25,'#00796e')
    },
    readout(v) {return 'Momentum '+(v/10).toFixed(1)+' adds '+(.005*v).toFixed(3)+' from the previous step, for a total '+(.02+.005*v).toFixed(3)+'.'},
    note:"Invented increments in Equation 9. The present downhill step stays +0.02 and the previous change stays +0.05. The control varies how much of the earlier change is retained."
  },
  {
    section:4,refs:[['2',2],['3',2],['4',3]],label:'View of the family-tree experiment',min:1,max:3,step:1,value:1,h:286,
    alt:'Switch between matching family branches, the actual layer widths and qualitative learned representations from the family-tree task.',
    draw(v,g) {
      const {text,tag,line,rect,flow,circle}=g
      if(v===1) {
        const names=[['Arthur','Victoria','Colin'],['Emilio','Lucia','Alfonso']]
        return names.map(([parent,aunt,child],i)=>{
          const x=151+338*i
          return text(x,32,i?'Italian tree':'English tree',23)
            +line(x-62,63,x+62,63,'#6746ce',2)+line(x-62,63,x-62,84,'#6746ce',2)+line(x+62,63,x+62,84,'#6746ce',2)
            +tag(x-62,109,parent,'#e6ddff','#4935a0',104,41,22)+tag(x+62,109,aunt,'#c8f2e6','#00796e',106,41,22)
            +flow(x-62,136,x-62,173)+tag(x-62,203,child,'#dceaff','#285db5',114,43,22)
        }).join('')+text(320,265,'A branch preserves relationships under new names',22)
      }
      if(v===2) {
        const widths=[36,12,12,6,24], labels=['Inputs','Encode','Combine','Decode','Output'], x=i=>65+126*i
        return text(320,35,'Colin + has-aunt',24,'#6746ce')
          +widths.map((w,i)=>rect(x(i)-37,132-w*2,74,w*4,i===4?'#c8f2e6':'#e6ddff',8)
            +text(x(i),140,w,24,i===4?'#00796e':'#6746ce')+text(x(i),240,labels[i],21)
            +(i<4?flow(x(i)+40,132,x(i)+86,132):'')).join('')
          +text(320,272,'The output can mark two people',22,'#00796e')
      }
      return text(24,34,'Three roles among six learned units',23,'#202238',650,'start')
        +[['Family','English or Italian','#e6ddff','#4935a0'],['Generation','Grandparent to child','#dceaff','#285db5'],['Branch','Which side of the tree','#c8f2e6','#00796e']].map(([name,meaning,fill,ink],i)=>{
          const y=79+70*i
          return circle(61,y,17,fill,ink,2)+text(94,y+8,name,23,ink,650,'start')+line(248,y,317,y,ink,2)
            +text(334,y+8,meaning,22,ink,600,'start')
        }).join('')
    },
    readout(v) {return ['Arthur and Victoria are siblings, as are Emilio and Lucia. Colin and Alfonso occupy the corresponding child positions.','The layers have 36, 12, 12, 6 and 24 units. The input splits into 24 people and 12 relation units.','The paper identifies units that distinguish family, generation and branch. These labels summarize their learned weight patterns.'][v-1]},
    note:"Figures 2–4, with selected family members and learned feature interpretations. Trace Colin through the person and relation inputs. Weight magnitudes and some relatives are omitted."
  },
  {
    section:5,refs:[['5',3]],label:'Number of unfolded transitions',min:1,max:3,step:1,value:3,h:235,
    alt:'Reusing a recurrent multiplication unfolds into successive copies of the same weight. Each step uses the output of the previous step.',
    draw(v,g) {
      const {text,tag,flow,line}=g
      return text(320,31,'Same weight each time',24)
        +Array.from({length:v+1},(_,i)=>{
          const x=65+169*i
          return tag(x,121,(2*.5**i).toFixed(i===3?2:1),'#e6ddff','#4935a0',99,50,24)
            +text(x,181,i?'Step '+i:'Start',22)
            +(i<v?flow(x+54,121,x+112,121)+text(x+85,92,'× 0.5',22,'#6746ce'):'')
        }).join('')
        +line(66,198,65+169*v,198,'#00796e',3)
        +text(320,227,'Save the states for the backward pass',22,'#00796e')
    },
    readout(v) {return v===1?'After one transition the state is 1. This copy uses the shared weight.':'After '+v+' transitions the state is '+(2*.5**v)+'. All '+v+' copies use the same adjustable weight.'},
    note:"Figure 5 retold with a toy multiplied state. Follow the saved values across copies of the transition, then use each copy’s contribution to adjust the shared weight once."
  },
  {section:3,refs:[],h:221,label:'Current downhill step (hundredths)',min:-8,max:2,step:1,value:-6,
   alt:'An arrow combines the previous update carried by momentum with a new downhill step that can point the other way.',
   note:"With +0.045 carried by momentum in this toy, switch the gradient step from −0.04 to −0.05 to reverse the direction of the combined update.",
   readout:v=>{
     const net=.045+v/100
     return `New step ${(v/100).toFixed(3)} plus carried step 0.045 gives ${net.toFixed(3)}. The weight moves ${net>0?'up':'down'}.`
   },
   draw:(v,g)=>{
     const {text,rect,arrow,line}=g
     const x=n=>320+n*2100, step=v/100, carry=.045, net=carry+step
     const row=(y,a,b,color)=>Math.abs(a-b)<.00001?rect(x(a)-3,y-3,6,6,color,2):arrow(x(a),y,x(b),y,color,3)
     return line(320,28,320,179,'#d2cce5',2)
       +text(31,56,'Carried step',20,'#285db5',650,'start')+row(50,0,carry,'#285db5')
       +text(31,104,'Current step',20,'#6746ce',650,'start')+row(98,carry,net,'#6746ce')
       +text(31,152,'Net update',20,'#00796e',650,'start')+row(146,0,net,'#00796e')
       +text(320,204,`Change in weight: ${net.toFixed(3)}`,23,'#00796e')
   }},
]
