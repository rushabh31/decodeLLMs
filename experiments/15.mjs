export default {
  heading:"Fix one digit and compare the two grades",
  text:"Start with five wrong digits and replace them one by one with digits from 42618. When two are right, three edits remain. When four are right, one edit remains, but the exact-match grade still gives zero. Fix the last digit and compare the two grades.",
  figure:{
    label:'Correct digits',min:0,max:5,step:1,value:3,h:229,
    alt:"The remaining edits decline one at a time. Exact success appears when the last digit agrees.",
    draw(v,g){
      const {text,tag}=g
      const digits='42618'
      return text(25,58,'Target',23,'#202238',650,'start')+Array.from(digits,(d,i)=>tag(183+90*i,50,d,'#dceaff','#285db5',69,43,23)).join('')
        +text(25,119,'Output',23,'#202238',650,'start')+Array.from(digits,(d,i)=>tag(183+90*i,110,i<v?d:'0',i<v?'#c8f2e6':'#ffdeeb',i<v?'#00796e':'#b52e62',69,43,23)).join('')
        +text(182,192,`Exact match ${v===5?1:0}`,24,v===5?'#00796e':'#b52e62')
        +text(474,192,`Edits to fix ${5-v}`,24,'#6746ce')
    },
    note:"One replacement repairs each displayed mismatch. The real experiment counts token edits for generated outputs.",
    readout:v=>`The answer has ${v} matching digits and needs ${5-v} edits. Exact match scores it ${v===5?1:0}.`
  },
  after:"Fixing the fifth digit gives a perfect match. Fixing any of the first four lowers the edit count even when exact match still gives zero. That is how early progress can disappear from a right-or-wrong score."
}
