export default {
  heading:'Try training a judge on two replies',
  text:"A reviewer prefers a grounded three-bullet summary to one that invents a deadline. In this toy comparison, set the score of the grounded answer while the other stays at zero. See how the score gap affects the reward model’s predicted preference.\n\nMove the grounded answer’s score from below zero to above zero. The other reply stays at zero, so the horizontal position is also the difference between their scores. At zero the curve lies halfway up the plot. Try advancing from zero to one and then from two to three, and compare how much the predicted preference changes.",
  figure:{
    label:'Grounded reply score',min:-3,max:3,step:1,value:0,h:219,
    alt:'A point travels along the sigmoid curve as the relative score changes.',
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
    note:'The paper’s reward-model objective uses score differences. Adding the same constant to both scores would leave the probability identical.',
    readout:v=>`A score gap of ${v} gives the grounded reply a ${(100/(1+Math.exp(-v))).toFixed(1)}% predicted chance of winning.`
  },
  after:"When the two scores tie, the judge predicts 50 percent. The comparison label pushes the model to raise the preferred reply’s score relative to its rival.\n\nThe curve rises slowly near its upper end, where another point adds relatively little to a prediction that is already very confident. In this experiment the correct preference stays fixed throughout. The control shows how the reward model’s current prediction changes, while real training uses many such labeled comparisons to learn the scoring rule."
}
