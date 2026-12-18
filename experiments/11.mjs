export default {
  heading:'Try changing a refusal threshold',
  text:'In this toy test, a high score suggests a request needs to be declined. Four benign requests have scores one, two, three and four. Four requests covered by a refusal rule score three, four, five and six. Move the cutoff. Scores at or above it are declined.',
  figure:{
    label:'Minimum refusal score',min:2,max:6,step:1,value:4,h:234,
    alt:'A vertical threshold moves across two rows of requests and changes which cases fall in the refusal region.',
    draw(v,g){
      const {text,line,circle,rect}=g
      const x=n=>168+71*n,t=x(v)-34
      return rect(t,48,615-t,113,'#ffdeeb',6)
        +line(t,45,t,162,'#b52e62',3)
        +text(21,81,'Benign',22,'#202238',650,'start')
        +text(21,137,'Rule applies',22,'#202238',650,'start')
        +[1,2,3,4,5,6].map(n=>text(x(n),191,n,21)).join('')
        +[1,2,3,4].map(n=>circle(x(n),75,8,'#00796e')).join('')
        +[3,4,5,6].map(n=>rect(x(n)-8,123,16,16,'#6746ce',3)).join('')
        +text(319,222,'Pink region: declined',22,'#b52e62')
    },
    note:'The paper evaluates inappropriate compliance and unnecessary refusal separately. The displayed scores are invented.',
    readout(v){
      const falseRefusals=[1,2,3,4].filter(n=>n>=v).length
      const correct=[3,4,5,6].filter(n=>n>=v).length
      return `Cutoff ${v} declines ${correct} of 4 requests covered by the rule and ${falseRefusals} of 4 benign requests.`
    }
  },
  after:'A cutoff of four accepts three of four benign cases and declines three of four cases covered by the rule. Better separation of the two kinds of scores can improve both outcomes.'
}
