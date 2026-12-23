export default [
  {
    section:1,refs:[],label:'Planned collaboration stage',min:1,max:3,step:1,value:1,h:205,
    alt:'Select the proposal’s sequence from circulating work to seminars and small-group research.',
    draw(v,g){
      const {text,rect,flow}=g, items=[['Before summer','Circulate work'],['At Dartmouth','Regular seminars'],['During study','Small groups']]
      return items.map(([a,b],i)=>{
        const x=112+i*208,on=i===v-1
        return rect(x-92,61,184,84,on?'#e6ddff':'#f2f0f7',8)+text(x,91,a,21,on?'#6746ce':'#61667a')+text(x,122,b,21)
          +(i<2?flow(x+94,103,x+112,103):'')
      }).join('')+text(320,181,'The authors’ work plan',23)
    },
    readout(v){return ['Candidates receive the proposal and members exchange prior work.','The group plans regular research seminars.','Participants also work individually and in informal small groups.'][v-1]},
    note:'Schematic chronology from the proposal’s organization section.'
  },
  {
    section:2,refs:[],label:'Shelves per room',min:1,max:6,step:1,value:3,h:225,
    alt:'The two-room search grows at twice the rate of a search constrained to one room.',
    draw(v,g){
      const {text,rect}=g
      return ['Two rooms','One room'].map((name,r)=>{
        const y=67+65*r
        return text(23,y+26,name,23,'#202238',650,'start')+Array.from({length:2*v-r*v},(_,i)=>rect(170+i*34,y,29,39,r?'#c8f2e6':'#e6ddff',4)).join('')
          +text(610,y+26,2*v-r*v,23,r?'#00796e':'#6746ce')
      }).join('')+text(320,201,'One rectangle = one shelf check',22)
    },
    readout(v){return 'The unconstrained search needs up to '+2*v+' checks. The correct room rule reduces that to '+v+'.'},
    note:'Teaching exercise about procedure cost. All checks are assumed equally costly.'
  },
  {
    section:3,refs:[],label:'Stage of interpretation',min:1,max:3,step:1,value:2,h:196,
    alt:'A sensed pattern becomes the concept book and then reaches a lending rule.',
    draw(v,g){
      const {text,tag,flow}=g, stages=['Page edges','Book','Loan item']
      return stages.map((name,i)=>{
        const x=115+i*205
        return tag(x,85,name,i+1===v?'#e6ddff':'#dceaff',i+1===v?'#6746ce':'#285db5',167,51,23)
          +(i<2?flow(x+87,85,x+116,85):'')
      }).join('')+text(320,162,['Observed pattern','Learned category','Rule consequence'][v-1],24,'#00796e')
    },
    readout(v){return ['The helper first observes a pattern of page edges.','The pattern is converted to a category label.','A separate rule allows the label to be used in an inference.'][v-1]},
    note:'Teaching trace connecting three of the proposal’s questions. The transformations are illustrative.'
  },
  {
    section:4,refs:[],label:'Compare an individual research statement',min:1,max:4,step:1,value:1,h:246,
    alt:'Four branches distinguish the individual research interests attached to the shared proposal.',
    draw(v,g){
      const {text,tag,line}=g, names=['Shannon','Minsky','Rochester','McCarthy']
      return tag(320,33,'Individual investigations','#e6ddff','#4935a0',276,43,22)+names.map((name,i)=>{
        const x=83+i*158,on=i+1===v
        return line(320,57,x,113,on?'#6746ce':'#d9d2eb',on?4:2)
          +tag(x,137,name,on?'#c8f2e6':'#f2f0f7',on?'#00796e':'#61667a',140,48,21)
      }).join('')+text(320,212,['Reliable computation and matched environments','Connect actions to their sensory effects','Try departures from known procedures','Describe purposes and environments'][v-1],22)
    },
    readout(v){return ['Shannon starts with simple environments and models adapted to them.','Minsky proposes linking sensory and motor abstractions.','Rochester discusses internal prediction and a controlled hunch.','McCarthy explores descriptions of a machine’s goals and environment.'][v-1]},
    note:'Schematic map of selected ideas from the four statements, rather than a partition of all their interests.'
  },
  {
    section:5,refs:[],label:'Search policy to test',min:1,max:2,step:1,value:2,h:214,
    alt:'A route experiment compares repeating one failed action with trying a known alternative.',
    draw(v,g){
      const {text,path,circle,tag}=g
      return tag(106,105,'Start','#dceaff','#285db5',126,46,23)
        +path('M173 106H255L340 62H467',v===1?'#ba3863':'#d9d2eb',v===1?5:2)
        +path('M255 106L340 151H467',v===2?'#00796e':'#d9d2eb',v===2?5:2)
        +tag(536,62,'Closed','#ffdeeb','#ba3863',124,45,22)
        +tag(536,151,'Book','#c8f2e6','#00796e',124,45,22)
        +text(305,200,v===1?'Repeated choice':'Guided alternative',23)
    },
    readout(v){return v===1?'Reusing this route still reaches a closed room.':'This alternative reaches the book in the toy library. A broader evaluation would test new requests.'},
    note:'Invented test of a guided departure from a known policy. The proposal does not report this result.'
  },
  {
    section:6,refs:[],label:'Budget line under review',min:1,max:4,step:1,value:1,h:243,
    alt:'Selected expense amounts occupy proportional bands in the 1955 proposal’s funding request.',
    draw(v,g){
      const {text,rect}=g, rows=[['Faculty salaries',7200],['Graduate salaries',1400],['Travel and rent',2400],['Other requests',2000]]
      return text(31,30,'Share of itemized $13,000',23,'#202238',650,'start')+rows.map(([name,n],i)=>{
        const y=58+i*43,on=i+1===v
        return text(30,y+21,name,22,'#202238',650,'start')+rect(258,y,n/13000*350,29,on?'#6746ce':'#dceaff',4)
          +text(268+n/13000*350,y+21,'$'+n.toLocaleString('en-US'),21,on?'#6746ce':'#285db5',650,'start')
      }).join('')
    },
    readout(v){const n=[7200,1400,2400,2000][v-1];return '$'+n.toLocaleString('en-US')+' represents '+(100*n/13000).toFixed(1)+'% of the itemized budget.'},
    note:'Requested amounts from the original typescript. Other requests are combined into one category. Itemized amounts sum to $13,000. The printed total is $13,500.'
  },
  {
    section:5,refs:[],h:249,label:'Workroom cases among eight requests',min:0,max:8,step:1,value:2,
    alt:'Eight toy requests can succeed with a room rule plus a fallback. Pink marks misses if the helper never searches the workroom.',
    draw(v,g){
      const {text,rect}=g
      const row=(y,fallback)=>Array.from({length:8},(_,i)=>{
        const found=i<8-v||fallback,x=232+i*49,ink=found?'#00796e':'#b52e62'
        return rect(x,y,42,42,found?'#c8f2e6':'#ffdeeb',6)+text(x+21,y+29,found?'✓':'×',23,ink)
      }).join('')
      return text(23,55,'Search one room',22,'#202238',650,'start')+row(29,false)
        +text(23,119,'Use a fallback',22,'#202238',650,'start')+row(94,true)
        +text(26,172,'Worst-case checks across the 8 toy requests',22,'#202238',650,'start')
        +rect(28,188,(24+3*v)*5,23,'#6746ce',4)
        +text(294,207,24+3*v+' checks with fallback',22,'#6746ce',650,'start')
    },
    readout(v){return 'The one-room rule misses '+v+' of eight requests. With fallback all eight succeed, and the worst-case total rises from 24 to '+(24+3*v)+' checks.'},
    note:"Invented search test inspired by topics 5 and 7. Every failed reading-room search can trigger up to three more checks in the workroom. Compare success counts and worst-case work."
  }
]
