export default {
  heading:'Try handing nearby and distant tokens to each device',
  text:"The Llama 3 context-parallel scheme splits the input into twice as many chunks as devices. It pairs each early chunk with its mirror at the far end. Choose the number of devices in this toy partition and follow the paired ownership.\n\nStart with two devices and read the chunk labels from left to right. The first and last chunks share device one. The two central chunks share device two. Increase the control to three devices and look at how the new pairs form around the middle. Each curve connects positions assigned to the same hardware worker.",
  figure:{
    label:'Context devices',min:1,max:4,step:1,value:3,h:224,
    alt:'Sequence chunks are colored by device and linked in mirrored pairs from the sequence edges toward the middle.',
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
    note:'§3.3 pairs earlier and later chunks to balance work. The implementation gathers keys and values across ranks before computing local attention.',
    readout:v=>`${v} context ${v===1?'device receives':'devices receive'} ${2*v} chunks in total, with two mirrored chunks per device.`
  },
  after:"A later chunk can attend over a longer prefix than an early one. Pairing across the middle spreads that unequal work more evenly.\n\nThe early chunk has fewer earlier tokens to consult, while the late one has more. Giving each worker one easier and one harder chunk can spread the load more evenly. The model still computes attention across the information it needs from different devices. The picture assigns ownership and schedules work across devices. The archive remains one sequence the model can use."
}
