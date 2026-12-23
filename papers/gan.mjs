export default {
  id:'gan',
  title:'Generative Adversarial Nets',
  authors:'Ian Goodfellow et al.',
  source:'https://arxiv.org/abs/1406.2661v1',
  year:2014,
  intro:"One learned system draws a digit. Another looks at it and tries to tell whether it came from a human. Follow what each system sees and what changes when they take turns practicing.",
  sections:[
    {
      heading:"What enters each network?",
      text:"The **generator** receives a row of random numbers and uses it to draw a card. Those numbers give it a source of variety. The **discriminator**, the learned judge, receives an image from the real stack or the generator. It returns a score for how likely the card is to be real.\nThe judge sees the marks on the card. The trainer also knows whether the card came from the real stack, which lets the trainer grade the judge.",
      figure:{
        alt:'A real handwritten card and a card drawn from a random seed feed the same discriminator.',
        h:265,label:'Card presented to the discriminator',min:1,max:2,step:1,value:1,
        draw:(v,g)=>{
          const {text,rect,path,circle,arrow,flow}=g;
          const fromStack=v===1, real=fromStack?'#00796e':'#b9b3ca', fake=fromStack?'#b9b3ca':'#6746ce';
          let out=text(101,31,'Real stack',24,'#00796e')+text(96,164,'Random seed',23,'#6746ce')+
            text(294,164,'Generated card',23,'#6746ce');
          out+=rect(49,54,89,81,'#c8f2e6',10,'#00796e',2)+rect(58,49,89,81,'#e8fbf4',10,'#00796e',2)+
            path('M92 72 Q107 67 119 70 Q108 86 101 107','#00796e',5)+
            rect(250,179,88,69,'#f3edff',10,'#6746ce',2)+path('M274 199 Q288 192 309 196 Q297 210 292 231','#6746ce',5);
          out+=rect(46,180,101,66,'#f3edff',10);
          [0,1,2,3,4,5,6].forEach((j)=>{
            out+=circle(60+j*11,211+14*Math.sin(j*2.3),3.8,'#6746ce');
          });
          out+=flow(155,211,237,211,'#6746ce')+
            path('M159 88 H365 Q394 88 394 119 V145',real,fromStack?4:2)+
            path('M349 213 H367 Q394 213 394 185 V145',fake,fromStack?2:4)+
            arrow(395,145,423,145,fromStack?real:fake)+rect(427,100,191,90,fromStack?'#c8f2e6':'#e6ddff',16)+text(522,135,'Discriminator',24,'#285db5')+
            text(522,169,'How real?',22,'#285db5');
          return out;
        },
        readout:v=>v===1?'A person wrote this card. The discriminator receives only the image.':'The generator drew this card from a seed. The discriminator receives only the image.',
        note:"Switch between a handwritten card and a card made by the program. The judge sees a picture in either case. Only the maker gets the random numbers."
      }
    },
    {
      heading:"Which weights move on each turn?",
      text:"First, keep the artist’s rule fixed and show the judge a mix of real and made-up cards. Adjust the judge so it gives real cards higher scores and generated cards lower ones. Next keep the judge’s rule fixed and draw a fresh card. Ask which small changes to the generated marks would raise its score. Trace those changes back to the artist’s adjustable numbers and move them.\nThat trace uses a **gradient**, a calculation of which small changes affect the score and how strongly. The judge still supplies that information during the artist’s turn, even though the judge’s own numbers are held fixed.",
      figure:{
        alt:'The same generator and discriminator alternate between updating and holding their weights fixed.',
        label:'Training turn',min:1,max:2,step:1,value:1,h:245,
        draw:(v,g)=>{
          const {text,rect,path,arrow,circle}=g;
          const d=v===1;
          const ink=d?'#00796e':'#6746ce';
          let art=text(119,37,'Real stack',23,'#00796e')+text(119,167,'Generator',24,'#6746ce')+text(485,117,'Discriminator',25,'#00796e');
          art+=rect(55,52,126,55,d?'#c8f2e6':'#eeedf4',11)+path('M98 69 Q117 63 137 67 L113 93',d?'#00796e':'#8b869d',4);
          art+=rect(23,121,193,112,'none',13,d?'#b7acc8':'#6746ce',d?2:4);
          art+=rect(378,72,210,112,'none',13,d?'#00796e':'#b7acc8',d?4:2);
          art+=text(119,210,d?'Hold fixed':'Update weights',22,d?'#6d6880':ink)+text(485,156,d?'Update weights':'Hold fixed',22,d?ink:'#6d6880');
          art+=arrow(220,147,369,147,'#6746ce')+text(295,122,'Fake card',21,'#6746ce');
          if(d){
            art+=path('M186 79 H292 Q312 79 312 91 V97 H370','#00796e',2.5)+arrow(340,97,370,97,'#00796e',2.5);
          }else{
            art+=arrow(363,194,227,194,'#6746ce')+text(294,222,'Feedback',21,'#6746ce');
          }
          return art;
        },
        readout:v=>v===1?'Learn which cards came from the real stack.':'Adjust the generator so its cards score higher.',
        note:"Algorithm 1 alternates discriminator updates with one generator update. The diagram marks the weights unlocked at each step."
      }
    },
    {
      heading:"What can the score say about a single mark?",
      text:"Keep the starting random numbers, called the seed, fixed for an invented 7. Initially the generator makes a slash and the fixed discriminator gives it 0.18. Along one helpful direction, the top stroke becomes more pronounced and the score reaches 0.62. The gradient gives a local change in the generator weights that can increase the score.\nMove the example a little first. A learned weight can alter several pixels and affect drawings from other seeds at the same time.",
      figure:{
        alt:'A generated mark gradually gains a top stroke and its illustrative real-card score rises.',
        label:'Toy generator correction',min:0,max:4,step:1,value:2,h:227,
        draw:(v,g)=>{
          const {text,rect,path,flow,line}=g;
          const score=[.18,.25,.36,.50,.62][v];
          let art=text(129,32,'Before',23)+text(324,32,'After',24,'#6746ce')+text(521,32,'Real-card score',23,'#00796e');
          art+=rect(78,62,105,117,'#f2edff',12)+path('M151 82 L115 153','#6746ce',8);
          art+=flow(189,120,258,120)+rect(271,62,105,117,'#f2edff',12)+path('M'+(343-12*v)+' '+(83+v)+' Q'+(343-4*v)+' 75 343 82 L303 153','#6746ce',8);
          art+=rect(432,104,173,21,'#e1f2ed',9)+rect(432,104,173*score,21,'#00796e',9)+text(523,158,score.toFixed(2),32,'#00796e');
          return art+text(319,215,'Same seed, updated generator',23);
        },
        readout:v=>'Illustrative score '+[.18,.25,.36,.50,.62][v].toFixed(2),
        note:"Invented drawings and scores. The picture shows a possible effect of a generator update, with the discriminator fixed."
      },
      after:"The top stroke is an illustration of what the generator could learn. The maker gets feedback from the judge’s score for the whole card. Nobody gives it an answer key for each stroke."
    },
    {
      heading:"Which network draws the finished card?",
      text:"Once training ends, sample a seed and run the generator once. The discriminator has taught the generator through updates, so it can be left out of this sampling path. Changing the seed can yield a different digit, tilt or stroke. Feeding the same seed to the same deterministic network reproduces the same image.",
      figure:{
        alt:'A toy generator maps the selected seed to a handwritten seven with a different slant.',
        label:'Seed index',min:1,max:7,step:1,value:4,h:241,
        draw:(v,g)=>{
          const {text,rect,path,circle,flow}=g;
          const slant=(v-4)*9;
          let out=text(103,37,'Seed',24,'#6746ce')+text(312,37,'Generator',24,'#6746ce')+
            text(534,37,'New card',24,'#00796e');
          out+=rect(30,65,152,133,'#f4efff',14)+rect(462,63,144,137,'#eafaf4',13,'#00796e',2);
          for(let i=0;i<9;i++){
            const x=56+(i%3)*49,y=92+Math.floor(i/3)*39;
            out+=circle(x,y,5+(Math.sin(v*1.9+i*1.3)+1)*5,i%2===0?'#6746ce':'#ac95ef');
          }
          for(let layer=0;layer<2;layer++){
            const x=281+31*layer;
            for(let j=0;j<3;j++){
              for(let k=0;k<3;k++)out+=path(`M${x} ${101+30*j} L${x+31} ${101+30*k}`,'#baaaee',1.5);
            }
          }
          for(let i=0;i<9;i++)out+=circle(281+(i%3)*31,101+Math.floor(i/3)*30,6,'#6746ce');
          out+=flow(190,131,264,131)+flow(355,131,451,131)+
            path(`M493 104 Q522 88 ${571+slant/3} 103 Q${557+slant/2} 120 ${526+slant} 168`,'#00796e',8)+
            text(319,231,'One pass makes one sample',23);
          return out;
        },
        readout:v=>{
          const angle=v<4?'leans farther left':v>4?'stands more upright':'has a middle slant';
          return 'Seed '+v+' produces a 7 that '+angle+'.';
        },
        note:"The selected seed controls an invented curve-based drawing. Follow its changes as you choose another seed."
      },
      aside:{
        title:'Why give the generator a different score?',
        formula:'Generator objective: maximize log D(G(z))',
        body:"Equation 1 trains the generator to minimize log(1 − D(G(z))). The paper also proposes maximizing log D(G(z)). When early fakes are rejected with high confidence, the second objective supplies a stronger gradient. Both have the same desired matching point.",
        ref:'Section 3, Equation 1 and Algorithm 1'
      }
    },
    {
      heading:"Can the judge spot a missing digit?",
      text:"Take ten real cards, five 1s and five 7s. If all ten fakes are 7s, every visible 1 is real. Of the fifteen visible 7s, only five are real, so a digit-only discriminator gives a 7 chance 1/3. Add generated 1s until five of each digit are made and that frequency clue disappears.\nIf the real and generated distributions agree for every possible picture, an optimal discriminator that receives them equally often returns 1/2. Matching two digit counts alone leaves room for clues about stroke quality.",
      figure:{
        alt:'Two stacks of digit cards show how different proportions affect the ideal discriminator’s scores for ones and sevens.',
        label:'1s among 10 generated cards',min:0,max:10,step:1,value:2,h:241,
        draw:(v,g)=>{
          const {text,rect}=g;
          let out='';
          [[39,5,'Real cards'],[115,v,'Generated']].forEach(([y,ones,label])=>{
            out+=text(139,y+29,label,22,'#202238',650,'end');
            for(let i=0;i<10;i++){
              const x=158+i*46, one=i<ones;
              out+=rect(x,y,36,45,one?'#c8f2e6':'#e6ddff',7)+text(x+18,y+31,one?'1':'7',25,one?'#00796e':'#6746ce');
            }
          });
          return out+text(320,211,'Equal stacks make source clues disappear',23);
        },
        note:"Invented equal-sized stacks. Within each digit the exercise holds drawing quality equal so the count comparison is enough.",
        readout:v=>`Real given 1: ${Math.round(500/(5+v))}% · Real given 7: ${Math.round(500/(15-v))}%`
      }
    },
    {
      heading:"How did the authors compare samples?",
      text:"Figure 2 pairs selected generated examples with nearby training images so readers can examine possible copying. Figure 3 looks at a different question: the change in a drawing when a seed moves along a line between two points. Neither gallery alone measures how often a model covers every digit shape.\nTable 1 estimates test log-likelihood for MNIST by putting Gaussian bumps around the generated samples. The adversarial model reaches 225 ± 2 and Deep GSN reaches 214 ± 1.1. Higher is better in that estimate, and ± gives test-example standard error. The approximation can be noisy in high-dimensional images, so this number and the galleries describe different things.",
      figure:{
        alt:'A point moves continuously between two toy seeds. The bend and stroke of the generated handwritten digit change.',
        h:215,label:'Blend from seed A to B',min:0,max:10,step:1,value:5,
        draw(v,g){
          const {text,rect,path,line,circle}=g
          const t=v/10, x=145+350*t
          return line(145,42,495,42,'#aa94e9',4)+circle(145,42,7,'#aa94e9')+circle(495,42,7,'#aa94e9')
            +circle(x,42,12,'#6746ce')+line(x,54,320,83,'#aa94e9',2)
            +rect(267,83,106,87,'#f2edff',10)
            +path(`M${305-9*t} ${122-12*t} Q313 ${116-11*t} ${325+20*t} ${105+5*t} Q${325+9*t} 131 ${325-9*t} 153`,'#6746ce',5.5)
            +text(145,197,'Seed A',22)+text(320,197,`${10*v}% from B`,22,'#6746ce')+text(495,197,'Seed B',22)
        },
        readout:v=>`The blend uses ${100-10*v}% of seed A and ${10*v}% of seed B. The toy generator draws a digit for that blend.`,
        note:"Toy seed interpolation after Figure 3. Measured MNIST estimates are in Table 1 and come from the authors’ Gaussian-density procedure."
      }
    }
  ],
  takeaway:"One program makes examples and another learns to judge their source. After practicing together, the first can make a new example by itself from fresh random numbers.",
  check:{
    question:"The real stack has five 1s and five 7s. The generator changes so it produces two 1s and eight 7s. What realness probability per digit does a digit-only discriminator assign when stacks are sampled equally?",
    answer:"For 1s, five of seven are real, about 71%. For 7s, five of thirteen are real, about 38%. These probabilities move toward half from the all-sevens case, while the frequency imbalance still supplies a clue."
  }
}
