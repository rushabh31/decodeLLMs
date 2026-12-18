export default {
  heading:'Try counting compressed weights and their scales',
  text:'Use blocks of 64 frozen weights. Compare a bare 4-bit code with a 32-bit scale per block and with the paper’s approximate 0.37-bit-per-weight saving from compressing the scale storage. The slider changes how many blocks you store.\nStart with a single block. The codes-only bar counts four bits for every weight, and the next bar adds one 32-bit number. Increase the number of blocks and watch how both bars grow. Each group carries its own scale, so its overhead does not vanish just because the collection gets bigger.',
  figure:{
    label:'Weight blocks',min:1,max:5,step:1,value:3,h:255,
    alt:'Three horizontal memory bars lengthen as more 64-weight blocks are stored with different scale overhead.',
    note:'The third row is an average storage estimate. Actual tensor and kernel memory includes other costs.',
    draw(v,g){
      const widths=[256,288,264.32], names=['Codes only','Plus scales','Double quant.'], colors=['#235cb4','#6141c8','#00796e'];
      let svg=g.text(320,29,'Estimated storage in bits',25);
      for(let i=0;i<3;i++){
        const y=57+i*58, k=widths[i]*v, w=k*.25;
        svg+=g.text(164,y+25,names[i],22,colors[i],600,'end')+g.rect(179,y,w,36,colors[i],6)
          +g.text(191+w,y+25,String(Math.round(k)),22,colors[i],600,'start');
      }
      return svg+g.text(320,242,v*64+' weights in '+v+' block'+(v===1?'':'s'),23);
    },
    readout(v){return v*64+' weights. 4-bit codes use '+v*256+' bits. Adding scales gives '+v*288+' bits, or about '+Math.round(v*264.32)+' with the reported average saving.';}
  },
  after:'Bits per weight should include the metadata required to recover approximate numbers. At model scale even a fraction of a bit per weight matters.\nThe compressed-scale bar is an average estimate using the paper’s reported saving. It counts the storage needed for codes and scales. A GPU training budget must also include activations and arithmetic buffers that appear as the model actually reads those codes.'
};
