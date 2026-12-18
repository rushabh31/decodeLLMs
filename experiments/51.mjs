export default {
  heading:'Try changing a column’s magnitude on its own',
  text:'Start with the invented column [3, 4]. Its unit bearing is [0.6, 0.8]. Set a magnitude from 1 to 9 and see which coordinate changes more while the bearing is fixed.\nThe arrow’s head moves along one straight line when you drag the magnitude control. At length five it ends at [3, 4]. Predict both coordinates if the length is reduced to one, then compare them with the readout. The arrow’s angle is the feature of this picture that should stay constant.',
  figure:{
    label:'Column magnitude',min:1,max:9,step:1,value:5,h:286,
    alt:'A two-dimensional weight column grows along one bearing, with two component lengths updating together.',
    note:'DoRA can separately change this bearing through a normalized low-rank direction update. This view isolates the magnitude parameter.',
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
  after:'The ratio of the coordinates stays fixed while scale changes. Rotate through the directional component when that ratio itself needs to change.\nChanging the length can make the second coordinate grow by more absolute units than the first because the initial bearing has a larger second component. Neither coordinate has been given a separate direction change. Removing the shared scale always leaves the same proportions.'
};
