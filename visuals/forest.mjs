export default [
  {
    section:1,refs:[],label:'Split to score',min:1,max:2,step:1,value:2,h:228,
    alt:'A five-draw sample splits into two leaves. The display weights each leaf impurity by its share of the sample.',
    draw(v,g) {
      const {text,tag,circle,path}=g
      const data=v===1?[[1,1,1],[0,0]]:[[1,1],[1,0,0]]
      return tag(320,33,'Parent impurity 0.480','#e6ddff','#4935a0',258,43,22)
        +path('M320 56V75L152 101M320 75L488 101','#6746ce',3)
        +data.map((group,i)=>{
          const x=152+336*i
          const frac=group.filter(Boolean).length/group.length
          const error=1-frac**2-(1-frac)**2
          return group.map((b,j)=>circle(x+53*(j-(group.length-1)/2),129,17,b?'#00796e':'#b52e62')).join('')
            +text(x,178,group.length+'/5 × '+error.toFixed(3),23)
        }).join('')
        +text(320,216,'Weighted impurity: '+(v===1?'0.000':'0.267'),24,'#00796e')
    },
    readout(v) {return v===1?'Firmness produces two pure leaves. The weighted impurity is zero.':'Speckles leaves one mixed group with three of five draws. Weighted impurity is about 0.267.'},
    note:"Invented counts for tree 1. Follow the duplicate A in each panel. Two pure branches give impurity zero, while the speckles split leaves a mixed group of three."
  },
  {
    section:2,refs:[],label:'Number of trees counted',min:3,max:13,step:2,value:7,h:218,
    alt:'Votes from a sequence of toy trees accumulate. The margin changes when a tree votes for or against the correct label.',
    draw(v,g) {
      const {text,rect,line,circle}=g
      const votes=[1,0,1,0,1,1,0,1,1,0,1,1,0]
      const ys=[91,142]
      return text(19,38,'Independent toy tree votes',23,'#202238',650,'start')
        +text(19,97,'Correct',22,'#00796e',650,'start')+text(19,148,'Wrong',22,'#b52e62',650,'start')
        +line(126,91,606,91,'#e0d9f0',2)+line(126,142,606,142,'#e0d9f0',2)
        +votes.map((b,i)=>circle(142+i*37,ys[1-b],i<v?11:6,i>=v?'#ddd8ea':b?'#00796e':'#b52e62')).join('')
        +text(320,199,'Margin = (correct votes − wrong votes) ÷ '+v,22)
    },
    readout(v) {const n=[1,0,1,0,1,1,0,1,1,0,1,1,0].slice(0,v).filter(Boolean).length;return n+' correct, '+(v-n)+' wrong. Margin '+((2*n-v)/v).toFixed(2)+'.'},
    note:"The dots are invented votes for one known class. Step from 7 to 9 and then 11 trees to see why the finite margin can move in either direction."
  },
  {
    section:3,refs:[['1',30],['2',31],['3',32]],label:'Feature-budget experiment',min:1,max:3,step:1,value:1,h:290,
    alt:'Compare the trends in strength, correlation and error as candidate feature counts increase in the sonar, breast and satellite experiments.',
    draw(v,g) {
      const {text,line,path,circle}=g
      const runs=[
        ['Sonar',50,[.28,.38,.39,.40,.40,.40],[.23,.38,.42,.45,.48,.50],[17,15,16,16.8,17.1,17.5],[18,17,17,18,18.6,19]],
        ['Breast',25,[.87,.88,.88,.88,.88,.88],[.18,.21,.21,.22,.23,.23],[3.0,3.1,3.3,3.5,3.3,3.6],[2.8,3.0,3.1,3.2,3.3,3.2]],
        ['Satellite',25,[.65,.69,.70,.71,.71,.71],[.34,.36,.37,.38,.38,.38],[10.6,9.8,9.5,9.4,9.4,9.2],[9.7,9.1,9.0,8.8,8.8,8.6]]
      ]
      const [name,n,strength,correlation,test,oob]=runs[v-1]
      const errorMax=[25,5,15][v-1]
      const steps=arr=>arr.map((a,i)=>(i?'L':'M')+(125+92*i)+' '+a).join(' ')
      return text(27,30,name,24,'#202238',700,'start')
        +text(122,64,'Strength',21,'#00796e',700)+text(269,64,'Correlation',21,'#285db5',700)
        +line(125,75,125,150)+line(125,150,585,150)
        +path(steps(strength.map(a=>150-75*a)),'#00796e',3)
        +path(steps(correlation.map(a=>150-75*a)),'#285db5',3)
        +text(122,191,'Test error',21,'#b52e62',700)+text(282,191,'Out-of-bag error',21,'#6746ce',700)
        +line(125,201,125,249)+line(125,249,585,249)
        +path(steps(test.map(a=>249-48*a/errorMax)),'#b52e62',3)
        +path(steps(oob.map(a=>249-48*a/errorMax)),'#6746ce',3)
        +text(118,280,'1',22)+text(577,280,n,22)+text(365,280,'Candidate features',22)
    },
    readout(v) {return ['Sonar: strength levels off quickly, correlation continues rising and test error eventually rises.','Breast: strength is almost flat. Error is low with a small number of candidate combinations.','Satellite: strength increases modestly and test error trends down.'][v-1]},
    note:"Approximate readings from Figures 1–3. On Sonar, strength levels off while the correlation of errors continues to rise. Compare within each plot’s own error scale. Breast and Satellite use combinations of inputs."
  },
  {
    section:4,refs:[],label:'Training-label noise experiment',min:1,max:3,step:1,value:1,h:229,
    alt:'Compare reported relative percentage changes in test error when five percent of labels are corrupted.',
    draw(v,g) {
      const {text,line,rect}=g
      const [name,vals]=[['Breast cancer',[43.2,1.8,11.1]],['Sonar',[15.1,-6.6,4.2]],['E. coli',[7.5,7.9,7.8]]][v-1]
      return text(24,33,name,24,'#202238',700,'start')
        +text(613,33,'Relative error change',22,'#202238',650,'end')
        +line(261,51,261,192)
        +['AdaBoost','Forest-RI','Forest-RC'].map((label,i)=>{
          const n=vals[i], y=62+46*i
          return text(24,y+22,label,22,'#202238',650,'start')
            +rect(n<0?261+n*6:261,y,Math.abs(n*6),31,['#b52e62','#00796e','#285db5'][i],4)
            +text(n<0?252+n*6:270+n*6,y+22,n.toFixed(1)+'%',21,'#202238',650,n<0?'end':'start')
        }).join('')
        +text(260,220,'0',21)
    },
    readout(v) {return ['Breast cancer: AdaBoost error increased 43.2%, Forest-RI 1.8%, Forest-RC 11.1%.','Sonar: AdaBoost increased 15.1%, Forest-RI fell 6.6%, Forest-RC increased 4.2%.','E. coli: all three increases were about eight percent.'][v-1]},
    note:"Selected published Table 4 results. Starting from clean-label error as the denominator, breast cancer and E. coli show how differently the same 5% training-label corruption can affect test error."
  },
  {
    section:5,refs:[['4',19],['5',20],['6',21]],label:'Permutation experiment',min:1,max:3,step:1,value:1,h:268,
    alt:'Approximate point plots show the relative increase in error when individual features are shuffled on two diabetes runs and one votes run.',
    draw(v,g) {
      const {text,line,path,circle}=g
      const [label,arr,max,highlight]=[
        ['Diabetes · individual features',[1,34,5,0,4,10,2,14],40,2],
        ['Diabetes · combined features',[0,23,3,-2,-1,3,1,6],30,2],
        ['Congressional votes',[5,8,28,325,10,3,9,-8,18,5,4,4,4,4,4,18],400,4]
      ][v-1]
      const x=i=>83+515*i/(arr.length-1), y=n=>187-130*n/max
      return text(22,30,label,23,'#202238',650,'start')+text(120,61,'Relative error increase after shuffling',21,'#202238',600,'start')
        +line(83,57,83,209)+line(83,187,598,187)
        +text(73,67,max+'%',21,'#202238',650,'end')
        +arr.map((n,i)=>{
          const cx=x(i),cy=y(n),selected=i+1===highlight
          return line(cx,187,cx,cy,selected?'#6746ce':'#c8f2e6',selected?4:2)
            +circle(cx,cy,selected?9:6,selected?'#6746ce':'#00796e')
            +(arr.length===8||i%3===0||i===15?text(cx,240,i+1,20):'')
        }).join('')
    },
    readout(v) {return v===3?'The fourth vote stands out by a large margin. The figure uses a much taller scale.':'Variable 2 is most prominent. The importance ranking is similar across the two diabetes runs.'},
    note:"Approximate readings from Figures 4–6. The ordinate tracks relative error after a feature is shuffled. Congressional vote 4 stands out on its own scale, which goes much higher than either diabetes scale."
  },
  {
    section:6,refs:[],label:'Regression trees averaged',min:1,max:5,step:1,value:3,h:219,
    alt:'Toy tree outputs accumulate to an average weight estimate, which moves as new trees are added.',
    draw(v,g) {
      const {text,line,circle,rect}=g
      const values=[140,160,150,148,152]
      const avg=values.slice(0,v).reduce((a,b)=>a+b)/v
      const x=n=>85+19*(n-135)
      return text(320,37,'Tree predictions in grams',23)
        +line(x(135),105,x(165),105)
        +values.map((n,i)=>circle(x(n),105,10,i<v?'#285db5':'#dceaff','#fff',2)
          +text(x(n),i%2?71:145,n,21,i<v?'#285db5':'#777589')).join('')
        +rect(x(avg)-9,94,18,18,'#00796e',2)
        +text(320,201,'Forest average: '+avg.toFixed(1)+' g',24,'#00796e')
    },
    readout(v) {return 'Mean of '+v+' included predictions is '+([140,160,150,148,152].slice(0,v).reduce((a,b)=>a+b)/v).toFixed(1)+' grams.'},
    note:"The square is the running mean of the included toy predictions. The high and low estimates cancel after two trees, putting the square at 150 g."
  },
  {
    section:3,refs:[],h:262,label:'Apple to evaluate out of bag',min:1,max:5,step:1,value:4,
    alt:'For each apple, only trees whose bootstrap samples excluded it can vote out of bag.',
    draw(v,g){
      const {text,rect,circle}=g
      const seen=[[1,2,3,5],[2,3,4],[1,3,4,5],[1,2,3,5]],votes=['Keep','Reject','Reject','Keep']
      return text(25,31,'Out-of-bag check for apple '+['A','B','C','D','E'][v-1],23,'#202238',650,'start')
        +seen.map((ids,i)=>{
          const y=54+i*49,eligible=!ids.includes(v)
          return rect(24,y,592,39,eligible?'#c8f2e6':'#f2f0f7',7)
            +text(44,y+27,'Tree '+(i+1),22,'#202238',650,'start')
            +text(208,y+27,eligible?'Missed it':'Saw it',22,eligible?'#00796e':'#61667a')
            +circle(340,y+19,6,eligible?'#00796e':'#b9b3ca')
            +text(466,y+27,eligible?votes[i]+' counts':'Vote excluded',22,eligible?'#00796e':'#61667a')
        }).join('')
    },
    readout(v){
      return ['Only tree 2 missed apple A. Its toy vote is reject.','Only tree 3 missed apple B. Its toy vote is reject.','Every displayed tree saw apple C. It has no out-of-bag vote here.','Trees 1 and 4 missed apple D. Two keep votes give keep.','Only tree 2 missed apple E. Its toy vote is reject.'][v-1]
    },
    note:"The mask follows the four earlier bootstrap lists. The votes shown here are invented. Choose D to see which two trees qualify; choose C to see an example with none."
  }
]
