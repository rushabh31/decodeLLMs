export default {
  heading:"How many different solutions make the final cut?",
  text:"Each draft passed the public example. Extra trials reveal three groups of programs with different behavior. If you can submit only two, what do you gain by choosing from two groups?",
  figure:{
    label:'Submission slots',min:1,max:3,step:1,value:2,h:246,
    alt:"Each extra submission covers another cluster instead of another spelling of an already selected behavior.",
    note:"Here we group programs by the answers they give on a few extra tests. They can still disagree on other tests.",
    draw(v,g){
      const counts=[5,3,2], centers=[122,320,518], palette=['#7b5bc8','#378fbd','#269680'];
      let svg=g.text(320,33,'Programs grouped by output pattern',24)
         +g.rect(43,64,554,48,'#edf8f5',10);
      counts.forEach((n,i)=>{
        const x=centers[i];
        svg+=g.text(x,145,'Cluster '+String.fromCharCode(65+i),22);
        for(let j=0;j<n;j++){
          const selected=j===0&&i<v;
          if(selected) svg+=g.arrow(x,136,x,105,palette[i],3)+g.circle(x,88,11,palette[i]);
          else svg+=g.circle(x+(j%3-1)*28,175+Math.floor(j/3)*33,9,palette[i]);
        }
      });
      return svg;
    },
    readout(v){
      return ['Slot 1 takes a program from cluster A, which has five members.','Slot 2 takes a program from cluster B, covering two observed behaviors in total.','Slot 3 takes a program from cluster C, so all three behaviors are represented once.'][v-1];
    }
  },
  after:"Two different groups give you two kinds of behaviour on the trials. Hidden tests could still surprise both groups."
};
