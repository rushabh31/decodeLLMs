export default {
  id:'gat',
  title:'Graph Attention Networks',
  authors:'Petar Veličković et al.',
  source:'https://arxiv.org/abs/1710.10903',
  year:2017,
  intro:'Two stations connect directly to Central. One has a small delay and the other a big one. How can a network learn how much to listen to each station?',
  sections:[
    {
      heading:'The graph decides who can talk',
      text:'Imagine a rail map where each station sends delay information down its connections. A graph attention network (GAT) lets Central use information from its directly connected stations and from Central itself. The graph supplies this list of possible inputs, called a **mask**. A shared, learned attention rule decides how much weight to give each permitted input.',
      figure:{
        alt:'Central receives delay information from two nearby stations and itself. East has no direct link to Central.',
        h:255,
        draw:(v,g)=>{
          const {text,circle,line,path,flow}=g;
          let svg=line(117,161,306,161,'#285db5',9)+line(320,148,320,74,'#00796e',9);
          svg+=path('M459 154 H496 Q516 154 516 135 V116 H531','#bfc0d0',4);
          svg+=flow(142,161,288,161,'#285db5',3)+flow(320,89,320,130,'#00796e',3);
          svg+=path('M343 151 C399 109 402 208 347 176','#6746ce',3)+path('M361 174 L347 176 L354 187','#6746ce',3);
          svg+=circle(117,161,16,'#dceaff','#285db5',3)+circle(320,67,16,'#c8f2e6','#00796e',3)+circle(320,161,24,'#e6ddff','#6746ce',4);
          svg+=circle(545,116,16,'#f0eff5','#8b8aa1',3);
          svg+=text(117,130,'West',23,'#285db5',700)+text(117,204,'2 min',23,'#285db5');
          svg+=text(269,46,'North',23,'#00796e',700,'end')+text(365,46,'8 min',23,'#00796e',600,'start');
          svg+=text(320,218,'Central · 0 min',24,'#4935a0',700)+text(548,80,'East',23,'#686982',700);
          return svg+text(548,199,'No direct link',22,'#686982');
        },
        note:'Toy rail graph. Central can weigh its own information even though trains do not travel along the loop.'
      }
    },
    {
      heading:'Turn raw scores into shares',
      text:'Central first transforms each station’s features with the same learned operation. The attention rule then scores each permitted station for its message to Central. **Softmax** turns those scores into positive shares that sum to one. Raise North’s raw score and its share grows, leaving West and Central less weight even though their raw scores stay fixed.',
      figure:{
        alt:'Raw attention scores for North, West and Central become normalized attention shares. Only North’s raw score changes.',
        label:'Raw attention score for North',min:0,max:5,step:.5,value:2,h:237,
        draw:(v,g)=>{
          const {text,rect,flow}=g;
          const scores=[v,1,1],den=scores.reduce((sum,n)=>sum+Math.exp(n),0);
          let svg=text(173,28,'Raw score',23,'#202238',700)+text(473,28,'Attention share',23,'#202238',700);
          for(const [i,[name,color,light]] of [['North','#00796e','#c8f2e6'],['West','#285db5','#dceaff'],['Central','#4935a0','#e6ddff']].entries()){
            const y=50+i*54,share=Math.exp(scores[i])/den;
            svg+=text(103,y+25,name,22,color,700,'end')+rect(121,y,95,36,light,6)+text(168,y+26,scores[i].toFixed(1),24,color,700);
            svg+=flow(230,y+19,281,y+19,color,2.5)+rect(296,y,247,36,light,6)+rect(296,y,247*share,36,color,6);
            svg+=text(624,y+25,(100*share).toFixed(1)+'%',22,color,700,'end');
          }
          const delay=(Math.exp(v)*8+Math.exp(1)*2)/den;
          return svg+text(320,221,'Weighted delay clue · '+delay.toFixed(2)+' min',24,'#202238',700);
        },
        note:'Illustrates Equations 2 and 4 with fictional scores and one feature. The displayed shares may round slightly away from 100%.',
        readout:v=>'The weighted delay clue is '+((8*Math.exp(v)+2*Math.exp(1))/(Math.exp(v)+2*Math.exp(1))).toFixed(2)+' minutes.'
      },
      aside:{
        title:'Normalize over Central’s neighborhood',
        formula:'αᵢⱼ = exp(eᵢⱼ) / Σₖ exp(eᵢₖ)',
        body:'The raw score from sender j to receiving node i is eᵢⱼ. The denominator adds exponentiated scores over all allowed senders k, including i. Multiply each transformed feature list by its share and sum the lists.',
        ref:'Equations 2–4'
      }
    },
    {
      heading:'Let separate heads gather separate clues',
      text:'A **head** is one feature transformation and attention rule. Several heads can read the same neighborhood independently, producing a different combination each time. The paper puts their feature lists side by side in hidden layers. When using multiple heads in the final prediction layer, it averages before the final activation instead.',
      figure:{
        alt:'Each attention head weighs the same three stations differently and places its result beside the previous head’s result.',
        label:'Attention heads shown',min:1,max:3,step:1,value:2,h:174,
        draw:(v,g)=>{
          const {text,rect,line,circle}=g;
          const heads=[[.70,.20,.10],[.20,.60,.20],[.10,.15,.75]], colors=['#00796e','#285db5','#6746ce'];
          let svg='';
          for(const [i,weights] of heads.slice(0,v).entries()){
            const x=21+i*202;
            svg+=text(x+82,30,'Head '+(i+1),23,'#202238',700);
            let cursor=x;
            for(const [j,weight] of weights.entries()){
              svg+=rect(cursor,46,163*weight,25,colors[j],0);
              cursor+=163*weight;
            }
            svg+=rect(x,88,163,45,'#f1ecff',6)+text(x+81,118,(weights[0]*8+weights[1]*2).toFixed(1)+' min',23,'#4935a0',700);
          }
          svg+=circle(26,154,5,colors[0])+text(38,162,'North',21,colors[0],700,'start');
          svg+=circle(131,154,5,colors[1])+text(143,162,'West',21,colors[1],700,'start');
          return svg+circle(225,154,5,colors[2])+text(237,162,'Central',21,colors[2],700,'start');
        },
        note:'Fictional heads with fixed shares. A real head has its own learned feature transformation as well.',
        readout:v=>['Head 1 returns 6.0 minutes.','Heads 1 and 2 return 6.0 and 2.8 minutes.','Three heads return 6.0, 2.8 and 1.1 minutes.'][v-1]
      }
    },
    {
      heading:'Compare learned and equal shares',
      text:'The authors tested on citation networks and protein interaction graphs. On the protein task, each node represented a protein and the model predicted multiple possible labels. Two whole test graphs were held out during training. Table 3 compares GAT to the same architecture with equal attention shares for each neighbor.',
      after:'GAT achieved 0.973 micro-F1 against 0.934 with equal shares. Micro-F1 combines precision and recall after pooling decisions across labels. The gain depended on the benchmark. In Table 2, Cora accuracy rose from the earlier GCN’s 81.5% to GAT’s 83.0%, while both scored 79.0% on Pubmed.',
      figure:{
        alt:'Protein interaction benchmarks from Table 3 compare GraphSAGE variant, constant-attention GAT and learned-attention GAT.',
        h:214,
        draw:(v,g)=>{
          const {text,rect,line}=g;
          let svg=text(620,27,'Protein graphs · micro-F1',23,'#202238',700,'end');
          for(const [i,[name,score,color]] of [['GraphSAGE*',.768,'#285db5'],['Equal shares',.934,'#00796e'],['Learned shares',.973,'#6746ce']].entries()){
            const y=48+i*45;
            svg+=text(184,y+24,name,22,'#202238',650,'end')+rect(201,y,343,30,'#f4f1fb',5)+rect(201,y,score*343,30,color,5);
            svg+=text(624,y+24,score.toFixed(3),22,color,700,'end');
          }
          return svg+line(201,44,201,177,'#686982',1.5)+text(201,202,'0',21,'#686982')+text(544,202,'1',21,'#686982');
        },
        note:'Published Table 3 on held-out graphs. GraphSAGE* was the authors’ adjusted comparison model.'
      }
    }
  ],
  check:{
    question:'East has a severe delay and a physical connection to West, but none to Central. When can the delay influence Central?',
    answer:'A single layer can pass East’s clue to West. A second layer lets West pass its updated features to Central, provided those graph links are present.'
  }
};
