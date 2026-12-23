export default {
  heading:"Will the next block arrive before computation finishes?",
  text:"Set the exchange time to six milliseconds. At four milliseconds of calculation, the next source is still two milliseconds away. At eight milliseconds of calculation, that source arrives two milliseconds before the device needs it. Move between those settings and find the point where neither finishes ahead of the other.",
  figure:{
    label:'Block compute (ms)',alt:"The next step waits for whichever of computation and transfer finishes later.",note:"The timeline illustrates one steady-state round and omits setup and shutdown costs.",
    min:2,max:10,step:2,value:6,h:257,
    draw(v,{text,rect,line}){
      const unit=37,x=172;
      let art=text(320,30,'A single ring step',26);
      for(const [i,[name,n,ink]] of [['Compute',v,'#6141c8'],['Exchange',6,'#235cb4']].entries()){
        const y=65+i*57;
        art+=text(31,y+23,name,23,ink,650,'start')+rect(x,y,unit*n,26,ink,6)+text(x+unit*n+10,y+23,n+' ms',22,ink,650,'start');
      }
      const idle=Math.max(0,6-v);
      if(idle)art+=rect(x+unit*v,65,unit*idle,26,'#e4a4c4',4);
      return art+line(x+unit*Math.max(v,6),54,x+unit*Math.max(v,6),172,'#aaa3bc',2)+text(320,229,idle?'Waiting after math · '+idle+' ms':'Next block ready when needed',24,'#00796e');
    },
    readout(v){return 'Local work takes '+v+' ms. The exchange takes 6 ms. The round takes '+Math.max(v,6)+' ms, with '+Math.max(0,6-v)+' ms of exposed transfer time.';}
  },
  after:"When the calculation finishes before the handoff, the chip waits for the new source. With both taking six milliseconds, that wait disappears. A slower calculation still finishes last, even though the handoff time is the same."
};
