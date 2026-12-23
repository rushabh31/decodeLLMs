export default {
  heading:"Move the weight along one fixed bearing",
  text:"The toy arrow [3, 4] has length five. Keep its one-unit direction [0.6, 0.8] fixed. Set length one to see just that direction, then make it longer. Compare how far it reaches right and up without changing the angle.",
  figure:{
    label:'Column magnitude',min:1,max:9,step:1,value:5,h:286,
    alt:"Both components grow in proportion to the magnitude and the angle stays fixed.",
    note:"The experiment isolates magnitude with a two-coordinate column. Direction learning uses a different update.",
    draw(v,g){
      const X=128+.6*v*27,Y=244-.8*v*27;
      return g.line(128,244,435,244,'#a09aaf',2)+g.line(128,244,128,31,'#a09aaf',2)
        +g.line(X,Y,X,244,'#235cb4',2)+g.line(128,Y,X,Y,'#235cb4',2)
        +g.arrow(128,244,X,Y,'#6141c8',5)+g.circle(X,Y,7,'#6141c8','white',2)
        +g.text(383,48,'Fixed unit bearing',23,'#61667a')
        +g.text(440,88,'[0.6, 0.8]',26,'#6141c8')
        +g.text(490,156,'x = '+(.6*v).toFixed(1),23,'#235cb4')
        +g.text(490,198,'y = '+(.8*v).toFixed(1),23,'#235cb4')
        +g.text(170,274,'Weight coordinates',22);
    },
    readout(v){return 'Magnitude '+v+' gives ['+(.6*v).toFixed(1)+', '+(.8*v).toFixed(1)+']. The second coordinate grows by 0.8 for every 0.6 added to the first.';}
  },
  after:"Moving the length changes both coordinates in the same proportion. At length one the arrow reaches [0.6, 0.8]. At five it reaches [3, 4]. It points in the same direction at both settings."
};
