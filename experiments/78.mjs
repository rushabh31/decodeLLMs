export default {
  heading:'Try reshaping twelve image patches into rows',
  text:"Change the number of rows in an invented twelve-patch image. Compare the drawn grid with the flattened decoder stream. Purple squares are patch tokens, teal squares divide rows, and the final amber square closes the image.\nKeep an eye on the patch count as you increase the number of rows. The grid becomes taller and the colored stream stays at twelve purple squares. Teal markers increase because new row boundaries must be recorded. The last amber marker always closes the image.",
  figure:{
    label:'Image rows',min:1,max:4,step:1,value:2,h:238,
    alt:'Twelve squares reflow into taller or wider image grids, and the flattened stream gets more row markers.',
    note:'Pixtral uses special row-break and image-end tokens. It also encodes two-dimensional relations in the vision encoder.',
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
      return v+' rows × '+12/v+' columns. 12 patch tokens plus '+(v-1)+' row markers and 1 end marker gives '+(12+v)+' tokens.';
    }
  },
  after:"Equal patch counts can describe very different pictures. Boundary markers expose the row structure to the decoder even when the patches arrive in one sequence.\nCompare the one-row and four-row examples. They have the same number of patches and different sequence lengths once the markers are included. Even equal length streams can still differ in their position codes and the features representing their content."
};
