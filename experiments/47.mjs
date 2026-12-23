export default {
  heading:"How many of six calls should restart?",
  text:"Choose how many of the six calls start from a blank page. The remaining calls go to revising those starts as evenly as possible. Three starts leave three revisions, one each. One start gets all five later calls. Compare the number of distinct ideas with how much work you can do on each.",
  figure:{
    label:'Independent starts',min:1,max:6,step:1,value:3,h:310,
    alt:"The schedule redistributes six generation calls across more or fewer starting paths.",
    note:"One marker is a call, not a measured amount of compute or accuracy.",
    draw(v,g){
      let svg=g.text(320,28,'Six generation calls',25);
      const q=Math.floor(6/v),extra=6%v;
      for(let i=0;i<v;i++){
        const y=59+i*39, n=q+(i<extra?1:0);
        svg+=g.text(116,y+8,'Draft '+(i+1),22,'#235cb4',600,'end');
        for(let j=0;j<n;j++){
          const x=155+j*80;
          if(j) svg+=g.arrow(x-65,y,x-18,y,'#6141c8',3);
          svg+=g.circle(x,y,j===0?14:11,j===0?'#235cb4':'#6141c8','white',2);
        }
      }
      return svg+g.text(320,297,'Blue starts  ·  Violet revisions',23);
    },
    readout(v){const q=Math.floor(6/v),extra=6%v;return v+(v===1?' start':' starts')+' and '+(6-v)+(6-v===1?' revision. ':' revisions. ')+(extra?'The first '+extra+' draft'+(extra===1?' gets':'s get')+' an extra generation call.':'Each draft chain gets '+q+' call'+(q===1?'':'s')+'.');}
  },
  after:"Three starts give three ideas and one revision of each. One start gives only one initial idea and five revisions. Neither allocation can guarantee the best answer."
};
