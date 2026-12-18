export default {
  heading:'Try focusing the file viewer on a bug',
  text:"Move through an invented code viewer with a three-line window. A distance formatter labels raw meters as kilometers on line 5. The toolbar reveals one small window at a time, like a bounded repository tool response.\nMove the first visible line down the file and locate the formatter call whose argument matters. The annotated line on the file map is the one the prose asks you to investigate. It first appears when it fits at the bottom of the viewer.",
  figure:{
    label:'First visible line',min:1,max:5,step:1,value:3,h:225,
    alt:'A rectangular window travels down seven file lines while a pane shows the selected code.',
    note:'This example uses three visible lines for readability. SWE-agent uses a configurable file viewer with more lines by default.',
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
  after:"A bounded view keeps observations focused. Moving the view and running a test later can connect the suspicious call to the reported behavior.\nLine 5 can be visible while its context changes around it. A little earlier context tells you which branch reaches the call. Later lines show the smaller-unit helper. After editing, a test for a value above the threshold can confirm the correct conversion."
};
