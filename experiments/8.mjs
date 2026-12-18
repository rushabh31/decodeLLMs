export default {
  heading:'Try counting the chance of a passing sample',
  text:"An invented run produced ten candidate programs. Four passed the full test suite. Change the number of distinct candidates sampled uniformly from those ten and see the chance that at least one passes.\n\nSet the control to two candidates and trace the complement. A failed pair must select a failure twice, with five failing choices left after the first one. The panel plots the chance of finding any passing program. It uses the same ten original programs at every setting.",
  figure:{
    label:'Candidates sampled',min:1,max:6,step:1,value:3,h:219,
    alt:'A plot highlights the estimated probability that a randomly chosen candidate set contains a passing program.',
    draw(v,g){
      const {text,line,circle,path}=g
      let miss=1
      const ps=Array.from({length:6},(_,i)=>{miss*=(6-i)/(10-i);return 1-miss})
      const x=i=>112+84*i,y=p=>152-p*99
      const curve=ps.map((p,i)=>(i?'L':'M')+x(i)+' '+y(p)).join('')
      return text(229,31,'At least one program passes',23,'#6746ce')
        +line(81,152,563,152,'#dceaff',2)+path(curve,'#6746ce',3)
        +ps.map((p,i)=>circle(x(i),y(p),v===i+1?10:5,v===i+1?'#00796e':'#6746ce')+text(x(i),182,i+1,21)).join('')
        +text(320,210,`${(100*ps[v-1]).toFixed(1)}% with ${v} sampled`,22,'#00796e')
    },
    readout(v){
      let miss=1
      for(let i=0;i<v;i++) miss*=(6-i)/(10-i)
      return `Sampling ${v} distinct candidates gives a ${((1-miss)*100).toFixed(1)}% chance of at least one pass.`
    },
    note:'Equivalent to one minus the probability of drawing only failures without replacement, as used by the pass-at-k estimator.'
  },
  after:"At two samples the passing chance is 30 out of 45. A real user still needs a test or another way to recognize a passing program.\n\nIncreasing the sample budget lets you include more successful sets. The slope gradually flattens because there are fewer ways for a larger set to consist entirely of failures. Look at the five-candidate point and ask how much a sixth candidate can help when many of the five-member sets already contain a pass."
}
