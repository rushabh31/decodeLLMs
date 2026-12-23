export default {
  id:'sage',
  title:'Inductive Representation Learning on Large Graphs',
  authors:'William L. Hamilton et al.',
  source:'https://arxiv.org/abs/1706.02216v4',
  year:2017,
  intro:"A new post has no stored description. GraphSAGE can build one from its own words and a small set of connected posts. Follow how it limits the number of posts to inspect.",
  sections:[
    {
      heading:"How can an unseen node get a row?",
      text:"Give each post a point in the drawing, called a node, and connect two posts when they share a commenter. The new post carries clues from its title. It also has two older running neighbors and a gardening neighbor. GraphSAGE learns how to join the title clues with clues from some connected posts. It can run those same steps for a new point that appeared after the original training.",
      after:"The shared rule samples and aggregates. A neighbor can share a commenter without sharing a topic, so the text and the rest of the neighborhood matter.",
      figure:{
        alt:'A new forum post links to three older posts through shared commenters.',
        label:'Neighbor to inspect',min:1,max:3,step:1,value:1,
        h:235,
        draw:(v,g)=>{
          const {text,rect,path,line,flow,circle}=g;
          const bubble=(x,y,w,label,fill,ink)=>{
            let svg=path('M'+x+' '+y+' h'+w+' v51 h-'+(w-27)+' l-13 11 v-11 h-14 Z',ink,2.5,fill);
            return svg+text(x+w/2,y+34,label,22,ink,700);
          };
          let svg=path('M139 73 C139 111 294 81 320 121 M320 73 V121 M512 73 C507 118 340 87 320 121','#686982',2.5);
          svg+=bubble(20,22,194,'Trail shoes','#c8f2e6','#00796e');
          svg+=bubble(237,22,165,'Wet roots','#ffe1bd','#c34e0e');
          svg+=bubble(426,22,194,'Hill repeats','#c8f2e6','#00796e');
          svg+=circle(139,78,5,'#00796e')+circle(320,78,5,'#c34e0e')+circle(512,78,5,'#00796e');
          svg+=flow(320,86,320,123,'#6746ce',3)+bubble(209,129,222,'Hills after rain','#e6ddff','#4935a0');
          const x=[20,237,426][v-1],w=[194,165,194][v-1];
          return svg+rect(x-5,16,w+10,75,'none',8,'#6141c8',3)+text(320,224,'New post',24,'#4935a0',700);
        },
        note:"Two posts are linked if someone commented on both. Open either post to see the clue in its own text.",
        readout:v=>['Trail shoes offers a running clue.','Wet roots is related by a shared commenter but its text does not supply a running clue.','Hill repeats offers another running clue.'][v-1]
      }
    },
    {
      heading:"How quickly does a two-hop lookup grow?",
      text:"Pick two neighbors of the new post. For each of those, pick two of their neighbors, giving four places in the second round. Try three picks in each round and you have nine places at that outer level. Different branches can land on the same post.\nPick before gathering the clues. That limits how much work a popular post adds, even when it has many more connections.",
      after:"The second round can use a clue from a post two links away. If you limit how many posts each stop can check, you also limit how many clues the program has to read.",
      figure:{
        alt:'Two rounds of neighbor sampling form a tree. The sample size controls how many edges light up in each round.',
        label:'Sampled neighbors per round',min:1,max:3,step:1,value:2,h:264,
        draw:(v,g)=>{
          const {text,circle,line}=g;
          const branches=[158,358,550];
          let svg='';
          for(const [i,x] of branches.entries()){
            const on=i<v;
            svg+=line(358,42,x,116,on?'#6746ce':'#ddd8ee',on?3.5:2);
            for(let j=0;j<3;j++){
              const z=x+58*(j-1),sampled=on&&j<v;
              svg+=line(x,116,z,200,sampled?'#00796e':'#ddd8ee',sampled?3.5:2)+circle(z,200,13,sampled?'#c8f2e6':'#f2eff8',sampled?'#00796e':'#ccc5df',2);
            }
            svg+=circle(x,116,19,on?'#e6ddff':'#f2eff8',on?'#6746ce':'#ccc5df',2);
          }
          svg+=circle(358,42,28,'#6746ce')+text(358,50,'New',21,'#ffffff',700);
          svg+=text(20,112,'Round 1',22,'#4935a0',700,'start')+text(20,173,'Round 2',22,'#00796e',700,'start');
          return svg+text(320,249,v+' first-hop and '+v*v+' second-hop sample slots',22,'#202238',700);
        },
        note:"Invented sampling order held fixed for comparison. The paper samples neighbors randomly.",
        readout:v=>v===1?'One post slot in each round.':v+' post slots in round one and up to '+v*v+' in round two.'
      }
    },
    {
      heading:"What does the mean keep?",
      text:"To build a two-layer row, start at the sampled outer posts and work back. For a one-layer look, use a keyword feature 1 for a running clue and 0 otherwise. One running post and “Wet roots” give [1, 0], which averages to 0.50. Add “Hill repeats” and [1, 0, 1] averages to about 0.67. The **mean aggregator** does this for every feature coordinate.\nAveraging the same set in a different order gives the same row. Picking a different sample changes the evidence supplied.",
      after:"Pooling offers a different balance: a strong clue can remain strong even if many sampled neighbors have zero.",
      figure:{
        alt:'Three possible running cues contribute to an average, which is combined with the new post’s own features.',
        label:'Neighbors included in the mean',min:1,max:3,step:1,value:2,h:218,
        draw:(v,g)=>{
          const {text,rect,circle,path,line,flow}=g;
          const cues=[1,0,1];
          const mean=cues.slice(0,v).reduce((a,b)=>a+b,0)/v;
          let svg=text(130,37,'Neighbor cues',23,'#00796e',700)+text(480,37,'New post’s cues',23,'#4935a0',700);
          for(const [i,n] of cues.entries()){
            const x=63+i*67;
            svg+=circle(x,90,23,i<v?'#c8f2e6':'#f2eff8',i<v?'#00796e':'#ccc5df',2)+text(x,98,n,25,i<v?'#00796e':'#686982',700);
            if(i<v) svg+=path('M'+x+' 119 Q'+x+' 142 242 162','#00796e',2.5);
          }
          svg+=rect(383,64,194,52,'#e6ddff',8)+text(480,97,'Hills · rain',23,'#4935a0',700);
          svg+=line(480,117,480,145,'#6746ce',3);
          svg+=rect(222,145,140,54,'#c8f2e6',8)+text(292,180,'Mean '+mean.toFixed(2),22,'#00796e',700);
          return svg+flow(369,172,402,172)+rect(415,145,173,54,'#e6ddff',8)+text(501,180,'Combine',24,'#4935a0',700);
        },
        note:"Invented running feature. A zero indicates the keyword is absent.",
        readout:v=>'Mean running cue '+([1,0,1].slice(0,v).reduce((a,b)=>a+b,0)/v).toFixed(2)+'.'
      },
      aside:{
        title:'A summary should survive a shuffle',
        body:"The paper tests mean, an LSTM run over a random neighbor ordering, and pooling. The pooling aggregator transforms each neighbor row before taking an elementwise maximum.",
        ref:'Algorithm 1 and Section 3.3'
      }
    },
    {
      heading:"How does the title contribute separately?",
      text:"Keep the title feature “hills” at 1. Put it beside an average of 0.50 for the running clue to produce [1, 0.50], then use the same learned multipliers to mix this row that we use for every other post. In the toy use 0.4 × 1 + 0.6 × 0.50 = 0.70. If the sample contains only “Wet roots,” the mean becomes zero and the row’s output is 0.40. This **concatenation** keeps the original and neighborhood clues available separately.",
      figure:{
        alt:'The local word feature stays one while the neighbor mean varies, changing the first transformed running clue.',
        label:'Average from sampled neighbors (%)',min:0,max:100,step:10,value:50,
        h:232,
        draw:(v,g)=>{
          const {rect,text,flow,line}=g;
          const mean=(v/100).toFixed(2),out=(.4+.006*v).toFixed(2);
          let svg=text(119,34,'Own clue',23,'#4935a0',700)+text(324,34,'Neighbor mean',23,'#00796e',700)+text(531,34,'Combined',23,'#202238',700);
          svg+=rect(40,53,158,45,'#e6ddff',6)+text(119,83,'1.00',25,'#4935a0',700);
          svg+=rect(245,53,158,45,'#c8f2e6',6)+text(324,83,mean,25,'#00796e',700);
          svg+=g.path('M198 73 H208 Q215 73 215 62 V53 Q215 45 223 45 H460 Q467 45 467 53','#6746ce',2.5);
          svg+=flow(408,75,444,75,'#00796e',2.5)+rect(451,53,160,45,'#edeafa',6)+text(531,83,'[1.00, '+mean+']',23,'#202238',700);
          svg+=line(119,99,119,124,'#6746ce',2)+line(324,99,324,124,'#00796e',2);
          svg+=text(119,150,'0.4 × 1.00',23,'#4935a0',700)+text(324,150,'0.6 × '+mean,23,'#00796e',700)+text(222,150,'+',24,'#202238',700);
          svg+=text(428,150,'=',24,'#202238',700)+rect(451,122,160,43,'#ffe1bd',7)+text(531,151,out,27,'#c34e0e',700)+rect(454,160,151*Number(out),5,'#c34e0e',2);
          return svg+text(320,211,'One component of the new representation',23,'#202238',700);
        },
        note:"Invented transformation before normalization. The real layer applies a nonlinearity and rescales the updated row.",
        readout:v=>'With the post clue fixed at 1, the transform gives 0.4 × 1 + 0.6 × '+(v/100).toFixed(2)+' = '+(.4+.006*v).toFixed(2)+'.'
      },
      after:"The downstream classifier can use 0.70 as one of several features. It is not a 70% probability of the running label."
    },
    {
      heading:"How well did the recipe work on later posts?",
      text:"In the Reddit experiment, the first 20 days of September 2014 supply training posts and later posts from the selected communities are held out. Table 1 reports 0.950 micro-F1 for supervised GraphSAGE-mean versus 0.585 using only node features. Micro-F1 pools decisions before combining precision and recall. This **inductive** setup tests rows built for posts absent during training.\nFigure 2B varies neighborhood size on citation data. Larger samples can improve prediction while increasing work. Fresh posts with no links have fewer clues than the posts in the reported test.",
      after:"Connections from shared commenters carry useful evidence in this test. The method still relies on available post features and links in a new situation.",
      figure:{
        alt:'Reddit results from Table 1 show 0.585 micro-F1 using raw features and 0.950 using supervised GraphSAGE-mean.',
        label:'Use neighbor features?',min:1,max:2,step:1,value:2,
        h:205,
        draw:(v,g)=>{
          const {text,rect,line}=g;
          let svg=text(20,30,'Later Reddit posts',24,'#202238',700,'start')+text(618,30,'Micro-F1',22,'#686982',600,'end');
          for(const [i,[label,score]] of [['Raw features',.585],['GraphSAGE-mean',.950]].entries()){
            const y=55+63*i,color=i===0?'#285db5':'#6746ce';
            if(i===v-1)svg+=rect(12,y-4,616,42,'#f6f2ff',6,'#6141c8',2);
            svg+=text(221,y+27,label,22,'#202238',650,'end')+rect(234,y,315,34,'#f4f1fb',6)+rect(234,y,315*score,34,color,6);
            svg+=text(624,y+27,score.toFixed(3),23,color,700,'end');
          }
          return svg+line(234,47,234,165,'#686982',1.5)+text(234,190,'0',22,'#686982')+text(550,190,'1',22,'#686982');
        },
        note:"Reported supervised Reddit results, on a full zero-to-one scale.",
        readout:v=>v===1?'The raw post features score 0.585 micro-F1 on later Reddit posts.':'GraphSAGE-mean scores 0.950 supervised micro-F1, 0.365 above the raw-feature baseline in this experiment.'
      }
    }
  ],
  takeaway:"GraphSAGE samples some connected items and combines their clues with the new item’s own information. The same recipe works on items it never saw during training.",
  check:{
    question:"A uniform single-neighbor draw from two running threads and one gardening thread gives a running feature of 1 or 0. How does its average across many draws compare with the mean from reading all three once?",
    answer:"The single draw gives 1 with probability two thirds, so its expected value is 2/3. Reading all three gives (1 + 1 + 0)/3 = 2/3 every time. Single draws save work but add variability to any one prediction."
  }
};
