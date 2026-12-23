export default {
  heading:"Which messages leave the queue but stay searchable?",
  text:"Picture three spaces for messages on a desk. Store a copy of each arrival in a notebook. When message four arrives, which message leaves the desk? Now try five messages and compare the desk with the notebook.",
  figure:{
    label:'Messages received',min:1,max:5,step:1,value:3,h:245,
    alt:"The live queue stays bounded while the separately stored message history grows.",
    note:"The capacity in the exercise is measured in messages. The actual system manages token limits and summaries.",
    draw(v,g){
      const names=['Birthday','Meeting','Address','Receipt','Travel'];
      const start=Math.max(0,v-3);
      let svg=g.text(44,34,'Working queue',25,'#202238',600,'start')+g.rect(38,49,564,64,'#f4efff',10);
      svg+=g.text(44,155,'Searchable history',25,'#202238',600,'start')+g.rect(38,169,564,64,'#e6f5f1',10);
      for(let i=0;i<v;i++){
        if(i>=start) svg+=g.tag(139+181*(i-start),81,names[i],'#dfd1ff','#4935a0',156,49,24);
        svg+=g.tag(94+113*i,201,names[i],i<start?'#bfe9dd':'#dff2ee','#146758',103,49,21);
      }
      return svg;
    },
    readout(v){
      const count=Math.min(v,3), archived=Math.max(0,v-3);
      return count+' of 3 working slots in use, '+archived+' earlier '+(archived===1?'message':'messages')+' outside the queue. Recall stores '+v+' '+(v===1?'arrival':'arrivals')+'. '+(v<4?'The birthday is directly visible.':v===4?'Search the older history to recover the birthday.':'Search the older history for either the birthday or meeting.');
    }
  },
  after:"After five arrivals the desk holds the latest three. The first two are still in the notebook. A search can bring one back when the next question needs it."
};
