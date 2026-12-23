export default {
  heading:"Count the cache when twelve queries share fewer streams",
  text:"The toy model always asks twelve questions. Each key and each value contains 64 numbers. At two groups, six questions read each pair of stored records. Add one group and count the new numbers. Each extra group has one key and one value’s worth of storage.",
  figure:{
    label:'KV groups',alt:"Every additional group adds a key–value pair and leaves all twelve queries present.",note:"The chosen group counts divide twelve evenly. Each pair contains 128 numbers.",
    min:1,max:3,step:1,value:2,h:245,
    draw(v,{text,rect,tag}){
      const colors=['#235cb4','#6141c8','#00796e'];
      let art=text(320,31,'12 distinct query heads',25);
      for(let i=0;i<12;i++)art+=rect(40+i*47,55,37,27,colors[Math.floor(i*v/12)],6);
      for(let i=0;i<v;i++){
        const w=542/v;
        art+=tag(48+w*(i+.5),137,'KV pair '+(i+1),'#e9e2f8',colors[i],w-12,47,23);
      }
      return art+text(320,215,String(v*128)+' cached numbers per token',26);
    },
    readout(v){return v+' '+(v===1?'group shares':'groups each share')+' one KV pair across '+(12/v)+' queries. The cache holds '+(v*128)+' numbers per token.';}
  },
  after:"Three groups store 384 numbers for each past text position instead of 1,536 for twelve separate sets. A full memory estimate also counts how many positions there are, how many layers store these numbers, and how much space one number takes."
};
