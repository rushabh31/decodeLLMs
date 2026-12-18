export default {
  heading:'Try connecting the missing checkpoints',
  text:"This invented accuracy curve shows one task at five model sizes. With only the endpoints, the skill seems to switch on. Reveal the intermediate checkpoints to see how measurement density changes that impression.\n\nStart with two visible checkpoints, then reveal three. The leftmost and rightmost dots represent the same observations throughout. A connecting line is useful for following their order, but it stands for no tests in the gaps. When a new dot appears, use its position to see how much of the rise was visible before the final size.",
  figure:{
    label:'Checkpoints shown',min:2,max:5,step:1,value:3,h:223,
    alt:'Intermediate measured points appear along a task score curve between fixed endpoints.',
    draw(v,g){
      const {text,circle,line,path}=g
      const pts=[[91,155],[205,142],[319,110],[433,79],[547,54]]
      const order=[0,4,2,1,3]
      const on=pts.filter((_,i)=>order.indexOf(i)<v)
      const curve=on.map(([x,y],i)=>(i?'L':'M')+x+' '+y).join('')
      return text(203,29,'Toy task accuracy',23,'#6746ce')
        +line(70,167,566,167,'#dceaff',2)+path(curve,'#6746ce',3)
        +on.map(([x,y])=>circle(x,y,8,'#6746ce')).join('')
        +text(111,203,'Smaller models',21)+text(533,203,'Larger models',21)
    },
    note:'This example isolates measurement density. The actual paper compares specific runs and task metrics across model families.',
    readout:v=>['With only endpoints, the rise could be sharp or gradual.','The middle checkpoint shows performance already rising before the largest run.','The smaller intermediate checkpoint reveals some progress early in the family.','All five measured points are visible. The staggered rise extends over several model sizes.'][v-2]
  },
  after:"The end results did not change. Additional measurements support a more detailed story about how the score changes with scale.\n\nAt five checkpoints, a rise that could have happened all at once is spread across more measured sizes in this invented case. A denser sweep can also reveal a sharp change more precisely if one really is present. Either way, close checkpoints tell us more than repeating the original two measurements alone."
}
