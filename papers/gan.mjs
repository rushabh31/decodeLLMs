export default {
  id:'gan',
  title:'Generative Adversarial Nets',
  authors:'Ian Goodfellow et al.',
  source:'https://arxiv.org/abs/1406.2661v1',
  year:2014,
  intro:'How can a network learn to draw handwritten digits without anyone telling it what to draw? Train a second network to tell its drawings from examples written by people.',
  sections:[
    {
      heading:'Practice with a skeptical reader',
      text:'Imagine a stack of cards marked 1 or 7. The **generator** turns a random list of numbers, called a seed, into a picture. The **discriminator** gets pictures from both the real stack and the generator. It scores how likely each picture is to have come from the real stack.\n\nHere, “real” only means that a person wrote the card. The generator has no digit label attached to its seed, so it has to learn both how the marks look and how often each digit appears.\nThe seed is a list of invented starting values for the generator. If the generator draws a rounded 7, the discriminator only sees the ink marks. It must judge whether those marks resemble the training examples from the real stack. No one assigns a particular interpretation to each seed coordinate in advance.',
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
        note:'Original card drawings illustrating the two inputs to the discriminator in Section 3.'
      }
    },
    {
      heading:'Take turns changing the two networks',
      text:'In the **discriminator’s turn**, mix cards from the real stack with cards drawn by the generator. Their sources are known, so the training signal pushes the discriminator’s score up for a real card and down for a generated card. Freeze the generator while making this adjustment.\n\nIn the **generator’s turn**, draw a new card. Freeze the discriminator and use its response to adjust the generator. The gradient tells us which adjustments to the generator’s weights would raise the card’s score. This feedback passes through the discriminator and reaches the generator’s drawing rules.\nA gradient describes a small direction of change in a network’s learned weights. In the first turn we change how the discriminator judges without correcting the generated image. In the second we ask how that judgment would respond to a changed picture. The discriminator’s weights stay fixed while its calculations carry that answer to the generator.',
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
        note:'The original algorithm alternates discriminator updates with one generator update. Only the active network changes on each turn.'
      }
    },
    {
      heading:'Follow one correction to a handwritten 7',
      text:'Hold the seed fixed and imagine the generator currently draws a straight slash. In one direction suggested by the gradient, the top stroke grows and the fixed discriminator’s score rises from 0.18 to 0.62. A generator can make a small move in that direction to make its 7 more convincing.\nSlide a little at a time and follow the stroke and the score together. The taller top stroke is one direction that helps in this sketch. A real gradient can change many pixels at once and can also alter what the generator draws from other seeds that share the same weights.',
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
        note:'These marks and scores are chosen for the illustration. In training an update changes internal weights that can affect many cards.'
      },
      after:'The person training the GAN never tells the generator to add a top stroke. The feedback comes from patterns the discriminator has already learned to recognize.'
    },
    {
      heading:'Draw a fresh card after training',
      text:'After training, draw a fresh seed and run just the generator. It uses everything it learned from the practice rounds to draw a card in one pass. The same seed with the same fixed weights produces the same card again. A new seed can produce a different digit, slant or stroke.\nA **forward pass** runs the seed through the trained drawing rules to get one image. During this sampling step the generator returns its drawing directly. Drawing another seed gives the same generator a new input to interpret.',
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
        note:'An illustrative seed-to-drawing rule. These cards are rendered with curves and illustrate how different seeds can change the generated output.'
      },
      aside:{
        title:'Why give the generator a different score?',
        formula:'Generator objective: maximize log D(G(z))',
        body:'G(z) draws a sample from noise z, and D is its estimated probability of being real. The game in Equation 1 instead minimizes log(1 − D(G(z))). The paper proposes maximizing log D(G(z)) for stronger feedback when the discriminator is rejecting nearly every early sample.',
        ref:'Section 3, Equation 1 and Algorithm 1'
      }
    },
    {
      heading:'A good forgery still needs variety',
      text:'Suppose the real stack is half 1s and half 7s. The generator might draw convincing 7s every time and miss the 1s entirely. A reader who sees equal numbers of real and generated cards can use that imbalance. If the generator eventually reproduces both the shapes and their frequencies, even the best discriminator can only give each picture a fifty-fifty score. That is the paper’s ideal result for matching distributions.\nAt the all-sevens setting, a 1 is a perfect clue to the card’s origin. As you add 1s to the generator’s output, that clue becomes weaker. If the generated and real decks have the same mix but differ in stroke quality, the discriminator can still use appearance.',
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
        note:'Toy distribution. Within each digit, assume the real and generated drawings are equally convincing. The readout is the chance a card of that digit came from the real stack.',
        readout:v=>`Real given 1: ${Math.round(500/(5+v))}% · Real given 7: ${Math.round(500/(15-v))}%`
      }
    },
    {
      heading:'What did the researchers actually draw?',
      text:'Figure 2 shows random samples, including MNIST handwritten digits. A neighboring training example lets the reader look for copying. Figure 3 blends seeds and shows the digits change along the path. In Table 1, the adversarial model reached 225 ± 2 in estimated mean test log-likelihood on MNIST, and Deep GSN reached 214 ± 1.1.\nHigher values mean the estimate assigns greater likelihood to held-out digits. The authors built it by placing smooth Gaussian bumps over generated samples. The ± values are standard errors across test examples. The estimation method itself can be noisy, especially for complex images.\nA seed path helps reveal whether nearby inputs yield related outputs. To assess coverage, sample many new seeds from the usual distribution and tally how often their drawings produce each kind of digit. A gallery can give clues about individual shapes before that broader check.',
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
        note:'A schematic inspired by Figure 3’s seed interpolation. The control blends seed coordinates. The toy strokes are illustrative.'
      }
    }
  ],
  takeaway:'A GAN learns to sample by making a generator practice against a discriminator that learns alongside it.',
  check:{
    question:'Half the real cards show a 1, but the generator only makes 7s. If the two sources are sampled equally, how could the discriminator use the digit alone?',
    answer:'Any 1 must have come from the real stack. Among the 7s, only one in three is real, because generated cards supply twice as many 7s as real cards do.\nImagine ten real cards and ten generated cards. Five of the real cards are 1s, and no generated card is. Five real cards and all ten generated cards are 7s. So five of the fifteen observed 7s are real. The discriminator’s best odds for that label depend on the mixture it actually reads.'
  }
}
