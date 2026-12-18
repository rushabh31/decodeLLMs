export default {
  heading:'Try adding learned context ahead of a record',
  text:'Imagine one attention operation with two ordinary record positions and up to four prefix positions, all given equal scores for this toy. Slide the prefix length. How much of the total attention share would go to the learned context under this assumption?\nFor two record positions and two virtual positions, equal scores produce four equal shares. The two prefix positions together then receive half the attention in this toy operation. Move to four prefix positions and count six total slots before reading the new fraction.',
  figure:{
    label:'Virtual positions',min:1,max:4,step:1,value:2,h:248,
    alt:'The number of purple virtual-position chips grows and occupies a larger fraction of an attention bar.',
    note:'The purple entries represent trained vectors at one layer. In the real model attention scores vary by head, layer, input and position.',
    draw(v,g){
      const p=v/(v+2);
      let svg=g.text(320,30,'Prefix slots followed by record words',24);
      for(let i=0;i<v+2;i++){
        const virt=i<v,x=72+i*95;
        svg+=g.rect(x-40,61,80,48,virt?'#e6ddff':'#dceaff',8)
          +g.text(x,91,virt?'P'+(i+1):i===v?'Nori':'noodles',22,virt?'#6141c8':'#235cb4');
      }
      return svg+g.rect(42,150,556*p,54,'#6141c8',7)+g.rect(42+556*p,150,556*(1-p),54,'#235cb4',7)
        +g.text(42+278*p,184,(100*p).toFixed(0)+'%',23,'white')
        +g.text(42+556*p+278*(1-p),184,(100*(1-p)).toFixed(0)+'%',23,'white')
        +g.text(320,236,'Prefix share and record share',22);
    },
    readout(v){return v+' of '+(v+2)+' equally scored positions are prefix slots. They receive '+(100*v/(v+2)).toFixed(1)+'% of attention here.';}
  },
  after:'Prefix vectors become extra inputs the pretrained layer can read. Learning their contents and their impact on scores is more consequential than simply making more slots.\nThe prefix’s share grows in this experiment because each new slot adds another equally scored possibility. During actual inference a head can emphasize one virtual position or focus mostly on the record. Added prefix slots influence the number of possibilities, but the trained keys and values determine what those possibilities do.'
};
