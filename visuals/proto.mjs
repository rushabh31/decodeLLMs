export default [
  {
    section:1,refs:[['3',12]],label:'Embedded query',min:1,max:4,step:1,value:2,h:245,
    alt:'Four example queries can be closer to their own class center or to another class center in a schematic embedding map.',
    note:'Original schematic of the t-SNE shown in Appendix A, Figure 3. The paper uses held-out Tengwar characters. The points here illustrate the kind of misclassification, rather than displaying the paper’s characters or their coordinates.',
    draw:(v,g)=>{
      const {text,rect,circle,line,path}=g;
      const points=[[178,89],[310,141],[422,136],[473,91]];
      const [x,y]=points[v-1],wrong=v===2;
      let svg=rect(43,46,555,154,'#f3effa',10)+text(320,28,'Which class center is closest?',24);
      [[137,91],[153,126],[184,105],[204,79],[357,126],[388,106],[419,154],[447,110],[469,128]].forEach(([a,b],i)=>{
        svg+=circle(a,b,6,i<4?'#b8a4f1':'#9cdbca');
      });
      svg+=path('M169 99l11 11-11 11-11-11Z','#6746ce',2,'#6746ce')
        +path('M401 112l11 11-11 11-11-11Z','#00796e',2,'#00796e');
      if(wrong){
        svg+=line(x,y,169,110,'#b52e62',3)+line(x,y,401,123,'#00796e',2);
      }else{
        svg+=line(x,y,v===1?169:401,v===1?110:123,'#285db5',3);
      }
      return svg+circle(x,y,10,'#202238','#fff',2)+text(173,231,'Fan center',23,'#6746ce')+text(459,231,'Spiral center',23,'#00796e');
    },
    readout:v=>v===2?'This fan point is nearer the spiral center and would be mislabeled.':v===1?'Nearest prototype: fan.':'Nearest prototype: spiral.'
  },
  {
    section:2,refs:[],label:'Query coordinate',min:2,max:5,step:.25,value:4,h:302,
    alt:'The distance scores and equivalent linear scores change together as the query coordinate moves.',
    note:'Toy calculation from Equations 7–8. Removing a term that is the same for every class leaves the class difference unchanged.',
    draw:(v,g)=>{
      const {text,rect,line,circle}=g;
      const d=[-((v-2)**2),-((v-5)**2)],lin=[4*v-4,10*v-25];
      let svg=text(272,36,'Negative distance²',23)+text(512,36,'Linear score',23);
      ['Fan','Spiral'].forEach((s,i)=>{
        const y=63+i*59,c=i===0?'#6746ce':'#00796e';
        svg+=rect(38,y,564,45,i===0?'#eee8ff':'#def5ed',8)+text(97,y+30,s,23,c)
          +text(271,y+30,d[i].toFixed(2),23,c)+text(510,y+30,lin[i].toFixed(2),23,c);
      });
      return svg+line(130,212,505,212,'#a69fb7',2)+circle(130,212,10,'#6746ce')
        +circle(505,212,10,'#00796e')+circle(130+125*(v-2),212,8,'#202238','#fff',2)
        +text(130,246,'Fan center',22,'#6746ce')+text(505,246,'Spiral center',22,'#00796e')
        +text(320,287,'Spiral minus fan: '+(lin[1]-lin[0]).toFixed(2)+' in both columns',22);
    },
    readout:v=>'Both scoring rules prefer '+(v===3.5?'neither class at the midpoint.':(v<3.5?'Fan.':'Spiral.'))
  },
  {
    section:3,refs:[],label:'Stage of one episode',min:1,max:3,step:1,value:2,h:223,
    alt:'Two groups of supports build class centers, then a separate query is scored and its true label guides training.',
    note:'Schematic training episode based on Algorithm 1. The query does not contribute to the class mean used to score it.',
    draw:(v,g)=>{
      const {text,rect,circle,flow,path}=g;
      let svg=text(320,28,['Choose supports','Build the centers','Score a held-out query'][v-1],25);
      for(let i=0;i<2;i++){
        const x=164+i*303,c=i===0?'#6746ce':'#00796e';
        svg+=rect(x-95,48,190,99,i===0?'#eee8ff':'#def5ed',10)
          +circle(x-49,94,8,c)+circle(x+42,77,8,c)+circle(x+21,119,8,c);
        if(v>=2)svg+=path('M'+(x+5)+' 84l12 12-12 12-12-12Z',c,2,c);
      }
      if(v===3)svg+=circle(322,169,10,'#202238')+flow(337,166,462,120,'#00796e');
      return svg+text(320,209,v===3?'Compare predicted and actual label':'Support examples keep their labels',22);
    },
    readout:v=>['Select known examples from each class.','Average their embeddings, one center per class.','Use the separate query’s label to train the encoder.'][v-1]
  },
  {
    section:4,refs:[['2',6],['4',12]],label:'Metric or episode setting',min:1,max:8,step:1,value:4,h:259,
    alt:'Compare reported five-shot miniImageNet scores by metric and by the number of training classes.',
    note:'Figures 2 and 4 compare the effect of metric and training way. Values here are exact rows of Tables 5 and 6. All selected test episodes are five-way and five-shot. The metric view holds training at 20-way.',
    draw:(v,g)=>{
      const {text,line,circle,rect}=g;
      if(v<3){
        const scores=v===1?[55.77,51.48]:[63.66,68.20];
        let svg=text(320,31,v===1?'Cosine metric':'Squared Euclidean metric',25);
        scores.forEach((n,i)=>{
          const y=75+i*65,c=i===0?'#285db5':'#6746ce';
          svg+=text(151,y+22,i===0?'Matching':'Prototype',22,c,650,'end')+rect(174,y,n*5.3,28,c,6)
            +text(610,y+22,n.toFixed(2)+'%',23,c,650,'end');
        });
        return svg+text(320,229,'20 training classes per episode',22);
      }
      const way=[5,10,15,20,25,30],score=[65.77,67.49,68.03,68.20,67.66,66.79], idx=v-3;
      let svg=text(320,28,'Squared Euclidean prototypes',24)+line(72,185,578,185,'#a09aaf',2);
      way.forEach((n,i)=>{
        const x=94+i*92,y=181-(score[i]-65)*25;
        svg+=line(x,y,x,185,i===idx?'#6746ce':'#d8cfe9',i===idx?4:2)
          +circle(x,y,i===idx?10:6,i===idx?'#00796e':'#6746ce')+text(x,211,String(n),21);
      });
      return svg+text(320,67,way[idx]+' training classes → '+score[idx].toFixed(2)+'%',23,'#00796e')+text(320,240,'Training classes per episode',21);
    },
    readout:v=>v===1?'Cosine comparison: Matching Networks lead.':v===2?'Squared Euclidean comparison: prototypes lead.':[5,10,15,20,25,30][v-3]+' training classes: '+[65.77,67.49,68.03,68.20,67.66,66.79][v-3].toFixed(2)+'% accuracy.'
  },
  {
    section:5,refs:[['1',2]],label:'Support mode',min:1,max:2,step:1,value:2,h:219,
    alt:'Switch between averaging labeled photos and embedding attributes to obtain a single class prototype.',
    note:'Original adaptation of Figure 1. The query travels through the same image input path under both choices, but the reference route changes.',
    draw:(v,g)=>{
      const {text,rect,circle,path,flow}=g;
      const direct=v===1;
      let svg=text(137,28,direct?'Labeled images':'Class attributes',24)+text(475,28,'Shared embedding map',24)
        +rect(34,57,203,94,'#eee8ff',12);
      if(direct){
        for(let i=0;i<3;i++)svg+=rect(48+i*58,82,43,41,'#fff',5,'#6746ce',2)+circle(69+i*58,101,9,'#6746ce');
      }else{
        ['Color','Shape','Pattern'].forEach((s,i)=>svg+=text(59,81+i*27,s,21,'#6746ce',600,'start'));
      }
      return svg+flow(254,105,380,105)+circle(447,105,9,'#202238')
        +path('M540 92l13 13-13 13-13-13Z','#00796e',2,'#00796e')+path('M465 105H520','#00796e',3)
        +text(445,150,'Query',22)+text(548,150,'Prototype',22,'#00796e')+text(320,206,direct?'Average the embedded images':'Embed the attribute vector',23);
    },
    readout:v=>v===1?'Few-shot: each center averages labeled image features.':'Zero-shot: each center comes from class metadata.'
  },
  {
    section:1,refs:[],label:'Candidate fan center',min:0,max:4,step:0.25,value:2,h:287,
    alt:'A candidate prototype is slid along three labeled points at 0, 2 and 4. The total squared distances are minimized at their mean, 2.',
    note:'Toy one-coordinate embedding with three fan examples. Each rectangle below has area proportional to one squared distance. Here the class mean is the unique minimizer.',
    draw:(v,g)=>{
      const {text,rect,line,path,circle}=g;
      const x=n=>105+n*107.5, c='#00796e',values=[0,2,4],sx=x(v);
      let svg=text(320,30,'Place one center for three fan shells',24)+line(105,83,535,83,'#a09aaf',2);
      values.forEach(n=>{svg+=circle(x(n),83,8,'#235cb4')+text(x(n),119,String(n),21);});
      svg+=path('M'+sx+' 55l11 11-11 11-11-11Z',c,2,'#c8f2e6');
      values.forEach((n,i)=>{
        const side=23*Math.abs(n-v),x=143+i*177;
        svg+=rect(x-side/2,234-side,side,side,'#dceaff',5,'#235cb4',side?2:0)
          +text(x,261,(n-v)**2===0?'0':((n-v)**2).toFixed(2),22,'#235cb4');
      });
      return svg;
    },
    readout:v=>{
      const distances=[0,2,4].map(n=>(n-v)**2);
      return 'Squared distances '+distances.map(n=>n.toFixed(2)).join(' + ')+' = '+distances.reduce((a,b)=>a+b,0).toFixed(2)+'. The smallest sum is 8 at center 2.';
    }
  }
];
