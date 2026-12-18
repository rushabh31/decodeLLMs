export default {
  id:'gcn',
  title:'Semi-Supervised Classification with Graph Convolutional Networks',
  authors:'Thomas N. Kipf and Max Welling',
  source:'https://arxiv.org/abs/1609.02907v4',
  year:2016,
  intro:'One paper mentions “sensors” in its abstract. Its citations include papers about roots and soil. Could those links help you file it under the right research topic?',
  sections:[
    {
      heading:'A library with only a few labels',
      text:'A librarian wants to file the Sensors paper. The word “sensors” could fit soil science or optics, and the librarian has assigned topics to only a few papers. We can also see the reference lists. Draw each paper as a **node** and add an **edge** if either paper cites the other. The GCN in this paper lets information flow both ways along those edges.\n\nGive each node a list of numbers called **features**. A simple feature is 1 if its abstract includes a word, such as “moisture,” and 0 if it does not. Which topic to assign is a separate answer, the **label**. The model uses the words and links to learn how to guess that answer.',
      after:'Imagine a second abstract with exactly the same word list as Sensors. A classifier that uses just those lists has to give both the same answer. Now let the second paper cite only work on lenses. A graph convolutional network, or **GCN**, can distinguish the two papers if the words in their neighborhoods differ.',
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
        note:'Toy citation graph. The words illustrate input features. The topic labels below the graph are available for two papers.',
        readout:v=>v===1?'A text-only model sees the word features of Sensors.':'A graph model also sees its links to Roots and Lenses. The topics on Clay and Light are training labels, not direct inputs to Sensors.'
      }
    },
    {
      heading:'One layer reaches one link',
      text:'One **layer** updates each paper’s feature list once. Sensors has direct links to Roots and Lenses, so it gets a piece of each of their feature lists. It also keeps part of its own list by adding a link to itself, a **self-loop**. Every other paper does the same update at the same time.\n\nIn the second layer, Sensors uses the updated lists. Roots now carries clues from Soil and Clay, so both can influence Sensors over two links. Drag the slider to see which papers can contribute after zero, one and two updates.',
      after:'Try tracing Clay’s contribution with a finger. On the first update, Clay can reach Roots. Sensors still reads the old copy of Roots, because the new copies are being prepared together. Only when everyone has finished can Sensors read the new copy. This timing explains why a single layer cannot collect features from the entire connected library.',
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
      text:'If every neighbor sent its full feature list, a heavily cited paper could add many more terms to its sum than a sparsely cited one. To scale those messages, count each node’s links, including its self-loop. This count is its **degree**. The edge multiplier is one divided by the square root of the product of the two degrees.\n\nSensors has degree 3. Roots starts with one direct link in the demo, plus its self-loop. Give it two more links to match the earlier graph. Its degree rises to 4, and the contribution along its link to Sensors is multiplied by 1/√12, about 0.289.',
      after:'At zero extra citations, the same calculation gives 1/√6, about 0.408. Doubling the number of links at Roots reduces its influence on this route even though Sensors has the same neighbors. The direction of the citation played no part in this calculation.',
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
      heading:'Add the actual clues for Sensors',
      text:'Let each paper carry two features. The first says whether “moisture” appears and the second says whether “lens” appears. Sensors and Roots have [1, 0]. Lenses has [0, 1]. With Roots at degree 4 and both Sensors and Lenses at degree 3, Sensors receives these three messages.',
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
        note:'Toy first-layer calculation, rounded. The node’s own link uses the same degree rule as its other links.',
        readout:v=>{const w=1/Math.sqrt(3*v);return 'Roots sends '+w.toFixed(3)+' in the moisture coordinate. Sensors receives ['+(1/3+w).toFixed(3)+', 0.333].';}
      },
      after:'Sensors started with no lens clue. After one exchange its feature list carries a little of the word “lens” and a stronger signal for “moisture.” The layer uses shared learned weights to turn the combined numbers into new features. The next layer can use those features to distinguish related subjects, even if a particular word appears across them.\nRead down the two columns separately. The first adds 0.333 from Sensors and 0.289 from Roots to make about 0.622. The second gets 0.333 from Lenses alone. Their sum is about 0.955. That is fine for two word signals. There is no requirement for the two entries to add up to a probability of one.'
    },
    {
      heading:'Train from a few answers',
      text:'At the end of the second layer, a score for each topic becomes a prediction. Compare those predictions with the training labels for Clay and Light, and update the shared weights to make their predictions more accurate. The same weights give a prediction for Sensors even though its correct label stayed hidden.\n\nThis is **semi-supervised** learning. Every paper has text and can pass along features. Only papers with a training label tell the model whether its prediction was right.\nThink of a learned weight as a dial that changes how much a word signal matters for a topic. The librarian never sets a separate dial for Sensors. Turning the moisture dial to correct a mistake on Clay also changes how the model treats moisture in an unfamiliar abstract.',
      after:'On the real Cora citation network, Table 2 reports 81.5% test accuracy for this GCN and 75.7% for the Planetoid baseline on the same fixed split. There were 2,708 papers across seven topics, with just 20 training labels per topic. The GCN averaged 80.1% on random splits.\nThe citation network and features of the test papers were present during training, so the result measures how well the model predicts unknown labels inside a known graph. A link can also connect very different topics, so its contribution needs to be interpreted in context.',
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
        note:'Published Table 2. The random-split GCN result was 80.1 ± 0.5%. Bars begin at zero.',
        readout:v=>v===1?'On the shared fixed split, 81.5% minus 75.7% is 5.8 percentage points.':'GCN averages 80.1% on random splits, with a reported standard error of 0.5 percentage points.'
      }
    }
  ],
  takeaway:'A GCN uses normalized messages from connected nodes to learn topic predictions from a small set of labels.',
  check:{
    question:'Lenses gets three new citations while Sensors keeps the same links. Which direct message into Sensors changes, and what happens to the self-message?',
    answer:'The Lenses message gets a smaller multiplier because its degree increased. The self-message keeps the same multiplier of 1/3 since the degree of Sensors stayed at 3.\nStarting from degree 3, Lenses now has degree 6. Its multiplier falls from 1/3 to 1/√18, about 0.236. Roots has kept all its links, so its direct multiplier stays near 0.289. Later layers could also carry new word signals from the three added papers through Lenses.'
  }
};
