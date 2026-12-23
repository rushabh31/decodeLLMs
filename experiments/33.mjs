export default {
  heading:"How many blank slots can we remove?",
  text:"Each toy manual gets eight slots when you make both rows the same size. The purple manual uses five and the blue manual starts with four. The other seven slots are empty. Pack the real text into nine slots, then lengthen the blue manual to see how much space remains to save.",
  figure:{
    label:'Blue manual tokens',alt:"The padded matrix stays at sixteen slots while the packed length changes.",note:"The buffer stores separate attention boundaries for the two manuals.",
    min:2,max:8,step:2,value:4,h:270,
    draw(v,{text,rect,line}){
      let art=text(320,31,'Padded batch · 16 slots',24);
      for(let i=0;i<8;i++){
        art+=rect(59+65*i,56,52,23,i<v?'#235cb4':'#eae4f2',5);
        art+=rect(59+65*i,90,52,23,i<5?'#6141c8':'#eae4f2',5);
      }
      art+=text(320,160,'Packed batch · '+(v+5)+' tokens',24);
      const x=(640-42*(v+5))/2;
      for(let i=0;i<v+5;i++)art+=rect(x+42*i,183,37,29,i<v?'#235cb4':'#6141c8',5);
      return art+line(x+v*42-3,172,x+v*42-3,223,'#b52e62',3)+text(320,251,'Attention keeps the marked boundary',23,'#b52e62');
    },
    readout(v){return 'Packing keeps '+v+' blue tokens and 5 violet tokens. It removes '+(11-v)+' empty slots and leaves the attention boundary intact.';}
  },
  after:"At four blue and five purple words, all nine real words fit in the packed record. Making the blue manual longer uses more actual slots, but the system still keeps the two manuals separate."
};
