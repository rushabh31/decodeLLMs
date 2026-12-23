export default {
  heading:"What does the observed word cost?",
  text:"The toy book says “the train left before noon.” The slider changes how likely the model thought “noon” was. A guess of 80% makes the real word less surprising than a guess of 20%. The lower bar measures that surprise as a loss. It uses a logarithm, a calculation that gives about 0.693 for a 50% chance and rises quickly as the chance gets small. Compare the surprise at 20%, 50%, and 80%.",
  figure:{
    label:'Chance of noon (%)',min:10,max:90,step:10,value:50,h:225,
    alt:"The observed word’s probability grows while its negative log loss declines on a different scale.",
    draw(v,g){
      const {text,rect}=g, loss=-Math.log(v/100)
      return text(32,29,'The train left before …',24,'#202238',650,'start')
        +text(32,75,'“noon”',23,'#6746ce',650,'start')
        +rect(169,52,358,29,'#f2edff',5)+rect(169,52,358*v/100,29,'#6746ce',5)
        +text(577,75,v+'%',22,'#6746ce')
        +text(32,134,'Loss',23,'#b52e62',650,'start')
        +rect(169,111,358,29,'#ffdeeb',5)+rect(169,111,358*loss/2.5,29,'#b52e62',5)
        +text(577,134,loss.toFixed(2),22,'#b52e62')
        +text(349,194,'Loss = −log(probability of noon)',23)
    },
    readout:v=>`Assigning noon ${v}% probability gives a next-token loss of ${(-Math.log(v/100)).toFixed(3)}.`,
    note:"The displayed probabilities are invented. The loss is the negative natural logarithm of the probability of the observed token."
  },
  after:"At 50%, the loss is about 0.693. Giving the printed word 20% instead of 10% improves the training score even if the model still thinks ‘dawn’ is the most likely word."
}
