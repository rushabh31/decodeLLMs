export default {
  id:'sage',
  title:'Inductive Representation Learning on Large Graphs',
  authors:'William L. Hamilton et al.',
  source:'https://arxiv.org/abs/1706.02216v4',
  year:2017,
  intro:'A forum gets a new post every minute. Can a model use the newest post’s connections to figure out where it belongs without retraining on the whole site?',
  sections:[
    {
      heading:'A new post arrives',
      text:'A post titled “Hills after rain” could belong in trail running or gardening. The forum can read the title and see that some commenters also replied to older threads. Draw a point for each post and connect two posts when they share a commenter. Now the new post has two running neighbors and one gardening neighbor.\n\nThe phrase “Hills after rain” arrived after training. GraphSAGE learns a shared procedure that can build a feature list for a new post from its text and connections. That feature list can then help predict the community.',
      after:'Imagine storing a row of numbers for every post the day training ends. When tomorrow’s post arrives, there is no row to look up. GraphSAGE solves that problem by learning how to fill in a row. The letters SAGE stand for **sample and aggregate**. The first operation picks nearby posts to read. The second combines their clues.\nThe link means only that someone commented on both posts. That person could easily enjoy running and growing vegetables. The network needs to learn how often those links actually help.',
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
        note:'Fictional forum graph. Green posts mention running. All three older posts share a commenter with the new one.',
        readout:v=>['Trail shoes offers a running clue.','Wet roots is related by a shared commenter but its text does not supply a running clue.','Hill repeats offers another running clue.'][v-1]
      }
    },
    {
      heading:'Sample neighbors in each round',
      text:'Some popular posts link to hundreds of threads. Looking up all their neighbors and all of those neighbors’ neighbors soon gets expensive. GraphSAGE builds the description in rounds called **layers**. It picks a limited number of neighbors at random for each layer. The new post needs only those sampled branches for the calculation.\n\nIf we pick three neighbors for the new post and three for each selected neighbor, we use up to nine second-hop slots. Two slots can lead to the same actual post when neighborhoods overlap. The slider keeps the selection order fixed so you can see exactly which branches are added.',
      after:'Set the sample size to two. The new post sends us to two older threads. Each of those sends us to two more, giving 2 × 2 = 4 second-hop slots. Increasing the sample by just one per round adds five slots at that outer edge. This multiplication is one reason to choose a budget before looking up the neighbors.',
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
      text:'The sampling step discovers what to look up. To compute a representation, start at the outermost posts and work back in. A selected neighbor in the first hop can already carry a summary of its own neighbors before it contributes to the new post.\n\nFor a one-layer calculation, give a nearby post 1 when it contains an explicit running cue and 0 otherwise. The sampled running clues [1, 0] have a mean of 0.50. If Hill repeats joins them, [1, 0, 1] has a mean of 0.67. This is the **mean aggregator**, which averages each feature separately.',
      after:'Follow the mean as the sample grows. The first post alone points entirely toward running. Wet roots brings the average down to a half, then Hill repeats brings it back up. A zero records the absence of our chosen keyword. It gives no direct proof that the writer was discussing gardening.',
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
      heading:'Keep the post’s own clue beside the average',
      text:'Suppose the new post has a “hills” feature of 1 from its title. Put that feature beside the sampled running average of 0.50 to make [1, 0.50]. This placement is called **concatenation**. It leaves the new post’s own clue available for the learned transformation to use separately from its neighbors’ clues.',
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
        note:'Toy transformation. The real model learns weights for all the components, applies a nonlinearity and rescales the result to length one.',
        readout:v=>'With the post clue fixed at 1, the transform gives 0.4 × 1 + 0.6 × '+(v/100).toFixed(2)+' = '+(.4+.006*v).toFixed(2)+'.'
      },
      after:'The example weights 0.4 and 0.6 turn those two inputs into a 0.70 feature. If the only sampled thread were Wet roots, its running cue of 0 would reduce that feature to 0.40. A downstream classifier uses all the new features together. Changing the sample can change the prediction even though the title stayed the same.\nIf all the neighboring threads contain a running cue, the toy output reaches 1.00. Here 0.70 and 1.00 are internal measurements. To turn those measurements into a community prediction the model still needs a rule trained on examples with known communities.'
    },
    {
      heading:'Test the recipe on later posts',
      text:'Using the same learned operations on posts that were absent during training is **inductive learning**. The paper tested this by training on the first 20 days of September 2014 and evaluating on later Reddit posts from the same selected set of communities. Links came from shared commenters, and post features included clues from titles and comments.\nFor a fair test, freeze the learned rule before you try it on the later posts. Otherwise the program could learn something about the new threads from their answer keys and credit that knowledge to its ability to handle new arrivals.',
      after:'Table 1 reports a micro-F1 of 0.950 for GraphSAGE-mean trained with labels, compared with 0.585 using the post features alone. Micro-F1 pools decisions across the communities before combining precision, the share of predictions that were right, and recall, the share of actual labels found.\nFigure 2B shows how larger samples improved results in the citation experiment while adding computation. A newly posted message may still have no comments or useful links. In that situation the method cannot bring in the same neighboring clues that were available in this evaluation.',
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
        note:'Published supervised results from Table 1, with bars on the full zero-to-one scale.',
        readout:v=>v===1?'The raw post features score 0.585 micro-F1 on later Reddit posts.':'GraphSAGE-mean scores 0.950 supervised micro-F1, 0.365 above the raw-feature baseline in this experiment.'
      }
    }
  ],
  takeaway:'GraphSAGE reuses a learned neighborhood recipe on new posts, with a sample size that trades computing cost for more clues.',
  check:{
    question:'The toy post has two running neighbors and one gardening neighbor. What running average could a one-neighbor sample give, and what would you expect from taking all three?',
    answer:'One sampled neighbor can give 1 or 0 depending on which post is drawn. All three give (1 + 0 + 1) / 3, or about 0.67. The larger sample makes the result less sensitive to any one thread.\nWith a uniform draw, a 1 occurs two times out of three in the long run. Across many single draws the expected average is also two thirds. The advantage of looking at all three distinct neighbors is that we get that fraction on this particular prediction, with no luck involved.'
  }
};
