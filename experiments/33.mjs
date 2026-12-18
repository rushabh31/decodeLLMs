export default {
  heading:'Try removing the space between manuals',
  text:"Two toy manuals share an eight-slot batch row length. The blue manual has variable length and the violet manual has five tokens. Change the blue length and compare work with and without padding.\n\nStart with a four-token blue manual and count how many blue blanks would be needed to reach eight positions. The violet manual keeps its five tokens in every state, so three of its blanks are always removable. Move the control to a longer blue manual. The padded layout stays rectangular while the length of the packed layout changes.",
  figure:{
    label:'Blue manual tokens',alt:'The upper batch rows stay fixed in length. The packed lower row shrinks or grows while retaining a boundary.',note:'Packing these toy sequences uses one buffer with separate attention regions.',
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
  after:"The model embeds only the real tokens. Boundary information and per-sequence positions preserve the results that separate processing would produce.\n\nLook for the boundary line to move when the blue length changes. It protects the same separation even though the second manual now starts at a different physical location in the packed array. The attention for each manual still belongs to that manual."
};
