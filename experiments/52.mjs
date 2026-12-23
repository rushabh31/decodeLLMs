export default {
  heading:"How much attention could the virtual context receive?",
  text:"The toy record has two text positions. Give all positions one equal share of the model’s attention, including any prefix slots you add. At two prefix slots, it divides the attention between four equal positions, giving the prefix half. Try four slots. What fraction belongs to the prefix then?",
  figure:{
    label:'Virtual positions',min:1,max:4,step:1,value:2,h:248,
    alt:"Prefix slots occupy a larger part of the toy attention distribution as their count increases.",
    note:"The real model learns vectors with different scores. Equal logits isolate the slot-count effect here.",
    draw(v,g){
      const p=v/(v+2);
      let svg=g.text(320,30,'Prefix slots followed by record words',24);
      for(let i=0;i<v+2;i++){
        const virt=i<v,x=72+i*95;
        svg+=g.rect(x-40,61,80,48,virt?'#e6ddff':'#dceaff',8)
          +g.text(x,91,virt?'P'+(i+1):i===v?'Nori':'noodles',22,virt?'#6141c8':'#235cb4');
      }
      return svg+g.rect(42,150,556*p,54,'#6141c8',7)+g.rect(42+556*p,150,556*(1-p),54,'#235cb4',7)
        +g.text(42+278*p,184,(100*p).toFixed(0)+'%',23,'white')
        +g.text(42+556*p+278*(1-p),184,(100*(1-p)).toFixed(0)+'%',23,'white')
        +g.text(320,236,'Prefix share and record share',22);
    },
    readout(v){return v+' of '+(v+2)+' equally scored positions are prefix slots. They receive '+(100*v/(v+2)).toFixed(1)+'% of attention here.';}
  },
  after:"With four prefix slots and two record slots, the prefix gets four of the six equal shares, or two thirds. The prefix can influence which information the model notices without changing its original learned settings."
};
