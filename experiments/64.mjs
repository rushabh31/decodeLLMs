export default {
  heading:'Try moving an older message out of working context',
  text:'This invented MemGPT trace has room for three equally sized messages in a queue. Let five messages arrive in order. To make room, move the oldest queue entry to searchable storage. The real system also uses summaries and token-based limits.',
  figure:{
    label:'Messages received',min:1,max:5,step:1,value:3,h:245,
    alt:'Message chips progress from the on-context queue to an indexed outside store as the queue fills.',
    note:'A message outside the live context needs a retrieval or summary mechanism to influence a later reply.',
    draw(v,g){
      const names=['Birthday','Meeting','Address','Receipt','Travel'];
      const start=Math.max(0,v-3);
      let svg=g.text(44,34,'Working queue',25,'#202238',600,'start')+g.rect(38,49,564,64,'#f4efff',10);
      svg+=g.text(44,155,'Searchable history',25,'#202238',600,'start')+g.rect(38,169,564,64,'#e6f5f1',10);
      for(let i=0;i<v;i++){
        const active=i>=start, slot=active?i-start:i;
        svg+=g.tag(139+181*slot,active?81:201,names[i],active?'#dfd1ff':'#bfe9dd',active?'#4935a0':'#146758',156,49,24);
      }
      return svg;
    },
    readout(v){
      const count=Math.min(v,3), archived=Math.max(0,v-3);
      return count+' of 3 working slots in use, '+archived+' earlier messages outside. '+(v<4?'The birthday is directly visible.':v===4?'Search the older history to recover the birthday.':'Search the older history for either the birthday or meeting.');
    }
  },
  after:'The fourth arrival displaces the birthday from immediate context. Searching older history can recover it even when attention cannot directly reach it.'
};
