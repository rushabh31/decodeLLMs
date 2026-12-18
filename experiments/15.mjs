export default {
  heading:'Try scoring a nearly correct answer',
  text:"The target is 42618. This invented model copies the first few digits and fills the remaining positions with zeros. Increase the number of correct digits to see which scoring rule notices each improvement.\n\nMove from two correct digits to four. Count the colored boxes that now match the target and notice that the exact grade does not change. The right-hand number asks how many single-digit substitutions remain, so it falls one step each time. Finally move to five and compare which of the two outcomes changes more abruptly.",
  figure:{
    label:'Correct digits',min:0,max:5,step:1,value:3,h:229,
    alt:'Matching digits turn green when they are corrected, while exact match activates only after all five are right.',
    draw(v,g){
      const {text,tag}=g
      const digits='42618'
      return text(25,58,'Target',23,'#202238',650,'start')+Array.from(digits,(d,i)=>tag(183+90*i,50,d,'#dceaff','#285db5',69,43,23)).join('')
        +text(25,119,'Output',23,'#202238',650,'start')+Array.from(digits,(d,i)=>tag(183+90*i,110,i<v?d:'0',i<v?'#c8f2e6':'#ffdeeb',i<v?'#00796e':'#b52e62',69,43,23)).join('')
        +text(182,192,`Exact match ${v===5?1:0}`,24,v===5?'#00796e':'#b52e62')
        +text(474,192,`Edits to fix ${5-v}`,24,'#6746ce')
    },
    note:'Each mismatch here needs one replacement. The paper counts token edits on real model outputs with their tokenizer.',
    readout:v=>`The answer has ${v} matching digits and needs ${5-v} edits. Exact match scores it ${v===5?1:0}.`
  },
  after:"Going from three to four right visibly improves the answer while leaving exact match at zero. Exact match rewards completion of the whole task, while edit distance measures partial progress.\n\nThe display separates progress toward a correct answer from crossing the line that makes it usable. On a scale plot where the number of correct digits improves gradually, the exact grade can conceal that progress until the whole answer becomes acceptable. This is the sort of measurement sensitivity the paper tests on recorded arithmetic outputs."
}
