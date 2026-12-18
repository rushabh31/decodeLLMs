export default {
  heading:'Try putting query heads into groups',
  text:"A toy decoder has eight query heads. Set how many of those heads share one stored key and value stream. Count the distinct streams at each setting. This isolates the cache effect used in grouped-query attention.\n\nCount the top row with one query per group, then set the control to two. Follow the lines down to see that all eight queries are still present. What shrinks is the number of stored streams above them. At three per group the last group is smaller. Dividing eight by three leaves a remainder, so round up to three groups to include every query.",
  figure:{
    label:'Query heads per group',min:1,max:4,step:1,value:2,h:248,
    alt:'Eight query heads fan out from a changing number of cached key and value groups.',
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
    note:'The three-head toy setting puts the remaining two query heads in the final group. Implementations commonly use equally sized groups.',
    readout:v=>`Grouping up to ${v} query heads per stream leaves ${Math.ceil(8/v)} stored key and value streams for the eight queries.`
  },
  after:"When two queries share each stream, this part of the cache has four streams instead of eight. Each query head still makes its own comparison.\n\nIn a live model, count cache memory by multiplying stored vectors by their coordinate width, the number of past positions, the number of layers and the bytes for each coordinate. Sharing a stream reduces one factor in that total. A longer conversation still increases another, so cache savings have to be read together with the context being served."
}
