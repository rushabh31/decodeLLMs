export default {
  heading:"How many streams can a group of queries share?",
  text:"The eight toy readers, called query heads, stay on the bottom row. Each reads a key to find relevant past text and a value to bring information back. Pair the readers and count four shared sets of keys and values. Now allow three readers per pair of records. The groups are three, three and two, so there are only three stored sets.",
  figure:{
    label:'Query heads per group',min:1,max:4,step:1,value:2,h:248,
    alt:"All eight query heads remain while the number of stored key and value streams falls.",
    draw(v,g){
      const {text,tag,line,circle}=g
      const count=Math.ceil(8/v), x=i=>71+71*i
      const middle=i=>(x(i*v)+x(Math.min(7,(i+1)*v-1)))/2
      return text(320,28,'Stored key and value streams',23,'#6746ce')
        +Array.from({length:8},(_,i)=>line(middle(Math.floor(i/v)),78,x(i),146,'#aa94e9',3)).join('')
        +Array.from({length:count},(_,i)=>tag(middle(i),62,i+1,'#e6ddff','#6746ce',47,39,21)).join('')
        +Array.from({length:8},(_,i)=>circle(x(i),146,16,'#c8f2e6')+text(x(i),153,i+1,20,'#00796e')).join('')
        +text(320,209,'Eight query heads',23,'#00796e')
    },
    note:"The uneven three-head option is illustrative. Real implementations commonly use equally sized groups.",
    readout:v=>`Grouping up to ${v} query heads per stream leaves ${Math.ceil(8/v)} stored key and value streams for the eight queries.`
  },
  after:"If eight readers each store their own pair of records, there are eight pairs. Grouping them two to a pair cuts that to four. Each reader can still make its own comparison using the pair it shares."
}
