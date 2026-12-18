export default {
  heading:'Try moving an older message out of working context',
  text:"This invented MemGPT trace has room for three equally sized messages in a queue. Let five messages arrive in order. Log each arrival in recall storage, then evict the oldest message from the live queue when it is full. The real system uses token-based limits and a recursive summary.\nAs the messages arrive, count both rows. On the fourth arrival the live queue still has three positions. The history row has four because it logged the earlier conversation before anything had to be dropped from the current input.",
  figure:{
    label:'Messages received',min:1,max:5,step:1,value:3,h:245,
    alt:'Each message appears in searchable history upon arrival. Older entries drop from the visible working queue when it fills.',
    note:'A message outside the live context needs a retrieval or summary mechanism to influence a later reply.',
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
      return count+' of 3 working slots in use, '+archived+' earlier messages outside the queue. Recall stores '+v+' arrivals. '+(v<4?'The birthday is directly visible.':v===4?'Search the older history to recover the birthday.':'Search the older history for either the birthday or meeting.');
    }
  },
  after:"The fourth arrival displaces the birthday from immediate context. Searching older history can recover it even when attention cannot directly reach it.\nGuess where the birthday goes on the fifth arrival. It stays in recall and outside the queue until a result brings it back. A one-line summary might mention that a birthday was discussed, yet a search is especially useful when the user needs the exact date."
};
