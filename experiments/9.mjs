export default {
  heading:"How large a gap makes one reply more likely to win?",
  text:"A person prefers the summary that sticks to the notes over one that adds a Friday deadline. Give the Friday reply a fixed score of zero. Move the other score to see how the grader’s predicted preference changes. The S-shaped curve, called a sigmoid, has a steeper middle than ends. Compare a change from zero to one with a change from two to three.",
  figure:{
    label:'Grounded reply score',min:-3,max:3,step:1,value:0,h:219,
    alt:"A marker moves along a sigmoid as the score gap between the two replies changes.",
    draw(v,g){
      const {text,circle,path,line}=g
      const sigmoid=n=>1/(1+Math.exp(-n)),x=n=>320+75*n,y=p=>158-113*p
      const curve=Array.from({length:61},(_,i)=>{
        const n=i/10-3
        return (i?'L':'M')+x(n)+' '+y(sigmoid(n))
      }).join('')
      return text(320,27,'Chance judge prefers grounded reply',23,'#6746ce')
        +line(x(-3),y(.5),x(3),y(.5),'#d2cce5',2)+line(x(0),47,x(0),158,'#d2cce5',2)+path(curve,'#6746ce',4)
        +circle(x(v),y(sigmoid(v)),10,'#00796e')
        +text(x(-3),184,'−3',22)+text(x(0),184,'0',22)+text(x(3),184,'+3',22)
        +text(320,211,Math.round(sigmoid(v)*100)+'% predicted preference',21,'#00796e')
    },
    note:"The competing reply stays at zero. Adding the same offset to both scores would give the same predicted preference.",
    readout:v=>`A score gap of ${v} gives the grounded reply a ${(100/(1+Math.exp(-v))).toFixed(1)}% predicted chance of winning.`
  },
  after:"At an equal score, each draft has a 50% chance of winning in the grader’s estimate. A score difference of one gives the preferred draft about 73%, and two gives about 88%. The reviewer’s original choice stays the same throughout."
}
