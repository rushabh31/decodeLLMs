export default {
  heading:"Count what a cutoff changes on each side",
  text:"There are four ordinary requests with scores 1, 2, 3, and 4, and four covered by a rule with scores 3, 4, 5, and 6. The toy assistant declines anything at or above the line, called a cutoff. At 4, it declines one ordinary request and three covered requests. Raise the line to 5 and count both kinds again.",
  figure:{
    label:'Minimum refusal score',min:2,max:6,step:1,value:4,h:234,
    alt:"A moving cutoff changes the number of declines in two rows with overlapping toy scores.",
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
    note:"The scores and threshold rule are invented. The paper measures unnecessary refusal and inappropriate compliance separately.",
    readout(v){
      const falseRefusals=[1,2,3,4].filter(n=>n>=v).length
      const correct=[3,4,5,6].filter(n=>n>=v).length
      return `Cutoff ${v} declines ${correct} of 4 requests covered by the rule and ${falseRefusals} of 4 benign requests.`
    }
  },
  after:"At 4, the assistant answers three ordinary requests and declines three covered ones. At 5, it answers all four ordinary requests and declines two covered ones. Because the scores overlap, a single cutoff changes both results."
}
