export default {
  id:'gcn',
  title:'Semi-Supervised Classification with Graph Convolutional Networks',
  authors:'Thomas N. Kipf and Max Welling',
  source:'https://arxiv.org/abs/1609.02907v4',
  year:2016,
  intro:"A paper titled Sensors might study soil or light. Its links can help answer that question. Watch how a clue passes from a paper about clay through a paper about roots.",
  sections:[
    {
      heading:"Which clues can a citation supply?",
      text:"Make one dot, or **node**, for each paper. Join two with a line if either cites the other. The diagram lets messages travel along that line in both directions. Each paper gets a row of numbers for its words, such as 1 if “moisture” appears and 0 if “lens” does not. Bring in its neighbors’ rows as clues. Papers with known topics such as Clay and Light provide examples for training the topic rule.",
      after:'Switch from the word-only view to the graph. Sensors gains links to Roots and Lenses. Clay and Light’s known topics can supervise the shared model later, while the neighbor messages are based on features.',
      figure:{
        alt:'An unlabeled paper sits in a citation graph between soil and optics papers, with two known topic labels.',
        label:'Evidence visible to Sensors',min:1,max:2,step:1,value:2,
        h:224,
        draw:(v,g)=>{
          const {rect,text,line,path,flow}=g;
          const paper=(x,y,fill,ink,word)=>{
            let svg=path('M'+x+' '+y+' h76 l16 15 v47 h-92 z',ink,2,fill);
            svg+=path('M'+(x+76)+' '+y+' v15 h16',ink,2);
            return svg+text(x+46,y+42,word,21,ink,700);
          };
          if(v===1)return paper(270,69,'#e6ddff','#4935a0','Sensors')+text(316,180,'Word features only',24,'#4935a0',700);
          let svg=line(113,76,177,114,'#00796e',3)+line(120,130,180,127,'#00796e',3)+line(268,121,306,121,'#00796e',3)+(v===2?flow(262,121,305,121,'#00796e',3):'');
          svg+=line(398,119,462,67,'#686982',2)+line(507,96,535,126,'#285db5',3);
          svg+=paper(26,25,'#c8f2e6','#00796e','Soil')+paper(26,110,'#c8f2e6','#00796e','Clay')+paper(175,90,'#c8f2e6','#00796e','Roots');
          svg+=paper(306,90,'#e6ddff','#4935a0','Sensors')+paper(461,35,'#dceaff','#285db5','Lenses')+paper(527,118,'#dceaff','#285db5','Light');
          svg+=text(73,205,'Soil science',22,'#00796e',700)+text(352,205,'Topic unknown',22,'#4935a0',700)+text(567,205,'Optics',22,'#285db5',700);
          return svg;
        },
        note:"This map links papers whenever one cites the other. Words from their summaries supply clues, and the marked topics supply practice answers.",
        readout:v=>v===1?'With links hidden, only words in the Sensors article supply clues.':'Show the links. Now Roots and Lenses can give Sensors clues. Clay and Light have marked topics the program can learn from in practice.'
      }
    },
    {
      heading:"How many exchanges take Clay to Sensors?",
      text:"In the first round Sensors reads Roots and Lenses. It also reads its own row, which the drawing shows with a line back to itself, called a **self-loop**. Clay can reach Roots at the same time. Sensors reads the old Roots row in that round. In the second round it can finally receive the newer Roots row with Clay’s clue.\nEach round finishes writing its new rows before the next round starts reading them. That limits how fast the clue travels.",
      after:"The second layer can also carry clues from Soil through Roots. Extra layers change how far evidence can travel.",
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
        note:"Toy two-hop library. Track Clay to Roots first, then use the updated Roots row at Sensors.",
        readout:v=>['Just the Sensors paper.','Sensors, Roots and Lenses.','Soil, Clay and Light can now contribute too.'][v]
      }
    },
    {
      heading:"What scales a message from a busy paper?",
      text:"Count how many links each paper has, including its self-loop. This is its **degree**. The factor on an edge is one divided by the square root of the product of its two degrees. Sensors has degree 3. When Roots has just one other link and its loop, its degree is 2 and the weight is 1/√6 ≈ 0.408. Add two links to Roots, making degree 4 and weight 1/√12 ≈ 0.289. Sensors keeps its original three connections.",
      after:"A new link elsewhere in the graph can change the scaling of an existing message without creating a new direct connection to Sensors.",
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
        note:"Invented degrees. The degree totals include self-loops even where the drawing omits them.",
        readout:v=>'Roots degree '+(v+2)+' · Sensors degree 3 · edge multiplier '+(1/Math.sqrt(3*(v+2))).toFixed(3)+'.'
      },
      aside:{
        title:'The symmetric edge multiplier',
        formula:'Weight from j to i = 1 / √(dᵢ × dⱼ)',
        body:"After adding self-loops, scale each message from node j to i by 1/√(dᵢdⱼ). A learned, shared linear projection mixes feature coordinates in the aggregated row.",
        ref:'Equation 8'
      }
    },
    {
      heading:"What are the two entries at Sensors now?",
      text:"At this stage, read [1, 0] at both Sensors and Roots, and [0, 1] at Lenses. With degrees 3, 4 and 3 respectively, the self-message has weight 1/3, Roots has 1/√12 and Lenses has 1/3. Hence the moisture coordinate becomes 0.333 + 0.289 ≈ 0.622 and the lens coordinate becomes 0.333.\nThe original Sensors row had no lens signal. Its new row holds one through the edge to Lenses. These two coordinates are summed features, so they have no requirement to total one.",
      figure:{
        alt:'A worked graph convolution shows the contributions from Sensors itself, Roots and Lenses, and their two-feature sum.',
        label:'Roots degree including self-loop',min:2,max:6,step:1,value:4,
        h:246,
        draw:(v,g)=>{
          const {rect,text,line}=g;
          const w=1/Math.sqrt(3*v);
          let svg=text(237,30,'Feature list',22,'#202238',700)+text(391,30,'Multiplier',22,'#202238',700)+text(540,30,'Message',22,'#202238',700);
          for(const [i,[name,vector,factor,message,color,fill]] of [
            ['Sensors itself','[1, 0]','0.333','[0.333, 0]','#4935a0','#e6ddff'],
            ['Roots','[1, 0]',w.toFixed(3),'['+w.toFixed(3)+', 0]','#00796e','#c8f2e6'],
            ['Lenses','[0, 1]','0.333','[0, 0.333]','#285db5','#dceaff']
          ].entries()){
            const y=48+i*43;
            svg+=text(151,y+27,name,21,color,700,'end')+rect(169,y,134,34,fill,5)+(i===1?rect(318,y+29,132*w/.42,5,'#00796e',2):'')+text(236,y+25,vector,23,color,700);
            svg+=text(391,y+26,factor,23,'#202238',650)+text(539,y+26,message,23,color,700);
          }
          svg+=line(454,181,622,181,'#686982',2);
          return svg+text(415,218,'Sum',23,'#202238',700)+rect(458,192,164,39,'#e6ddff',6)+text(540,219,'['+(1/3+w).toFixed(3)+', 0.333]',23,'#4935a0',700);
        },
        note:"Toy normalized messages. A self-loop with degree 3 uses 1/√(3 × 3) = 1/3.",
        readout:v=>{const w=1/Math.sqrt(3*v);return 'Roots sends '+w.toFixed(3)+' in the moisture coordinate. Sensors receives ['+(1/3+w).toFixed(3)+', 0.333].';}
      },
      after:"The shared learned weights can give different importance to these word clues for different topics."
    },
    {
      heading:"How do a few labels supervise the whole graph?",
      text:"Train with Clay and Light’s known topic labels. A wrong guess adds a penalty, called a loss. Move the numbers shared by these calculations so the known labels get better scores. Sensors uses those weights when we predict its hidden label. This is **semi-supervised**: the graph and node features are available, while only selected nodes supply training answers.\nOn the fixed Cora split, Table 2 reports 81.5% test accuracy versus 75.7% for Planetoid. The 2,708 papers cover seven topics with 20 training labels per topic. Across random splits the GCN averaged 80.1 ± 0.5%.",
      after:"The test papers’ text and graph links were present during training. The evaluation asks for unknown labels in a known network of documents.",
      figure:{
        alt:'Cora classification accuracy from Table 2: Planetoid 75.7%, GCN 81.5%, GCN on random splits 80.1%.',
        label:'Which comparison uses the same split?',min:1,max:2,step:1,value:1,
        h:203,
        draw:(v,g)=>{
          const {text,rect,line}=g;
          let svg=text(619,24,'Cora test accuracy',23,'#202238',700,'end');
          for(const [i,[label,n]] of [['Planetoid',75.7],['GCN',81.5],['GCN random splits',80.1]].entries()){
            const y=47+44*i;
            if((v===1&&i<2)||(v===2&&i===2))svg+=rect(7,y-3,624,37,'#f6f2ff',6,'#6141c8',1.5);
            const color=i===0?'#285db5':'#6746ce';
            svg+=text(214,y+25,label,22,'#202238',600,'end')+rect(229,y,325,31,'#f4f1fb',5)+rect(229,y,3.25*n,31,color,5)+text(625,y+25,n.toFixed(1)+'%',22,color,700,'end');
          }
          return svg+line(229,41,229,170,'#686982',1.5);
        },
        note:"Reported Table 2 results. The fixed-split comparison and the random-split result use different splits.",
        readout:v=>v===1?'On the shared fixed split, 81.5% minus 75.7% is 5.8 percentage points.':'GCN averages 80.1% on random splits, with a reported standard error of 0.5 percentage points.'
      }
    }
  ],
  takeaway:"Each paper gathers clues from itself and its links. Training with known topics teaches it to combine those clues.",
  check:{
    question:"Lenses gets three new links, bringing its degree to 6. Sensors still has the same degree 3. Which first-layer factor changes? Can the new papers reach Sensors two layers later?",
    answer:"The Lenses factor falls from 1/3 to 1/√18 ≈ 0.236. Sensors’ self-message and the Roots multiplier do not change if their degrees stay the same. New papers can first influence Lenses, then influence Sensors through its updated row in the next layer."
  }
};
