export default {
  heading:"Which measured recipe fits your GPU budget?",
  text:"Imagine your device has a fixed memory limit. Four measured training options for a model with about seven billion learned numbers are shown. GaLore is one option and uses 15.43 GB, so it cannot fit with a budget of 15 GB. Try 16 and then 17. At each setting, look for the fastest option among the ones that fit, measured in text pieces per second.",
  figure:{
    label:'GPU budget (GB)',min:5,max:40,step:1,value:16,h:304,
    alt:"The cutoff changes the feasible set without changing the measured bars.",
    note:"Table 4 gives the reported peak memory and throughput for this specific training setup.",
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
    readout(v){return 'At '+v+' GB, '+(v>=39?'full fine-tuning fits. LoRA remains the fastest of these four shown recipes, at 1,954.07 tokens/s.':v>=17?'LoRA gives the highest observed throughput among the shown recipes that fit, at 1,954.07 tokens/s.':v===16?'GaLore barely leads QLoRA at 1,583.77 versus 1,579.16 tokens/s.':v>=8?'QLoRA is the fastest shown recipe that fits, at 1,579.16 tokens/s.':'none of these measured recipes fit.');}
  },
  after:"At 16 gigabytes, GaLore fits and just beats the compressed option on speed. At 17, LoRA fits and is the fastest of the four shown. Check a different chip or batch with its own measurements."
};
