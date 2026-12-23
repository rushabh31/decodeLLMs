export default {
  heading:"When does the important line come into the viewer?",
  text:"Slide the window until you can see line five. It passes the number of meters to a function that displays kilometers. Where should the program divide by 1,000? Try hiding that line and see what a reader would miss.",
  figure:{
    label:'First visible line',min:1,max:5,step:1,value:3,h:225,
    alt:"The viewer exposes a small span of lines at a time as the first visible line moves.",
    note:"The code and three-line window are illustrative. The paper evaluates larger windows.",
    draw(v,g){
      const lines=['import units','def label(m):','    if m < 1000:','        return meters(m)','    return km_text(m)','def meters(m):','    return str(m)'];
      let svg=g.text(84,32,'File map',24)+g.text(355,32,'Visible source',24)+g.rect(185,54,420,150,'#f4efff',10);
      for(let i=0;i<7;i++){
        const y=51+i*22,start=i>=v-1&&i<v+2;
        svg+=g.rect(32,y,104,16,i===4?'#e94773':start?'#aa90f2':'#ded7eb',3);
      }
      svg+=g.rect(26,46+(v-1)*22,116,71,'none',6,'#6243c0',3);
      lines.slice(v-1,v+2).forEach((line,i)=>{
        svg+=g.text(207,91+i*43,(v+i)+'  '+line,23,v+i===5?'#a22a53':'#33344d',600,'start');
      });
      return svg;
    },
    readout(v){
      return 'Lines '+v+' through '+(v+2)+' are visible. '+(v<3?'Line 5 is outside this view.':v===5?'The suspicious call is the first visible line.':'The view shows the meter value passed directly to the kilometer formatter.');
    }
  },
  after:"A thousand meters make one kilometer. Divide the distance by 1,000 before displaying it in kilometers, then try a walk of known length."
};
