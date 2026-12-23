export default {
  heading:"How many extra marks tell you where the rows end?",
  text:"Reshape twelve patch tiles by changing the row count. Purple cells are the original patches. Teal cells give between-row breaks, and amber marks the image end. The number of patches stays fixed while the number of teal cells rises.",
  figure:{
    label:'Image rows',min:1,max:4,step:1,value:2,h:238,
    alt:"As the grid gets taller the flattened strip gains row markers. The final amber marker appears at every setting.",
    note:"These tiles stand for picture details. Pixtral also uses each tile’s position across and down the page.",
    draw(v,g){
      const cols=12/v, side=25, start=320-cols*side/2;
      let svg=g.text(320,30,'Vision grid',25);
      for(let r=0;r<v;r++) for(let c=0;c<cols;c++) svg+=g.rect(start+c*side,43+r*side,side-3,side-3,'#c9aff4',4);
      const bits=[];
      for(let r=0;r<v;r++){
        if(r) bits.push('#75c8ba');
        for(let c=0;c<cols;c++) bits.push('#c9aff4');
      }
      bits.push('#f4b65c');
      svg+=g.text(320,167,'Flattened image stream',24);
      bits.forEach((fill,i)=>svg+=g.rect(320-bits.length*32/2+i*32,181,28,35,fill,5));
      return svg;
    },
    readout(v){
      return v+(v===1?' row':' rows')+' × '+12/v+' columns. 12 patch tokens plus '+(v-1)+(v===2?' row marker':' row markers')+' and 1 end marker gives '+(12+v)+' tokens.';
    }
  },
  after:"One row needs twelve squares and an end mark, or 13 places. Four rows need three extra breaks, or 16 places. Those breaks tell you how to rebuild the picture."
};
