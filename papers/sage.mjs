export default {
  id:'sage',
  title:'Inductive Representation Learning on Large Graphs',
  authors:'William L. Hamilton et al.',
  source:'https://arxiv.org/abs/1706.02216',
  year:2017,
  intro:'A forum gets a new post every minute. Can a model use the newest post’s connections to figure out where it belongs without retraining on the whole site?',
  sections:[
    {
      heading:'A new post arrives',
      text:'A post titled “Hills after rain” could be about trail running or gardening. Suppose someone who replied to it also commented in two running threads. Put each post at a point in a graph and draw a link when two posts share a commenter. GraphSAGE learns a recipe that combines a post’s own clues with clues from nearby posts.',
      figure:{
        alt:'A new forum post links to three older posts through shared commenters.',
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
          return svg+text(320,224,'New post',24,'#4935a0',700);
        },
        note:'Fictional forum graph. Green posts mention running. All three older posts share a commenter with the new one.'
      }
    },
    {
      heading:'Sample neighbors in each round',
      text:'Some popular posts have hundreds of links. GraphSAGE samples a set number of neighbors to limit how many threads it reads. It expands that sample one round at a time. With two rounds, it gathers links from the new post and then links from the selected posts. A sample size of three can already reach nine posts in the second round.',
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
        note:'Toy graph with a fixed selection order so the slider is easy to compare. GraphSAGE draws samples at random in the paper.',
        readout:v=>v+' post slots in round one and up to '+v*v+' in round two.'
      }
    },
    {
      heading:'Turn those clues into a feature list',
      text:'After sampling outward, the model computes inward. One option is the **mean aggregator**, which averages each feature across the sampled neighbors. Say the three neighboring posts have running cues of 1, 0 and 1. Their average is 0.67 when all three are sampled. GraphSAGE places this summary alongside the target post’s own features and applies a learned transformation to the combined list.',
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
        note:'Toy keyword feature. Real GraphSAGE carries whole lists of numbers and repeats the operation across layers.',
        readout:v=>'Mean running cue '+([1,0,1].slice(0,v).reduce((a,b)=>a+b,0)/v).toFixed(2)+'.'
      },
      aside:{
        title:'A summary should survive a shuffle',
        body:'A set of linked posts has no natural order. A mean gives the same result after a shuffle. The paper’s pooling aggregator first transforms each neighbor’s features, then keeps the largest value in each position. The authors also test an LSTM aggregator on randomly ordered neighbors.',
        ref:'Algorithm 1 and Section 3.3'
      }
    },
    {
      heading:'Test the recipe on later posts',
      text:'This is **inductive learning**. The network learns shared operations it can apply to a new node with features and a usable neighborhood. In the paper’s Reddit test, the model trained on posts from the first 20 days of September 2014. Evaluation used later posts from the same set of 50 large communities.',
      after:'Table 1 reports a micro-F1 of 0.950 for supervised GraphSAGE-mean, compared with 0.585 using raw features alone. Micro-F1 combines precision and recall after pooling decisions across classes. The result depends on the features and links available in this particular graph. Figure 2B also found that increasing the sample size helped on the paper’s citation experiment, with diminishing gains.',
      figure:{
        alt:'Reddit results from Table 1 show 0.585 micro-F1 using raw features and 0.950 using supervised GraphSAGE-mean.',
        h:205,
        draw:(v,g)=>{
          const {text,rect,line}=g;
          let svg=text(20,30,'Later Reddit posts',24,'#202238',700,'start')+text(618,30,'Micro-F1',22,'#686982',600,'end');
          for(const [i,[label,score]] of [['Raw features',.585],['GraphSAGE-mean',.950]].entries()){
            const y=55+63*i,color=i===0?'#285db5':'#6746ce';
            svg+=text(221,y+27,label,22,'#202238',650,'end')+rect(234,y,315,34,'#f4f1fb',6)+rect(234,y,315*score,34,color,6);
            svg+=text(624,y+27,score.toFixed(3),23,color,700,'end');
          }
          return svg+line(234,47,234,165,'#686982',1.5)+text(234,190,'0',22,'#686982')+text(550,190,'1',22,'#686982');
        },
        note:'Published supervised results from Table 1, with bars on the full zero-to-one scale.'
      }
    }
  ],
  check:{
    question:'A new post shares a commenter with twenty other posts. What might change if you sample only one of them?',
    answer:'A single draw could miss relevant clues or pick an unusual thread. A larger sample costs more to compute and can give a more stable view of the neighborhood.'
  }
};
