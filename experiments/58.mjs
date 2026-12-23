export default {
  heading:"What becomes visible in more detailed community reports?",
  text:"Start from two broad reports, one for transit and one for parks. Add more to see bus closures and flooded trails. Open the last pair and look for a bridge mentioned on both sides. The connection uses more specific evidence than the broad summaries alone supply.",
  figure:{
    label:'Reports in scope',min:2,max:6,step:2,value:4,h:294,
    alt:"The graph reveals more detailed nodes and edges as more reports enter view.",
    note:"The neighborhoods and count of reports are invented to illustrate the report hierarchy.",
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
  after:"The broad summaries name the subjects, and the next reports name specific disruptions. The last evidence makes the bridge’s shared role visible. The summary can only draw that connection if its reports actually contain it."
};
