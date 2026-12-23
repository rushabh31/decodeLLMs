export default {
  heading:"Count the storage that comes with each block",
  text:"One group has 64 weights. Four bits each give 256 bits for the codes. Count another 32 bits for the group’s original scale. The paper also compresses the scale and saves roughly 0.37 bits per weight on average. Add groups and compare the three counts in the bars.",
  figure:{
    label:'Weight blocks',min:1,max:5,step:1,value:3,h:255,
    alt:"All three estimates grow with block count, with different overhead per block.",
    note:"The third bar estimates average compact scale storage. Live tensor and kernel memory require another budget.",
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
  after:"A group needs a scale as well as one code per stored number. That is why all three totals grow but the line that counts only the codes stays lower than the storage estimates that include scales."
};
