export default {
  heading:"How much does the dot product change with the gap?",
  text:"Set one toy arrow 30° farther around the circle for every step of separation. A three-place gap gives 90°, a right angle, and the alignment score is zero. Try a gap of four. Does the score go above or below zero when the arrows point partly away from one another?",
  figure:{
    label:'Gap in positions',alt:"A query offset rotates one arrow away from the reference and changes their alignment score.",note:"The diagram uses one two-coordinate plane and displays angle magnitude. Real heads combine pairs with distinct orientations and frequencies.",
    min:1,max:5,step:1,value:2,h:277,
    draw(v,{text,arrow,path,circle}){
      const a=Math.PI/6,b=(v+1)*a;
      const point=(ang,r)=>[240+r*Math.cos(ang),174-r*Math.sin(ang)];
      const [qx,qy]=point(a,108),[kx,ky]=point(b,108),[x1,y1]=point(a,44),[x2,y2]=point(b,44);
      return text(320,31,'Absolute turns, relative angle',25)+
        path('M'+x1+' '+y1+' A44 44 0 0 0 '+x2+' '+y2,'#b52e62',3)+
        arrow(240,174,qx,qy,'#235cb4',4)+arrow(240,174,kx,ky,'#00796e',4)+circle(240,174,5,'#292540')+
        text(456,113,'Gap '+(30*v)+'°',26,'#b52e62')+text(456,158,'Dot '+Math.cos(v*a).toFixed(2),26)+
        text(177,248,'Earlier key',24,'#235cb4')+text(390,248,'Later query',24,'#00796e');
    },
    readout(v){return 'The later query turns '+(30*(v+1))+' degrees, versus 30 for the earlier key. The alignment score for the '+(30*v)+' degree gap is '+Math.cos(v*Math.PI/6).toFixed(2)+'.';}
  },
  after:"Moving both words together adds the same turn to both arrows. The angle between them changes only if the gap changes, and that changes the part of the match the arrows illustrate."
};
