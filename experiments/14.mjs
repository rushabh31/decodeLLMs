export default {
  heading:"What do the missing model sizes conceal?",
  text:"Look at the invented scores from the smallest and largest models first. The line connects two known points. Reveal the measurements between them and see whether the rise started before the largest model.",
  figure:{
    label:'Checkpoints shown',min:2,max:5,step:1,value:3,h:223,
    alt:"The same endpoint scores are joined by more intermediate observations at later stops.",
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
    note:"This invented curve varies which observations are visible. Actual scores depend on the paper’s models, prompts and tasks.",
    readout:v=>['With only endpoints, the rise could be sharp or gradual.','The middle checkpoint shows performance already rising before the largest run.','The smaller intermediate checkpoint reveals some progress early in the family.','All five measured points are visible. The staggered rise extends over several model sizes.'][v-2]
  },
  after:"The five revealed points show a rise over multiple sizes in this example. A denser set of tests could also locate a sharp change. The two endpoints alone could not decide which pattern took place."
}
