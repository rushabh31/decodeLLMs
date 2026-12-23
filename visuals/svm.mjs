export default [
  {
    section:1,refs:[['2',3]],label:'Tilt the separating line (degrees)',min:-30,max:30,step:5,value:0,h:264,
    alt:'Two classes of points sit on either side of a movable line. The closest point limits the width of its empty symmetric band.',
    draw(v,g) {
      const {text,circle,path,line}=g
      const rad=v*Math.PI/180,n=[Math.cos(rad),Math.sin(rad)]
      const a=[[160,80],[217,77],[221,170],[252,124]],b=[[388,124],[418,88],[454,156],[479,124]]
      const distance=(x,y)=>Math.abs((x-320)*n[0]+(y-124)*n[1])
      const m=Math.min(...a.concat(b).map(([x,y])=>distance(x,y)))
      const x=y=>320-(y-124)*n[1]/n[0],d=m/n[0]
      return text(320,28,'Distance to the closest point',24)
        +path('M'+(x(46)-d)+' 46H'+(x(46)+d)+'L'+(x(201)+d)+' 201H'+(x(201)-d)+'Z','none',0,'#e6ddff')
        +line(x(46),46,x(201),201,'#6746ce',3)
        +line(x(46)-d,46,x(201)-d,201,'#9382d5',2)+line(x(46)+d,46,x(201)+d,201,'#9382d5',2)
        +a.map(([x,y])=>circle(x,y,8,'#00796e')+(Math.abs(distance(x,y)-m)<.02?circle(x,y,15,'none','#00796e',2):'')).join('')
        +b.map(([x,y])=>circle(x,y,8,'#b52e62')+(Math.abs(distance(x,y)-m)<.02?circle(x,y,15,'none','#b52e62',2):'')).join('')
        +text(320,236,'Half-width: '+(m/20).toFixed(2)+' toy units',23,'#6746ce')
    },
    readout(v) {
      const r=v*Math.PI/180
      const a=[[160,80],[217,77],[221,170],[252,124],[388,124],[418,88],[454,156],[479,124]]
      const m=Math.min(...a.map(([x,y])=>Math.abs((x-320)*Math.cos(r)+(y-124)*Math.sin(r))))
      return 'At '+v+' degrees, the closest sample is '+(m/20).toFixed(2)+' toy units away.'
    },
    note:"Toy demonstration of Figure 2’s geometry. The margin width is measured perpendicular to the separator. Try tilting far enough to move the limiting point."
  },
  {
    section:2,refs:[['5',14]],label:'Quadratic shape',min:1,max:2,step:1,value:1,h:249,
    alt:'A quadratic decision boundary can form an oval or two separate curves, with influential samples and misclassified points marked.',
    draw(v,g) {
      const {text,circle,rect,path}=g
      const classA=v===1?[[290,114],[329,100],[369,135],[271,151],[365,170],[402,84]]:[[126,120],[178,91],[209,159],[469,88],[479,167],[526,127],[320,91]]
      const classB=v===1?[[165,81],[191,154],[262,70],[388,70],[478,128],[449,174],[299,176]]:[[273,60],[288,108],[326,150],[371,109],[398,176],[384,62],[465,142]]
      const support=v===1?[[271,151],[365,170],[262,70],[388,70]]:[[273,60],[398,176],[209,159],[469,88]]
      const errors=v===1?[[402,84],[299,176]]:[[320,91],[465,142]]
      return rect(91,34,464,165,'#dceaff',9)
        +(v===1?path('M321 53C433 53 462 171 354 191C249 215 203 109 262 70C285 55 302 54 321 53Z','#6746ce',3,'#e6ddff')
          :path('M235 38C285 91 285 143 226 196H423C373 144 374 92 423 38Z','#6746ce',3,'#e6ddff'))
        +classA.map(([x,y])=>circle(x,y,6,'#6746ce')).join('')
        +classB.map(([x,y])=>circle(x,y,6,'#fff','#285db5',2)).join('')
        +support.map(([x,y])=>circle(x,y,12,'none','#00796e',2)).join('')
        +errors.map(([x,y])=>path('M'+(x-10)+' '+(y-10)+'l20 20m0-20-20 20','#b52e62',2.5)).join('')
        +text(320,233,v===1?'One enclosed region':'Two branches bound the center region',22)
    },
    readout(v) {return v===1?'The oval encloses most points of one class. An error is still possible on either side.':'The two curves separate a central region from two outer regions. A degree-two rule can split space this way.'},
    note:"Invented coordinates following Figure 5’s two example shapes. The rings mark illustrative support points. Follow how changing the decision curve changes which grains are close to it."
  },
  {
    section:3,refs:[['1',2],['3',5],['4',6]],label:'Network view',min:1,max:3,step:1,value:1,h:236,
    alt:'Compare a multilayer perceptron with two equivalent ways of describing a support-vector prediction.',
    draw(v,g) {
      const {text,circle,tag,flow,line}=g
      if(v===1) {
        const n=[8,5,3,1],x=i=>103+i*148,y=(i,j)=>104+(j-(n[i]-1)/2)*23
        return text(320,24,'Layered perceptron',23)
          +n.map((len,i)=>i===0?'':Array.from({length:len},(_,j)=>Array.from({length:n[i-1]},(_,k)=>line(x(i-1),y(i-1,k),x(i),y(i,j),'#e4ddf5',1)).join('')).join('')).join('')
          +n.map((len,i)=>Array.from({length:len},(_,j)=>circle(x(i),y(i,j),7,i===3?'#00796e':'#6746ce')).join('')).join('')
          +text(101,221,'Input',22)+text(327,221,'Hidden layers',22)+text(548,221,'Output',22)
      }
      return text(320,32,v===2?'Conceptual route':'Kernel route',23)
        +tag(113,99,'Input x','#e6ddff','#4935a0',124,45,23)
        +flow(179,99,220,99)
        +tag(327,99,v===2?'Map features':'Kernel matches','#dceaff','#285db5',201,45,22)
        +flow(432,99,469,99)
        +tag(548,99,'Sum + bias','#c8f2e6','#00796e',145,45,22)
        +text(320,184,v===2?'Compare with support vectors in feature space':'Compute those same comparisons directly',22,'#6746ce')
    },
    readout(v) {return ['Figure 1 shows learned weighted connections through hidden layers.','Figure 3 first maps the new point and support vectors into the expanded feature space.','Figure 4 replaces explicit expansion with kernel comparisons. The weighted sum gives the same score.'][v-1]},
    note:"Schematic views based on Figures 1, 3 and 4. The two decision diagrams reach a signed vote via the same comparisons, with different groupings of the calculation."
  },
  {
    section:4,refs:[],label:'Second coordinate of grain u',min:0,max:5,step:1,value:1,h:220,
    alt:'A linear dot product of two grain measurements feeds a squared polynomial kernel. Both comparisons update.',
    draw(v,g) {
      const {text,tag,flow,rect}=g
      return text(320,30,'Two measurements per grain',23)
        +tag(127,85,'u = [2, '+v+']','#e6ddff','#4935a0',176,48,24)
        +tag(127,155,'v = [1, 1]','#dceaff','#285db5',176,48,24)
        +flow(219,85,282,113)+flow(219,154,282,126)
        +tag(358,120,'Dot = '+(v+2),'#e6ddff','#4935a0',141,48,24)
        +flow(433,120,471,120)
        +tag(540,120,'K = '+(v+3)**2,'#c8f2e6','#00796e',124,48,24)
        +rect(281,163,306,10,'#e3f0ed',3)+rect(281,163,4.78*(v+3)**2,10,'#00796e',3)
        +text(320,202,'Add 1, then square',23)
    },
    readout(v) {return 'The dot product is '+(v+2)+'. The squared polynomial kernel is '+((v+3)**2)+', the same as the expanded six-number dot product.'},
    note:"Toy grain vectors for Equation 39. Every move changes both the short comparison and the corresponding six-coordinate dot product by the same amount."
  },
  {
    section:5,refs:[['6',15],['7',17],['8',18]],label:'Digit panel',min:1,max:3,step:1,value:1,h:245,
    alt:'Stylized handwritten digit examples compare USPS inputs, USPS training mistakes and selected NIST digit-one test mistakes.',
    draw(v,g) {
      const {text,rect,path}=g
      const glyphs={
        '0':'M27 13C7 26 14 67 29 61C51 52 45 7 27 13Z','1':'M15 31L33 13L29 61M19 62L43 63',
        '4':'M34 12L13 43L46 42M35 24L31 64','5':'M43 15L20 15L19 36Q46 23 43 47Q40 65 16 61',
        '6':'M38 13Q16 28 18 49Q25 73 41 52Q46 33 20 44','7':'M16 17L43 17L26 62',
        '8':'M26 35Q7 7 36 12Q54 25 26 35Q5 50 22 61Q50 69 44 48Z','9':'M34 43Q52 13 28 13Q10 14 16 36Q22 46 34 43L32 64'
      }
      const digits=v===1?['7','4','8','0','1']:v===2?['4','4','8','5']:['1','6','1','9','6']
      const art=v===2?['M37 12L33 62','M35 12L31 63M25 48H39','M31 14Q21 21 39 36L34 63','M15 36H48']:digits.map(n=>glyphs[n])
      return text(320,33,['USPS · labeled examples','USPS · four training mistakes','NIST · selected test mistakes'][v-1],23)
        +digits.map((n,i)=>{
          const x=62+114*i+(v===2?56:0), color=v===1?'#285db5':'#b52e62'
          return rect(x,65,78,90,v===1?'#dceaff':'#ffdeeb',6)
            +'<g transform="translate('+String(x+8)+' 72)">'+path(art[i],color,7)+'</g>'
            +text(x+39,188,'Label '+n,21,color)
        }).join('')
        +text(320,227,v===3?'These are mistakes of the digit-one classifier.':'The label describes what the writer intended.',21)
    },
    readout(v) {return ['Figure 6 shows varied handwriting in the USPS examples.','Figure 7’s training mistakes have labels 4, 4, 8 and 5, even though the marks are difficult to read.','Figure 8 gives 14 mistakes for the digit-one classifier. A mislabeled response to a six or nine is a false positive. Missing a true one is a false negative.'][v-1]},
    note:"Illustrations after Figures 6–8. The selected sketches show the kinds of digits compared in the paper, with fewer examples than Figure 8 and invented pixels."
  },
  {
    section:5,refs:[['9',18]],label:'Benchmark classifier to highlight',min:1,max:5,step:1,value:5,h:274,
    alt:'Compare the original NIST benchmark’s five test-error figures on a single unbroken scale.',
    draw(v,g) {
      const {text,rect,line}=g
      const rows=[['Linear',8.4],['3-nearest neighbors',2.4],['LeNet1',1.7],['LeNet4',1.1],['Support-vector net',1.1]]
      return text(624,27,'Test error',22,'#202238',650,'end')+line(259,37,259,239)
        +rows.map(([name,n],i)=>{
          const y=43+i*40,on=v===i+1
          return text(17,y+23,name,22,'#202238',on?700:600,'start')
            +rect(260,y,n*35,28,on?'#6746ce':'#dceaff',4)
            +text(268+n*35,y+23,n.toFixed(1)+'%',21,on?'#6746ce':'#285db5',650,'start')
        }).join('')
    },
    readout(v) {const a=[['Linear classifier',8.4],['3-nearest neighbors',2.4],['LeNet1',1.7],['LeNet4',1.1],['Support-vector network',1.1]][v-1];return a[0]+' recorded '+a[1].toFixed(1)+'% test error.'},
    note:"Measured results in Figure 9 with a common continuous axis. Compare classifiers on this NIST test. The separate USPS study uses other data."
  },
  {
    section:3,refs:[],h:247,label:'New point on the measurement line',min:0,max:8,step:1,value:5,
    alt:'A new grain moves between two support points. Two signed kernel contributions and their sum change with distance.',
    draw(v,g){
      const {text,rect,circle,line}=g
      const a=Math.exp(-((v-2)**2)/4),b=Math.exp(-((v-6)**2)/4),x=n=>70+n*62.5
      return text(320,29,'Only the two support points contribute',23)
        +line(69,89,572,89)+circle(x(2),89,10,'#285db5')+circle(x(6),89,10,'#b52e62')+circle(x(v),89,17,'none','#6746ce',3)
        +text(x(2),123,'Healthy',21,'#285db5')+text(x(6),123,'Damaged',21,'#b52e62')
        +text(146,164,'Healthy: −'+a.toFixed(2),22,'#285db5')+text(500,164,'Damaged: +'+b.toFixed(2),22,'#b52e62')
        +rect(310-a*146,180,a*146,15,'#285db5',4)+rect(330,180,b*146,15,'#b52e62',4)
        +text(320,231,'Sum '+(b-a).toFixed(2),25,'#6746ce')
    },
    readout(v){const a=Math.exp(-((v-2)**2)/4),b=Math.exp(-((v-6)**2)/4);return 'The signed sum is '+(b-a).toFixed(2)+'. '+(v===4?'The toy score lies on the boundary.':v<4?'The score predicts healthy.':'The score predicts damaged.')},
    note:"Toy radial scores use support points at 2 and 6 and bias zero. The equal and opposite contributions cancel at 4."
  }
]
