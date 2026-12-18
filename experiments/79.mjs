export default {
  heading:'Try preserving a carton label across a crop seam',
  text:"Increase the overlap between two invented shelf crops. Coordinates run from 0 to 100 across the full photograph. A label spans x=44 to x=56 and initially crosses the crop seam at x=50.\nIncrease the overlap until you can see why the carton label fits into one whole crop. The lower bar measures the amount of the label visible in either local view. It stops growing when the entire label is already included.",
  figure:{
    label:'Overlap in x units',min:0,max:20,step:2,value:8,h:242,
    alt:'Crop outlines expand into one another across the label and a small rack below shows how much of it each crop contains.',
    note:'The overlap is symmetrical in this toy example. Molmo combines local crops with a global image view.',
    draw(v,g){
      const x=n=>60+5.2*n, right=50+v/2, left=50-v/2;
      let svg=g.text(320,31,'Two crops over the shelf',25)
        +g.rect(60,55,520,82,'#efeafb',8)+g.rect(x(39),72,114,52,'#db6c80',10)
        +g.rect(x(44),83,x(56)-x(44),27,'#fff3d6',4)+g.line(x(46),96,x(54),96,'#9a4f47',4)
        +g.rect(60,48,x(right)-60,96,'none',6,'#6a4acb',4)
        +g.rect(x(left),53,580-x(left),86,'none',6,'#168b7d',4);
      const covered=Math.min(12,6+v/2);
      svg+=g.text(320,180,'Label length inside either crop',23)
        +g.rect(143,195,354,25,'#f0edf8',6)+g.rect(143,195,354*covered/12,25,'#76c5b4',6);
      return svg;
    },
    readout(v){
      const n=Math.min(12,6+v/2);
      return 'Overlap '+v+' units. Each crop contains '+n+' of the label’s 12 units. '+(n<12?'Neither view sees it whole.':'Both crop views retain the full label.');
    }
  },
  after:"At 12 units of overlap, a complete copy of the label appears within each crop. The local details can supply text evidence that is too small in the global view.\nA little overlap can improve both views while still leaving portions of the label cut off. At twelve units in the toy setup, each crop contains the full twelve-unit label. The global view still helps place that local text on the shelf."
};
