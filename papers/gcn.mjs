export default {
  id:'gcn',
  title:'Semi-Supervised Classification with Graph Convolutional Networks',
  authors:'Thomas N. Kipf and Max Welling',
  source:'https://arxiv.org/abs/1609.02907',
  year:2016,
  intro:'One paper mentions “sensors” in its abstract. Its citations include papers about roots and soil. Could those links help you file it under the right research topic?',
  sections:[
    {
      heading:'A library with only a few labels',
      text:'A **graph** is a set of items called nodes and links called edges. Here a node is a paper, and an edge means one paper cites another. The model lets information travel both ways along that edge. Each paper has **features**, such as which words it uses. A handful also have known topics. A graph convolutional network (GCN) learns to classify papers by blending their features with features from linked papers.',
      figure:{
        alt:'An unlabeled paper sits in a citation graph between soil and optics papers, with two known topic labels.',
        h:224,
        draw:(v,g)=>{
          const {rect,text,line,path,flow}=g;
          const paper=(x,y,fill,ink,word)=>{
            let svg=path('M'+x+' '+y+' h76 l16 15 v47 h-92 z',ink,2,fill);
            svg+=path('M'+(x+76)+' '+y+' v15 h16',ink,2);
            return svg+text(x+46,y+42,word,21,ink,700);
          };
          let svg=line(113,76,177,114,'#00796e',3)+line(120,130,180,127,'#00796e',3)+line(268,121,306,121,'#00796e',3)+flow(262,121,305,121,'#00796e',3);
          svg+=line(398,119,462,67,'#686982',2)+line(507,96,535,126,'#285db5',3);
          svg+=paper(26,25,'#c8f2e6','#00796e','Soil')+paper(26,110,'#c8f2e6','#00796e','Clay')+paper(175,90,'#c8f2e6','#00796e','Roots');
          svg+=paper(306,90,'#e6ddff','#4935a0','Sensors')+paper(461,35,'#dceaff','#285db5','Lenses')+paper(527,118,'#dceaff','#285db5','Light');
          svg+=text(73,205,'Soil science',22,'#00796e',700)+text(352,205,'Topic unknown',22,'#4935a0',700)+text(567,205,'Optics',22,'#285db5',700);
          return svg;
        },
        note:'Toy citation graph. The words illustrate input features. The topic labels below the graph are available for two papers.'
      }
    },
    {
      heading:'One layer reaches one link',
      text:'In the first layer, the Sensors paper receives information from Roots and Lenses. It also keeps a piece of its own input through a link to itself, called a **self-loop**. The next layer repeats the exchange using the new feature lists. Roots already carries clues from the Soil paper, so the Soil paper can now influence Sensors from two links away.',
      figure:{
        alt:'Successive layers expand the set of papers whose features can influence the Sensors paper.',
        label:'Message-passing layers',min:0,max:2,step:1,value:1,h:215,
        draw:(v,g)=>{
          const {circle,text,line,path}=g;
          const nodes=[[65,66,'Soil',2],[65,151,'Clay',2],[185,114,'Roots',1],[320,114,'Sensors',0],[455,114,'Lenses',1],[582,114,'Light',2]];
          let svg='';
          for(const [start,end] of [[0,2],[1,2],[2,3],[3,4],[4,5]]){
            const a=nodes[start],b=nodes[end],active=Math.max(a[3],b[3])<=v;
            svg+=line(a[0],a[1],b[0],b[1],active?'#6746ce':'#d8d3eb',active?5:3);
          }
          for(const [x,y,name,d] of nodes){
            const active=d<=v,ink=d===0?'#4935a0':active?'#00796e':'#686982';
            svg+=circle(x,y,d===0?31:24,d===0?'#e6ddff':active?'#c8f2e6':'#f4f2fa',ink,2.5)+text(x,y+(d===0?55:45),name,22,ink,700);
          }
          if(v>=1){
            svg+=path('M304 88 C268 40 367 40 336 88','#6746ce',3)+path('M332 77 L336 88 L347 82','#6746ce',3);
          }
          return svg+text(320,29,['Own text only','Own text and nearby citations','Clues can travel two links'][v],23,'#4935a0',700);
        },
        note:'Toy graph showing which features can reach Sensors. Each layer combines features from the previous layer.',
        readout:v=>['Just the Sensors paper.','Sensors, Roots and Lenses.','Soil, Clay and Light can now contribute too.'][v]
      }
    },
    {
      heading:'Scale a link by how busy both ends are',
      text:'An unscaled sum would run large for papers with many links. The paper assigns each edge a fixed multiplier from the **degree** of both connected nodes. Degree counts links, including a self-loop here. Give Roots more citation links and watch the multiplier on its link to Sensors shrink. The amount of information Sensors gets still depends on the features being passed.',
      figure:{
        alt:'Adding citations to Roots flips on more edges and lowers its individual edge weight into Sensors.',
        label:'Extra citations attached to Roots',min:0,max:4,step:1,value:2,h:212,
        draw:(v,g)=>{
          const {text,circle,line,path}=g;
          const weight=1/Math.sqrt(3*(v+2));
          const positions=[[43,39],[49,157],[160,36],[164,164]];
          let svg='';
          for(const [i,[x,y]] of positions.entries()){
            svg+=line(x,y,112,101,i<v?'#00796e':'#e1ddef',i<v?3:2)+circle(x,y,12,i<v?'#c8f2e6':'#f5f2fb',i<v?'#00796e':'#e1ddef',2);
          }
          svg+=line(144,101,358,101,'#6746ce',4+15*weight)+line(414,101,524,101,'#285db5',3);
          svg+=circle(112,101,31,'#c8f2e6','#00796e',2)+text(112,109,v+2,24,'#00796e',700);
          svg+=circle(386,101,30,'#e6ddff','#6746ce',2)+text(386,109,'3',24,'#4935a0',700);
          svg+=circle(551,101,24,'#dceaff','#285db5',2);
          svg+=text(252,77,'Weight '+weight.toFixed(3),24,'#4935a0',700)+text(112,198,'Roots',24,'#00796e',700);
          return svg+text(386,172,'Sensors',24,'#4935a0',700)+text(550,172,'Lenses',24,'#285db5',700);
        },
        note:'The numbers inside Roots and Sensors count neighbors plus the self-loop, which is omitted from this drawing.',
        readout:v=>'Roots degree '+(v+2)+' · Sensors degree 3 · edge multiplier '+(1/Math.sqrt(3*(v+2))).toFixed(3)+'.'
      },
      aside:{
        title:'The symmetric edge multiplier',
        formula:'Weight from j to i = 1 / √(dᵢ × dⱼ)',
        body:'For a connected pair in this unweighted graph, dᵢ and dⱼ are the degrees after adding self-loops. Sum the scaled features for each node, then apply a learned transformation shared across nodes. The learned weights mix feature types.',
        ref:'Equation 8'
      }
    },
    {
      heading:'Train from a few answers',
      text:'The network predicts a category for every paper. During training, only papers with known training labels contribute to its prediction error. Features and citation links from the broader graph are still available. This combination of labeled and unlabeled examples is **semi-supervised** learning.',
      after:'On Cora, the paper reported 81.5% accuracy for the GCN and 75.7% for Planetoid on the fixed split. There were 2,708 papers across seven topics, with just 20 training labels per topic. Results varied with the split, and the experiment evaluated unseen labels in a known network.',
      figure:{
        alt:'Cora classification accuracy from Table 2: Planetoid 75.7%, GCN 81.5%, GCN on random splits 80.1%.',
        h:203,
        draw:(v,g)=>{
          const {text,rect,line}=g;
          let svg=text(619,24,'Cora test accuracy',23,'#202238',700,'end');
          for(const [i,[label,n]] of [['Planetoid',75.7],['GCN',81.5],['GCN random splits',80.1]].entries()){
            const y=47+44*i;
            const color=i===0?'#285db5':'#6746ce';
            svg+=text(214,y+25,label,22,'#202238',600,'end')+rect(229,y,325,31,'#f4f1fb',5)+rect(229,y,3.25*n,31,color,5)+text(625,y+25,n.toFixed(1)+'%',22,color,700,'end');
          }
          return svg+line(229,41,229,170,'#686982',1.5);
        },
        note:'Published Table 2. The random-split GCN result was 80.1 ± 0.5%. Bars begin at zero.'
      }
    }
  ],
  check:{
    question:'A paper sits exactly three citation links from Sensors, with no shorter path. Can its initial features reach Sensors through this two-layer GCN?',
    answer:'No. Each layer reaches at most one more edge, so two layers can bring information from papers within two links. A third layer would extend the reach to three.'
  }
};
