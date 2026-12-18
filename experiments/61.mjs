export default {
  heading:'Try separating repetition from verification',
  text:'Reveal more samples from an invented archive assistant. Every answer repeats the same opening date, 1910. The archival register independently says 1920. Can repeated agreement rescue the claim?\nThe upper row shows the generated samples. The lower row shows a document from outside the model. Start by noticing that the document stays fixed as samples are added. Then predict what the fifth generation changes about your ability to judge the date.',
  figure:{
    label:'Samples to inspect',min:1,max:5,step:1,value:3,h:252,
    alt:'Matching 1910 answers accumulate, but the document confirming 1920 stays fixed on a separate evidence line.',
    note:'Self-consistency is an uncertainty cue. A source-based check can catch a systematic error that sample agreement cannot.',
    draw(v,g){
      let svg=g.text(320,29,'Repeated answers to the same question',24);
      for(let i=0;i<5;i++){
        const x=104+i*108;
        svg+=g.rect(x-42,61,84,51,i<v?'#e6ddff':'#f6f5fb',8)
          +g.text(x,95,i<v?'1910':'·',25,i<v?'#6141c8':'#61667a');
      }
      return svg+g.rect(53,143,534,57,'#dceaff',10)+g.text(320,179,'Archive register: opened in 1920',25,'#235cb4')
        +g.text(320,239,'All sampled dates contradict the record',23,'#ba3863');
    },
    readout(v){return v+' of '+v+' samples say 1910. '+(v===1?'This one claim conflicts':'All '+v+' claims conflict')+' with the independent register.';}
  },
  after:'These samples reveal no disagreement, yet the source resolves the conflict. Treat stable wording as a reason to inspect evidence rather than as evidence itself.\nAll five answers agree with one another and disagree with the independent register. To decide which to trust, examine the authority and meaning of the record, including whether the entry describes this archive and its original opening rather than a later change.'
};
