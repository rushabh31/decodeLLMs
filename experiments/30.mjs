export default {
  heading:'Try changing the gap between two arrows',
  text:"This toy RoPE pair starts from two equal unit arrows. The query is at position one, and every position step adds a 30-degree rotation. Move the key farther away and compare their dot product.\n\nPut your finger on the blue query and follow the green key as it turns. The query stays at its first position throughout. Calculate the expected dot product at a gap of three before moving there. Three turns of 30 degrees give a right angle, where neither unit arrow points along the other.",
  figure:{
    label:'Gap in positions',alt:'The key arrow turns farther from the query and their dot product falls.',note:'One toy two-entry plane. Real RoPE heads combine many rotations and distinct content vectors.',
    min:1,max:5,step:1,value:2,h:277,
    draw(v,{text,arrow,path,circle}){
      const a=Math.PI/6,b=(v+1)*a;
      const point=(ang,r)=>[240+r*Math.cos(ang),174-r*Math.sin(ang)];
      const [qx,qy]=point(a,108),[kx,ky]=point(b,108),[x1,y1]=point(a,44),[x2,y2]=point(b,44);
      return text(320,31,'Absolute turns, relative angle',25)+
        path('M'+x1+' '+y1+' A44 44 0 0 0 '+x2+' '+y2,'#b52e62',3)+
        arrow(240,174,qx,qy,'#235cb4',4)+arrow(240,174,kx,ky,'#00796e',4)+circle(240,174,5,'#292540')+
        text(456,113,'Gap '+(30*v)+'°',26,'#b52e62')+text(456,158,'Dot '+Math.cos(v*a).toFixed(2),26)+
        text(177,248,'Query',24,'#235cb4')+text(390,248,'Key',24,'#00796e');
    },
    readout(v){return 'The key turns '+(30*(v+1))+' degrees, versus 30 for the query. The cosine of the '+(30*v)+' degree gap is '+Math.cos(v*Math.PI/6).toFixed(2)+'.';}
  },
  after:"A rotation applied to both arrows shifts their absolute direction without changing this score. Moving only one arrow changes the relative angle.\n\nNow imagine moving both tokens one place to the right. The entire pair of arrows would turn another 30 degrees, and their score would still be zero at that same gap of three. The slider changes the gap rather than moving the whole phrase."
};
