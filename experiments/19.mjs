export default {
  heading:"Pair early and late sequence chunks",
  text:"Split the toy text into four chunks and give them to two workers. One gets the first and last, and the other gets the two middle pieces. A later chunk can read more earlier text than the first one, so this pairing mixes more and less work. Try three workers and find the new pair at opposite ends.",
  figure:{
    label:'Context devices',min:1,max:4,step:1,value:3,h:224,
    alt:"Curves identify mirrored chunks belonging to the same device.",
    draw(v,g){
      const {text,line,path,rect}=g
      const colors=['#6746ce','#00796e','#285db5','#b52e62'], slot=544/(2*v)
      const x=i=>48+slot*(i+.5)
      return text(320,28,'Sequence order',23)
        +Array.from({length:v},(_,i)=>{
          const left=x(i),right=x(2*v-1-i),y=89+i*16
          return path(`M${left} 145V${y}H${right}V145`,colors[i],3)
            +rect(left-slot/2+3,145,slot-6,35,colors[i],5)+rect(right-slot/2+3,145,slot-6,35,colors[i],5)
            +text(left,169,i+1,22,'white')+text(right,169,i+1,22,'white')
        }).join('')
        +text(320,212,'Matching numbers share a device',22)
    },
    note:"The drawing assigns query work. The implementation gathers keys and values across ranks before local attention.",
    readout:v=>`${v} context ${v===1?'device receives':'devices receive'} ${2*v} chunks in total, with two mirrored chunks per device.`
  },
  after:"A later group of words has more earlier text to check. Giving one worker an early group and a late group can balance the work across devices without changing the order of the text."
}
