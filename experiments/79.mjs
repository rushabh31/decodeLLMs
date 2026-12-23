export default {
  heading:"How much overlap keeps a whole label in view?",
  text:"Measure distance from the left edge of the photo and call it x. The label spans x = 44 through 56 in the toy photograph. With the crops meeting at x = 50, each covers six of the label’s twelve units. Increase the shared margin and watch how much of the label each close view includes.",
  figure:{
    label:'Overlap in x units',min:0,max:20,step:2,value:8,h:242,
    alt:"Two crop outlines expand across the seam and cover the label from both sides.",
    note:"The geometry uses equal margins. Molmo gives its encoder overlap context and later removes repeated boundary features.",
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
  after:"An overlap of 12 extends each view six units past the join. Both can now see the full label, from 44 to 56. Extra overlap uncovers no more of this label."
};
