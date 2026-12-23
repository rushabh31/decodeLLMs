export default {
  heading:"How many subsets contain at least one pass?",
  text:"Ten toy programs sit in a pool, and four pass all the tests. Pick two different programs. To get no pass, you first need one of six failures out of ten, then one of five failures from nine remaining. Multiply 6/10 by 5/9 to get one third. The rest of the time, about 66.7%, your pair includes a pass.",
  figure:{
    label:'Candidates sampled',min:1,max:6,step:1,value:3,h:219,
    alt:"The trace plots the chance of finding any passing program as the size of a random subset increases.",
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
    note:"The empirical-pool calculation illustrates the paper’s pass-at-k estimator by subtracting the all-failure fraction."
  },
  after:"Thirty of the 45 possible pairs contain a pass. Adding more drafts makes it harder to avoid all four passing ones. This tells you how likely you are to have a good option, before deciding which one to keep."
}
