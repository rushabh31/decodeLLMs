export default {
  heading:'Try fitting a recipe under the GPU budget',
  text:'Use the paper’s reported 7B training memory for QLoRA, GaLore, LoRA and full fine-tuning. Set a GPU budget in GB. Among measured recipes that fit, which gives the highest throughput?\nThe vertical cutoff marks the allowed peak memory. A bar ending before that cutoff is a feasible recipe under the displayed measurement. Move from 15 to 16 GB and observe which new choice appears, then move from 16 to 17 GB and see how the answer about throughput changes.',
  figure:{
    label:'GPU budget (GB)',min:5,max:40,step:1,value:16,h:304,
    alt:'A movable memory limit crosses four fixed bars and changes which recipes fit the budget.',
    note:'The values are from Table 4. They are specific to the authors’ measurements and exclude resource demands of other architectures or jobs.',
    draw(v,g){
      const names=['QLoRA','GaLore','LoRA','Full tune'],mem=[7.52,15.43,16.32,38.72],x=n=>138+9.6*n;
      let svg=g.text(320,29,'Measured 7B training memory',25);
      mem.forEach((m,i)=>{
        const y=64+i*46, on=m<=v, color=on?'#00796e':'#ba3863';
        svg+=g.text(124,y+25,names[i],22,'#202238',600,'end')+g.rect(138,y,9.6*m,32,on?'#c8f2e6':'#ffdeeb',5)
          +g.text(x(m)+8,y+25,m.toFixed(2)+' GB',21,color,600,'start');
      });
      return svg+g.line(x(v),47,x(v),250,'#6141c8',3)+g.text(320,286,'Budget '+v+' GB',24,'#6141c8');
    },
    readout(v){return 'At '+v+' GB, '+(v>=39?'full fine-tuning fits. LoRA remains the fastest of these four measured recipes, at 1,954.07 tokens/s.':v>=17?'LoRA gives the highest observed throughput among the shown recipes that fit, at 1,954.07 tokens/s.':v===16?'GaLore barely leads QLoRA at 1,583.77 versus 1,579.16 tokens/s.':v>=8?'QLoRA is the fastest shown recipe that fits, at 1,579.16 tokens/s.':'none of these measured recipes fit.');}
  },
  after:'Peak memory describes which runs are feasible. Throughput helps rank those feasible runs, and task quality is a separate comparison.\nIf two configurations fit, the faster one on this particular table can finish more training tokens each second. It may behave differently on the held-out tickets. These three decisions, fit, speed and reply quality, are separate reasons that a shared configuration view is useful.'
};
