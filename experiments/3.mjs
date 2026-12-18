export default {
  heading:'Try predicting the missing word',
  text:'In this invented training example, the story continues “the train left before noon.” Change the probability the model gives to “noon,” the observed answer. Follow the cost assigned to that one prediction.',
  figure:{
    label:'Chance of noon (%)',min:10,max:90,step:10,value:50,h:225,
    alt:'A probability bar for the observed token grows as its loss decreases on a separate scale.',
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
    note:'Toy probabilities. The logarithm uses base e, matching the usual negative log-likelihood convention.'
  },
  after:'At 50 percent the loss is about 0.693. Even if another continuation remains possible, increasing probability on the observed token lowers the training loss.'
}
