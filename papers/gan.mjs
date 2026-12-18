export default {
  id:'gan',
  title:'Generative Adversarial Nets',
  authors:'Ian Goodfellow et al.',
  source:'https://arxiv.org/abs/1406.2661',
  year:2014,
  intro:'How can a network learn to draw handwritten digits without anyone telling it what to draw? Train a second network to tell its drawings from examples written by people.',
  sections:[
    {
      heading:'Practice with a skeptical reader',
      text:'Imagine a stack of cards marked 1 or 7. The **generator** turns a random list of numbers, called a seed, into a picture. The **discriminator** gets pictures from both the real stack and the generator. It scores how likely each picture is to be real. One network improves at spotting generated drawings while the other improves at making convincing samples.',
      figure:{
        alt:'A real handwritten card and a card drawn from a random seed feed the same discriminator.',
        h:265,
        draw:(v,g)=>{
          const {text,rect,path,circle,arrow,flow}=g;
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
            path('M159 88 H365 Q394 88 394 119 V145','#00796e',3)+
            path('M349 213 H367 Q394 213 394 185 V145','#6746ce',3)+
            arrow(395,145,423,145)+rect(427,100,191,90,'#dceaff',16)+text(522,135,'Discriminator',24,'#285db5')+
            text(522,169,'How real?',22,'#285db5');
          return out;
        },
        note:'Original card drawings illustrating the two inputs to the discriminator in Section 3.'
      }
    },
    {
      heading:'Learn from the score',
      text:'Start with a generator that makes shaky 7s. The discriminator sees each source label and learns to score real cards high and generated cards low. For the generator’s turn, we hold the discriminator fixed and trace how a small change to the drawing would change its score. That feedback gives the generator a direction to adjust the marks on the card. After training, drawing a new card only needs the generator and a fresh seed.',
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
      text:'Suppose the real stack is half 1s and half 7s. The generator might draw convincing 7s every time and miss the 1s entirely. A reader who sees equal numbers of real and generated cards can use that imbalance. If the generator eventually reproduces both the shapes and their frequencies, even the best discriminator can only give each picture a fifty-fifty score. That is the paper’s ideal result for matching distributions.',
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
      text:'Figure 2 shows random samples, including MNIST handwritten digits. A neighboring training example lets the reader look for copying. Figure 3 blends seeds and shows the digits change along the path. In Table 1, the adversarial model reached 225 ± 2 in estimated mean test log-likelihood on MNIST, and Deep GSN reached 214 ± 1.1. Higher values mean the estimate assigns greater likelihood to held-out digits. The authors built it by placing smooth Gaussian bumps over generated samples. The ± values are standard errors across test examples. The estimation method itself can be noisy, especially for complex images.',
      figure:{
        alt:'Three points on a line between two seeds produce schematic handwritten digit variations.',
        h:192,
        draw:(v,g)=>{
          const {text,rect,path,line,circle}=g;
          let out=line(145,39,495,39,'#aa94e9',4);
          [145,320,495].forEach((x,i)=>{
            out+=circle(x,39,8,'#6746ce')+line(x,48,x,61,'#aa94e9',2.5)+rect(x-42,63,84,79,'#f2edff',10);
            const shapes=[
              `M${x-13} 99 Q${x-3} 93 ${x+4} 85 Q${x+1} 105 ${x+1} 127`,
              `M${x-21} 96 Q${x} 91 ${x+14} 86 Q${x+6} 105 ${x-2} 127`,
              `M${x-22} 87 Q${x+2} 82 ${x+24} 88 Q${x+12} 101 ${x-4} 127`
            ];
            out+=path(shapes[i],'#6746ce',5.5);
          });
          return out+text(145,174,'Seed A',22)+text(320,174,'Halfway',22)+text(495,174,'Seed B',22);
        },
        note:'A schematic of Figure 3’s seed interpolation experiment. The drawings here are illustrative.'
      }
    }
  ],
  check:{
    question:'A generator makes beautiful 7s, but none of its samples show a 1. Has it matched the stack of training cards?',
    answer:'No. It has learned a convincing version of one digit, but the real stack includes both. Matching the distribution also means producing 1s at the right frequency.'
  }
}
