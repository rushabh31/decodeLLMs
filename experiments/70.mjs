export default {
  heading:'Try placing dependencies before the code that uses them',
  text:"An invented mini repository has three files. scale.py uses config.py, and report.py uses scale.py. Move the slider to reveal a valid dependency order for a cross-file training sequence.\nRead the arrows as prerequisites for training order. A user of a module comes later in this toy chain. Reveal each file and ask which earlier definition it can now use as evidence for its own lines.",
  figure:{
    label:'Files ordered',min:1,max:3,step:1,value:2,h:245,
    alt:'A dependency chain accumulates active edges and the training strip gains one file tile at each step.',
    note:'The paper uses repository-level dependency analysis. Real repositories can have separate components and import cycles.',
    draw(v,g){
      const files=['config.py','scale.py','report.py'], xs=[116,320,524];
      let svg=g.text(320,32,'Dependency must appear first',25);
      xs.forEach((x,i)=>{
        const included=i<v;
        svg+=g.tag(x,87,files[i],included?'#e2d7fb':'#f2eff8',included?'#4935a0':'#686982',145,49,23);
        if(i<2) svg+=g.arrow(x+80,87,x+124,87,i+1<v?'#694ece':'#c9c2d9',4);
      });
      svg+=g.rect(38,137,564,86,'#e3f4ed',12);
      for(let i=0;i<v;i++) svg+=g.tag(124+i*195,180,files[i],'#b6e7d5','#146758',151,52,23);
      return svg;
    },
    readout(v){
      return ['config.py is first because it has no prerequisite here.','scale.py comes next and can see its configuration dependency earlier in the sequence.','report.py follows scale.py, so both dependencies are available in this order.'][v-1];
    }
  },
  after:"Neighboring files in the training sequence can illustrate real API use across a repository. A dependency order helps make those examples visible to a causal model.\nWhen the report file is added last, both modules it relies on indirectly have already appeared. An unusual call in the report can be explained by the earlier files. A pair of files that import one another would require an additional ordering decision."
};
