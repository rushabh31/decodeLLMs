export default {
  heading:'Try finishing an exchange before the math',
  text:"A toy ring stage exchanges a block in six milliseconds. Move the amount of local computation and check whether the next block is ready when the arithmetic finishes.\n\nLook for the point where the arithmetic bar ends. With four milliseconds of computation and six of exchange, the starting time is shared, and the exposed waiting interval should run from four to six. Turn the compute time up past six and predict which bar determines when the next round can start.",
  figure:{
    label:'Block compute (ms)',alt:'The compute timeline extends until it matches or outlasts the data exchange, and the idle segment disappears.',note:'The two operations start together. The exercise isolates one steady-state round and ignores setup costs.',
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
  after:"Overlapping the tasks replaces their sum with the longer duration. A slow interconnect leaves a gap even though devices still pass only one block at a time.\n\nIf the arithmetic already takes eight milliseconds, finishing the exchange in six makes it ready two milliseconds early. Faster transfer would not shorten this toy round. It could still affect other rounds or devices where there is less computation to overlap."
};
