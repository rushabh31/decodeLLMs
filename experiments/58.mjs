export default {
  heading:'Try widening the community-summary view',
  text:'A meeting archive has two invented parent communities, transit and parks. Move through three stages of the global answer. Open more detailed reports to discover the link between their flooding and access problems.\nAt two reports, the transit and parks topics are visible as broad categories. At four, the detail about bus closures and flooded trails appears. Predict which additional connection might tie them together before moving to the last setting. The bridge link is a detail produced by reading more specific source material.',
  figure:{
    label:'Reports in scope',min:2,max:6,step:2,value:4,h:294,
    alt:'A graph expands from two top summaries to four and six named reports, adding a shared bridge link.',
    note:'The toy combines progressively deeper reports to reveal information. The paper benchmarks separate hierarchy levels at a time.',
    draw(v,g){
      let svg=g.text(320,28,'Reports available to answer the query',24)
        +g.tag(145,73,'Transit','#dceaff','#235cb4',161)+g.tag(495,73,'Parks','#c8f2e6','#00796e',161);
      if(v>=4) svg+=g.arrow(145,103,145,133,'#235cb4',3)+g.arrow(495,103,495,133,'#00796e',3)
        +g.tag(145,164,'Bus closures','#dceaff','#235cb4',181)+g.tag(495,164,'Trail floods','#c8f2e6','#00796e',181);
      if(v===6) svg+=g.arrow(145,191,145,218,'#235cb4',3)+g.arrow(495,191,495,218,'#00796e',3)
        +g.tag(145,249,'Bridge detour','#e6ddff','#6141c8',181)+g.tag(495,249,'Bridge runoff','#e6ddff','#6141c8',181)
        +g.arrow(244,249,395,249,'#6141c8',4);
      return svg;
    },
    readout(v){return v===2?'Two high-level summaries expose transport and park issues.':v===4?'Four reports identify the specific effects, bus closures and flooded trails.':'Six reports reveal that both problems concern the same bridge, but supporting that connection takes more context.';}
  },
  after:'Broad reports can provide coverage at lower cost. Finer reports can add connections that were compressed away, while also increasing query-time reading.\nThe experiment lets extra reports appear together to expose the missing relationship. In the paper, individual hierarchy levels are compared as different query-time settings. The next level of detail supplies more material, while the final answer still has to choose what to include.'
};
