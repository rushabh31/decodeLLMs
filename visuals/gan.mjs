export default [
  {
    section:1,refs:[],label:'Fake card’s real probability (%)',min:5,max:95,step:5,value:25,h:220,
    alt:'Positive loss bars show how the discriminator penalty changes when it rates a fake card as real.',
    note:'Toy loss calculation for one fake card and one fixed real card. The plotted loss is the negative of the discriminator’s maximization term.',
    draw(v,g){
      const {text,rect}=g;
      let out=text(319,30,'Discriminator’s penalty',25);
      [[65,'Real card',-Math.log(.8),'#00796e'],[123,'Fake card',-Math.log(1-v/100),'#6746ce']].forEach(([y,label,n,c])=>{
        out+=text(154,y+27,label,22,c,650,'end')+rect(176,y,n*121,30,c,6)+text(187+n*121,y+25,n.toFixed(2),23,c,700,'start');
      });
      return out+text(323,197,'Real card rating stays at 0.80',22);
    },
    readout(v){return 'Rating the fake card '+v+'% real costs '+(-Math.log(1-v/100)).toFixed(2)+' on the fake example.';}
  },
  {
    section:2,refs:[],label:'Discriminator score for a fake (%)',min:1,max:99,step:1,value:10,h:220,
    alt:'Two bars compare the magnitude of the generator gradient signals as the discriminator’s score for a fake changes.',
    note:'Toy calculation from Section 3. It shows slope magnitudes with respect to the discriminator logit, before feedback travels through either network.',
    draw(v,g){
      const {text,rect}=g;
      let out=text(320,31,'Size of the generator signal',25);
      [[77,'Minimax',v/100,'#b52e62'],[144,'Alternative',1-v/100,'#00796e']].forEach(([y,label,n,c])=>{
        out+=text(141,y+24,label,22,c,650,'end')+rect(162,y,n*390,28,c,5)+text(172+n*390,y+24,n.toFixed(2),22,c,700,'start');
      });
      return out;
    },
    readout(v){return 'Original slope magnitude '+(v/100).toFixed(2)+' versus alternative '+(1-v/100).toFixed(2)+'.';}
  },
  {
    section:3,refs:[['1',3]],label:'Adversarial training phase',min:1,max:4,step:1,value:1,h:300,
    alt:'Real and generated densities, discriminator scores, and transformed seeds move through four alternating phases.',
    note:'Figure 1, adapted with two toy bell-shaped densities. Uniform seeds are mapped to a changing generated density. Neither the axes nor the update magnitudes are measured.',
    draw(v,g){
      const {text,path,line,arrow,circle}=g;
      const center=[247,247,308,355][v-1], phase=['Starting pair','Discriminator update','Generator update','Ideal match'][v-1];
      let out=text(319,30,phase,24)+line(51,185,596,185)+line(51,245,596,245)+text(82,277,'Uniform seeds',20,'#6746ce',600,'start');
      const gaussian=(x,m)=>Math.exp(-((x-m)**2)/10240);
      let a='',b='',d='';
      for(let x=55;x<=590;x+=5){
        const real=gaussian(x,355),fake=gaussian(x,center);
        const fixedFake=v===3?gaussian(x,247):fake;
        const disc=v===1?.5+(real-fake)*.22:real/(real+fixedFake);
        const start=x===55?'M':'L';
        a+=start+x+' '+(179-97*real); b+=start+x+' '+(179-97*fake); d+=start+x+' '+(162-97*disc);
      }
      out+='<path d="'+a+'" fill="none" stroke="#202238" stroke-width="2.5" stroke-dasharray="4 5"/>'+path(b,'#00796e',3)+path(d,'#285db5',2.8);
      for(let i=0;i<9;i++){
        const x=82+i*58, end=center+(i-4)*24;
        out+=circle(x,245,4,'#6746ce')+arrow(x,238,end,193,'#6746ce',1.7);
      }
      return out+text(154,57,'Real',22)+text(321,57,'Generated',22,'#00796e')+text(510,57,'Discriminator',22,'#285db5');
    },
    readout(v){return ['The generated density sits left of the data.','With the generator fixed, the discriminator learns where real examples are more common.','The generator shifts toward regions that score higher.','The two densities match and the best discriminator returns one half.'][v-1];}
  },
  {
    section:4,refs:[['2',6]],label:'Dataset panel',min:1,max:4,step:1,value:1,h:222,
    alt:'A schematic generated sample sits beside a similar training image, with selectable dataset panels.',
    note:'Figure 2 showed randomly drawn samples and nearest training examples. These original line drawings mark what the reader should compare and do not reproduce the model’s output.',
    draw(v,g){
      const {text,rect,circle,path,arrow}=g;
      const title=['MNIST','Toronto Faces','CIFAR-10 · fully connected','CIFAR-10 · convolutional'][v-1];
      let out=text(320,30,title,24)+text(165,209,'Generated sample',22)+text(478,209,'Nearest example',22);
      [165,478].forEach((x,i)=>{
        out+=rect(x-53,57,106,118,i?'#c8f2e6':'#e6ddff',12);
        const ink=i?'#00796e':'#6746ce';
        if(v===1)out+=path('M'+(x-21)+' 91 Q'+x+' '+(71+i*11)+' '+(x+24)+' 86 L'+(x-5+i*6)+' 149',ink,7);
        if(v===2)out+=circle(x,111,34,'#fff',ink,3)+circle(x-11,105,3,ink)+circle(x+11,105+i*4,3,ink)+path('M'+(x-13)+' 123 Q'+x+' '+(140-i*9)+' '+(x+14)+' 122',ink,3);
        if(v>=3)out+=path('M'+(x-34)+' 143 l14 -22 10 9 19 -32 24 23 v22Z',ink,3,ink)+circle(x+17,89+i*11,10,'#ffcc77');
      });
      return out+arrow(237,116,399,116);
    },
    readout(v){return ['Compare the shape and placement of strokes.','Compare the pose and expression of the face.','Compare the broad forms in the low-resolution image.','Compare the content with the training neighbor shown by the authors.'][v-1];}
  },
  {
    section:4,refs:[['3',7]],label:'Position between two seeds',min:0,max:8,step:1,value:3,h:215,
    alt:'A schematic digit changes as the seed moves along a line between two endpoints.',
    note:'Figure 3, schematic. The paper computes the images from interpolated noise seeds with a fixed generator. Here the curve is hand drawn to show a change in stroke shape.',
    draw(v,g){
      const {text,rect,line,circle,path}=g;const x=95+56*v;
      return rect(258,22,122,106,'#e6ddff',13)+path('M'+(308-4*v)+' '+(59-v)+' Q'+(317+2*v)+' 39 '+(323+4*v)+' 54 L'+(324-v)+' 105','#6746ce',8)+
        line(95,156,543,156,'#9a84e2',4)+circle(95,156,7,'#6746ce')+circle(543,156,7,'#6746ce')+circle(x,156,11,'#00796e','#fff',2)+
        text(94,194,'Seed A',22)+text(544,194,'Seed B',22);
    },
    readout(v){return Math.round(v/8*100)+'% of the way from seed A to seed B.';}
  },
  {
    section:5,refs:[],label:'Fraction of generated 1s (%)',min:0,max:50,step:5,value:15,h:205,
    alt:'Two stacks visualize missing digit variety as the generator produces too many sevens.',
    note:'Toy distribution. Real cards remain evenly split. Varying the generated 1s helps distinguish a plausible individual image from a matching distribution.',
    draw(v,g){
      const {text,rect}=g;
      let out=text(103,75,'Real',23,'#00796e')+text(103,145,'Generated',22,'#6746ce');
      [[52,10],[123,v/5]].forEach(([y,count])=>{
        for(let i=0;i<20;i++){
          const one=i<count,x=181+i*21;
          out+=rect(x,y,18,44,one?'#c8f2e6':'#e6ddff',3)+text(x+9,y+29,one?'1':'7',19,one?'#00796e':'#6746ce');
        }
      });
      return out;
    },
    readout(v){return 'Real cards are 50% 1s. Generated cards are '+v+'% 1s and '+(100-v)+'% 7s.';}
  },
  {section:4,refs:[],label:'Width of the Gaussian bumps',min:1,max:9,step:1,value:3,h:245,
   alt:'Changing kernel width stretches three Gaussian bumps over generated samples and changes the resulting density at the test point.',
   note:'A one-dimensional toy for the density estimate in the GAN paper’s evaluation. Real images are high-dimensional. Both the chosen width and the generated samples affect the estimate.',
   readout:v=>{
     const s=v/3
     const p=[2,4,8].reduce((a,z)=>a+Math.exp(-.5*((6-z)/s)**2)/(s*Math.sqrt(2*Math.PI)),0)/3
     return `Width ${s.toFixed(2)}. Estimated density at test position six is ${p.toFixed(3)}.`
   },
   draw:(v,g)=>{
     const {text,line,path,circle}=g
     const s=v/3, samples=[2,4,8]
     const kernel=(x,z)=>Math.exp(-.5*((x-z)/s)**2)/(s*Math.sqrt(2*Math.PI))
     const density=x=>samples.reduce((a,z)=>a+kernel(x,z),0)/3
     const curve=f=>Array.from({length:101},(_,i)=>`${i?'L':'M'}${51+5.36*i} ${171-255*f(i/10)}`).join('')
     const px=51+53.6*6
     return text(153,30,'Average of three bumps',21,'#6746ce')+text(px,60,'Test point',21,'#b52e62')
       +line(51,171,587,171,'#dceaff',2)
       +samples.map(z=>path(curve(x=>kernel(x,z)/3),'#aa94e9',1.7)+circle(51+53.6*z,171,5,'#6746ce')).join('')
       +path(curve(density),'#6746ce',3.5)+line(px,68,px,171,'#b52e62',2)+circle(px,171-255*density(6),6,'#b52e62')
       +text(320,222,`Test density: ${density(6).toFixed(3)}`,22,'#b52e62')
   }},
];
