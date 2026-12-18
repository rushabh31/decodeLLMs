export default {
  heading:'Try sharing a 12-head cache',
  text:"Each toy query head has 64 numbers in its key and 64 in its value. Change how many groups share those arrays and count how many numbers the cache keeps per token.\n\nAt two groups, trace the first six colored query boxes to one key and value pair and the remaining six to the other pair. Each pair still holds 128 numbers in the toy layer. Predict whether the cache grows by 64, 128 or 256 numbers when you add another group before moving the control.",
  figure:{
    label:'KV groups',alt:'The shared cache grows as more groups need their own key and value pair.',note:'Each query head remains independent. The slider uses group counts that divide 12.',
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
  after:"Full multi-head attention would keep twelve pairs, or 1,536 numbers. The three-group case keeps 384 numbers while the layer still forms twelve query heads.\n\nAdding a group introduces one key and one value vector, or 128 numbers here. It divides the existing queries into smaller sharing sets and does not add query heads. To estimate a full cache, repeat this per-token calculation across every stored position and every layer with the same dimensions."
};
