export default {
  heading:'Try filling a gap with the suffix visible',
  text:"Reveal the formatted prompt for an invented StarCoder infill example. The prefix starts a key-cleaning function. The suffix returns clean_key. Only the generated middle should become new source code.\nRead the left panel as model input and the right panel as the original file. After revealing the suffix, predict which name the generated assignment must define. The middle marker tells the model what kind of source to produce next.",
  figure:{
    label:'Prompt pieces shown',min:1,max:4,step:1,value:2,h:252,
    alt:'Marked prompt rows are revealed in model reading order, then an arrow places the new assignment into the file gap.',
    note:'This demonstrates prefix-suffix-middle formatting. The paper also presents other formatting orders and ordinary continuation.',
    draw(v,g){
      const pieces=['def clean(key):','return clean_key','clean_key = key.strip()'];
      const labels=['PREFIX','SUFFIX','MIDDLE'];
      let svg=g.text(280,31,'Model receives',25)+g.text(515,31,'File order',25);
      pieces.forEach((s,i)=>{
        const y=49+i*61,visible=v>i;
        svg+=g.tag(76,y+24,labels[i],visible?'#ddcff9':'#f1eef8','#4935a0',115,45,20)
          +g.rect(140,y,276,48,visible?'#ede4fc':'#f3f1f8',9)
          +g.text(278,y+32,visible?s:'…',21);
        const out=[0,2,1][i],yy=49+out*61;
        svg+=g.rect(473,yy,104,48,i===2&&v===4?'#65c5ac':'#e5d9f8',9)+g.text(525,yy+32,i===2&&v!==4?'Gap':labels[i],20);
      });
      if(v===4) svg+=g.arrow(418,194,463,135,'#146758',3);
      return svg;
    },
    readout(v){
      return ['The prefix describes the function and its input.','The suffix is already available. It names the variable the missing code should assign.','The model proposes a middle that defines clean_key.','Insert only the middle between the function header and the existing return.'][v-1];
    }
  },
  after:"The language model generates its answer after seeing the suffix in the prompt. Inserting that answer into the file restores ordinary source order.\nThe last arrow represents an editor operation. If you instead pasted the prompt marker and the whole suffix into the gap, the existing return would be duplicated. The prompt’s order is a convention for reading and prediction."
};
