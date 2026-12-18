export default [
  {
    section:1,refs:[['1',3]],label:'Vision Transformer stage',min:1,max:4,step:1,value:1,h:240,
    alt:'A gridded bird scene becomes patch tokens, enters the encoder with a class token, and yields a bird label.',
    note:'Figure 1, with a teaching bird scene and compressed encoder block. The highlighted stage follows the same patch through the model.',
    draw(v,g){
      const {text,rect,line,circle,path,arrow}=g;
      const labels=['Patch grid','Token sequence','Encoder','Prediction'];
      let out=text(321,33,labels[v-1],25);
      out+=rect(27,59,136,136,'#dceaff',10)+circle(100,111,23,'#c8f2e6','#00796e',2)+circle(122,94,14,'#c8f2e6','#00796e',2)+
        path('M135 94 l16 4 -17 4 Z','#c34e0e',2,'#ffe1bd')+line(45,163,145,159,'#946345',5);
      for(let i=1;i<4;i++)out+=line(27+i*34,60,27+i*34,194,'#8c75bb',1)+line(28,59+i*34,162,59+i*34,'#8c75bb',1);
      out+=rect(95,93,34,34,'none',1,'#6746ce',v===1?4:2)+arrow(167,128,199,128);
      ['Class','1','2','3'].forEach((s,i)=>{
        const y=58+i*40;out+=rect(207,y,98,33,i===0?'#c8f2e6':i===2?'#e6ddff':'#f0ecf7',6,i===2&&v===2?'#6746ce':'none',3)+text(256,y+23,s,19);
      });
      out+=arrow(309,128,342,128)+rect(347,87,126,82,v===3?'#e6ddff':'#f3eff8',11)+text(411,118,'Attention',21)+text(411,148,'MLP',21)+arrow(478,128,510,128)+
        rect(515,102,101,51,v===4?'#c8f2e6':'#edf8f4',9)+text(566,134,'Bird',24,'#00796e');
      return out+text(318,231,['Split image into squares','Add learned positions','Mix clues across patches','Read the class token'][v-1],22);
    },
    readout(v){return ['Divide the image into equally sized square patches.','Flatten and project the patches, add position vectors, and prepend a class token.','Self-attention mixes token information before each per-token MLP.','The final class vector goes into the prediction head.'][v-1];}
  },
  {
    section:2,refs:[['12',19]],label:'Input resolution',min:1,max:3,step:1,value:2,h:353,
    alt:'Increasing input image resolution expands the patch grid and its pairwise attention map.',
    note:'Exact patch counts for 16-pixel patches. Figure 12 separately benchmarks real runtime and the largest batch that fits. Its ViTs ran at similar speed to comparable ResNets and fit larger per-core batches. Counts here do not estimate that measured runtime.',
    draw(v,g){
      const {text,rect,line,arrow}=g;
      const n=[14,24,32][v-1],px=n*16;
      let out=text(158,32,'Patch grid',24)+text(479,32,'Attention pairs',24);
      const w=45+n*3.6,x=159-w/2,y=124-w/2;
      out+=rect(x,y,w,w,'#dceaff',0,'#285db5',2);
      for(let i=1;i<n;i++)out+=line(x+i*w/n,y,x+i*w/n,y+w,'#6e8cb5',.8)+line(x,y+i*w/n,x+w,y+i*w/n,'#6e8cb5',.8);
      out+=arrow(254,124,353,124)+rect(383,68,196,111,'#e6ddff',12)+text(481,114,n*n+' × '+n*n,25,'#6746ce')+text(481,149,(n**4).toLocaleString('en-US'),24,'#6746ce');
      out+=text(157,218,px+' px · '+n*n+' patches',22)+line(35,241,602,241,'#cec6df',2);
      out+=text(160,272,'Reported timing',22)+text(473,272,'Largest batch per core',22);
      out+=text(160,309,'ViT ≈ ResNet',24,'#285db5')+text(473,309,'ViT > ResNet',24,'#00796e');
      return out;
    },
    readout(v){const n=[14,24,32][v-1];return n*n+' patches at '+n*16+' pixels per side, with '+(n**4).toLocaleString('en-US')+' patch-to-patch pairs. The paper reports comparable runtime and a ViT memory advantage.';}
  },
  {
    section:3,refs:[['3',7],['4',7]],label:'Pre-training data scale',min:1,max:3,step:1,value:2,h:252,
    alt:'Exact ViT-Base and ViT-Large ImageNet transfer accuracies are paired with a schematic few-shot curve comparison.',
    note:'Figure 3’s transfer task uses the numerical values supplied in Table 5. The few-shot branch summarizes Figure 4 qualitatively; curve heights and crossing positions are schematic.',
    draw(v,g){
      const {text,rect,line,path,circle}=g;
      const [dataset,b,l]=[['ImageNet',77.91,76.53],['ImageNet-21k',83.97,85.15],['JFT-300M',84.15,87.12]][v-1];
      let out=text(164,32,dataset,24)+text(478,32,'Few-shot scale trend',23)+line(321,52,321,210,'#e0d9ea',2);
      [[70,'Base/16',b,'#285db5'],[139,'Large/16',l,'#00796e']].forEach(([y,s,n,c])=>{
        out+=text(47,y+21,s,18,c,650,'start')+rect(47,y+31,(n-70)*11,18,c,4)+text(56+(n-70)*11,y+48,n.toFixed(2),19,c,700,'start');
      });
      const xx=[382,466,556],ya=[168,140,132],yb=[194,150,94],i=v-1;
      out+=line(369,205,585,205)+path('M382 168 Q453 130 556 132','#b52e62',3)+path('M382 194 Q463 158 556 94','#6746ce',3)+
        circle(xx[i],ya[i],6,'#b52e62')+circle(xx[i],yb[i],6,'#6746ce')+text(415,236,'ResNet',20,'#b52e62')+text(537,236,'ViT',20,'#6746ce');
      return out;
    },
    readout(v){return ['ImageNet pre-training: Base 77.91%, Large 76.53%. In the separate JFT few-shot comparison, convolutional models have an advantage at smaller data scales.','ImageNet-21k pre-training: Base 83.97%, Large 85.15%.','JFT pre-training: Base 84.15%, Large 87.12%. Larger ViTs improve at scale in the separate few-shot experiment.'][v-1];}
  },
  {
    section:3,refs:[['8',16]],label:'Scaling choice',min:1,max:4,step:1,value:1,h:230,
    alt:'A schematic plot highlights reported few-shot trends for depth, patch size, width and increasing all dimensions.',
    note:'Figure 8, trend schematic. Eight layers, hidden width 1,024, MLP width 2,048 and 32-pixel patches define the common starting point. Curves indicate qualitative trends.',
    draw(v,g){
      const {text,line,path,circle}=g;
      const curves=[
        ['Depth','M92 177 C181 113 278 60 553 53'],
        ['Smaller patches','M92 177 C202 159 302 103 553 75'],
        ['Width','M92 177 C202 173 353 145 553 124'],
        ['All dimensions','M92 177 C206 140 356 85 553 60']
      ];
      let out=text(318,29,curves[v-1][0],26)+line(76,194,579,194)+line(76,64,76,194);
      curves.forEach(([s,d],i)=>{out+=path(d,i===v-1?'#6746ce':'#d4ccdf',i===v-1?4:2);});
      return out+circle(92,177,6,'#00796e')+text(224,186,'Common starting model',18)+text(425,221,'Relative compute →',22);
    },
    readout(v){return ['Adding depth gave the biggest gains in the tested range, with diminishing returns.','Smaller patches increase sequence length and improved the tested few-shot models.','Increasing hidden width alone produced smaller improvements.','Scaling all dimensions gave robust improvements.'][v-1];}
  },
  {
    section:4,refs:[['2',6]],label:'VTAB group',min:1,max:3,step:1,value:3,h:235,
    alt:'Three bars compare Vision Transformer variants on the chosen group of VTAB tasks.',
    note:'Figure 2, using group averages recomputed from the rounded per-task results in Table 9. Minor differences from plotted averages are possible.',
    draw(v,g){
      const {text,rect}=g;
      const groups=[
        ['Natural · 7 tasks',[95.3,85.5,75.2,99.7,97.2,65,88.9],[95.4,81.9,74.3,99.7,96.7,63.5,87.4],[90.8,84.1,74.1,99.3,92.7,61,80.9]],
        ['Specialized · 4 tasks',[83.3,96.7,91.4,76.6],[83.6,96.5,89.7,77.1],[82.5,95.6,85.2,75.3]],
        ['Structured · 8 tasks',[91.7,63.8,53.1,79.4,63.3,84.5,33.2,51.2],[86.4,63.1,49.7,74.5,60.5,82.2,36.2,51.1],[70.3,56.1,41.9,74.7,64.9,79.9,30.5,41.7]]
      ];
      const [title,...vals]=groups[v-1];
      let out=text(320,34,title,25);
      vals.forEach((a,i)=>{
        const x=a.reduce((s,n)=>s+n,0)/a.length,y=63+i*52,c=['#00796e','#6746ce','#285db5'][i];
        out+=text(198,y+24,['Huge · JFT','Large · JFT','Large · I21k'][i],21,c,650,'end')+rect(214,y,x*3.9,28,c,5)+text(223+x*3.9,y+23,x.toFixed(1)+'%',20,c,700,'start');
      });
      return out;
    },
    readout(v){return ['Natural tasks include Pets and CIFAR-100.','Specialized tasks include satellite imagery and pathology.','Structured tasks include counting, distance and orientation.'][v-1];}
  },
  {
    section:4,refs:[['5',7],['13',20]],label:'Efficiency comparison',min:1,max:3,step:1,value:1,h:243,
    alt:'Schematic model frontier plots contrast total pre-training compute, axial compute, and measured inference speed.',
    note:'Figures 5 and 13. These frontier shapes encode the qualitative comparisons. The horizontal scales and plotted heights are schematic.',
    draw(v,g){
      const {text,line,path}=g;
      const curves=[
        ['Pure vs. hybrid vs. ResNet',['M89 191 C214 166 330 72 574 60','M89 178 C246 113 393 73 574 61','M89 198 C225 179 354 122 574 105'],['ViT','Hybrid','ResNet']],
        ['Global vs. axial compute',['M89 176 C228 111 415 78 574 69','M89 191 C235 140 409 96 574 84','M89 199 C261 160 435 117 574 111'],['ViT','Axial ViT','Axial ResNet']],
        ['Measured inference speed',['M225 169 Q360 105 573 80','M157 189 Q307 144 497 96','M89 192 Q205 171 278 128'],['ViT','Axial ViT','Axial ResNet']]
      ];
      const [title,traces,labels]=curves[v-1], pal=['#00796e','#6746ce','#b52e62'];
      let out=text(322,35,title,25)+line(78,202,590,202)+line(78,66,78,202);
      traces.forEach((d,i)=>{out+=path(d,pal[i],3.5)+text(128+i*201,231,labels[i],21,pal[i]);});
      return out;
    },
    readout(v){return ['At larger budgets, the pure ViT matched hybrid performance and improved the ResNet compute trade-off.','Lower complexity alone did not let axial ViT match the tested global-attention trade-off.','Measured TPU speed penalized the naive axial ResNet implementation.'][v-1];}
  },
  {
    section:5,refs:[['6',8],['14',21]],label:'Attention map example',min:1,max:3,step:1,value:1,h:239,
    alt:'A heat map over an original illustration moves its strongest region with the pictured object.',
    note:'Figures 6 and 14, teaching schematics of attention rollout back to input space. The colored cells are hand assigned and illustrate the visual comparison only.',
    draw(v,g){
      const {text,rect,circle,path}=g;const x=[115,170,124][v-1],y=[118,127,150][v-1];
      let out=text(167,31,'Input scene',24)+text(476,31,'Output-token rollout',24);
      [0,312].forEach((sh,k)=>{
        out+=rect(47+sh,50,239,163,'#eef4fa',7);
        if(v===1)out+=circle(x+sh,y,29,'#83d0bf','#00796e',3)+circle(x+sh+22,y-18,15,'#c8f2e6','#00796e',2)+path('M'+(x+sh+33)+' '+(y-18)+' l16 5 -16 5Z','#c34e0e',1.5,'#ffe1bd');
        if(v===2)out+=rect(x+sh-55,y-25,108,57,'#ffbc76',7)+rect(x+sh-37,y-45,68,40,'#a2c5eb',8)+circle(x+sh-28,y+31,12,'#6b5979')+circle(x+sh+37,y+31,12,'#6b5979');
        if(v===3)out+=circle(x+sh,y-44,16,'#946a9f')+path('M'+(x+sh)+' '+(y-25)+' v49 m0 -39 l-34 23 m34 -23 l31 16','#946a9f',9);
        if(k)for(let r=0;r<6;r++)for(let c=0;c<9;c++){
          const px=359+c*26,py=51+r*27,d=(px+13-(x+322))**2+(py+13-y)**2;
          out+=rect(px,py,25,26,'rgba(103,70,206,'+(Math.exp(-d/2300)*.78).toFixed(3)+')',1);
        }
      });
      return out;
    },
    readout(v){return ['In this bird sketch, strongest rollout falls around the body and head.','In this car sketch, stronger cells cover the main shape.','In this person sketch, stronger cells cover the figure.'][v-1];}
  },
  {
    section:5,refs:[['7',9],['10',18],['11',18]],label:'Learned representation view',min:1,max:3,step:1,value:2,h:247,
    alt:'Toggle among schematic projection filters, learned position similarities, and attention distances by layer.',
    note:'Figures 7, 10 and 11. The plotted filter patterns, similarity tiles, and distance values are hand-built schematics. The paper displays actual learned components and per-head averages.',
    draw(v,g){
      const {text,rect,line,circle,path}=g;
      let out=text(322,32,['Patch embedding filters','Position similarity','Attention distance by layer'][v-1],24);
      if(v===1){
        for(let i=0;i<6;i++)for(let r=0;r<6;r++)for(let c=0;c<6;c++){
          const lum=127+Math.floor(104*Math.sin((i%3+1)*c/2+r*(i%2+.6)));
          out+=rect(29+i*102+c*12,72+r*12,12,12,'rgb('+lum+','+(230-lum)+','+(98+lum/2)+')',0);
        }
        return out+text(320,208,'Different filters emphasize different patterns',22);
      }
      if(v===2){
        for(let r=0;r<6;r++)for(let c=0;c<10;c++){
          const d=Math.abs(r-2)+Math.abs(c-4),a=Math.max(.08,.9-d*.12);
          out+=rect(91+c*46,53+r*25,44,23,'rgba(103,70,206,'+a+')',3);
        }
        return out+text(320,236,'Nearby tiles often receive similar position vectors',21);
      }
      out+=line(61,199,608,199)+line(61,64,61,199);
      for(let i=0;i<12;i++)for(let j=0;j<5;j++){
        const y=178-j*(22-i*.9)-i*4+8*Math.sin(i*2+j*2);
        out+=circle(80+i*45,y,4,['#00796e','#6746ce','#285db5','#b52e62','#9a6b27'][j]);
      }
      return out+text(318,233,'Earlier → Later layers',22);
    },
    readout(v){return ['Projection filters can emphasize color contrasts and edges within a patch.','Nearby patches and patches sharing rows or columns can have similar learned position vectors.','Some early attention heads reach far while others stay local. Attention distance tends to rise with depth.'][v-1];}
  },
  {
    section:5,refs:[['9',17]],label:'Classifier readout',min:1,max:2,step:1,value:1,h:203,
    alt:'The final classifier reads either only the class token or an average of the patch vectors.',
    note:'Figure 9. Class-token and average-pooling heads can work similarly well at their respective learning rates. The diagram explains the difference in input to the classifier.',
    draw(v,g){
      const {text,rect,arrow,circle}=g;
      let out=text(320,31,v===1?'Class-token head':'Global average pooling',25);
      ['Class','1','2','3','4'].forEach((s,i)=>{
        const x=58+i*96,use=(v===1?i===0:i!==0);
        out+=rect(x-37,64,74,45,use?'#c8f2e6':'#f0ecf7',7)+text(x,94,s,21,use?'#00796e':'#625879');
        if(use)out+=arrow(x,112,531,155,'#00796e',2);
      });
      return out+rect(491,139,123,49,'#e6ddff',8)+text(552,171,'Classify',22,'#6746ce');
    },
    readout(v){return v===1?'The classifier receives the class token after the last encoder block.':'The classifier receives the average of the final patch embeddings.';}
  },
  {
    section:1,refs:[],h:273,label:'Second query coordinate × 10',min:-20,max:20,step:5,value:10,
    alt:'A changing query coordinate changes two scaled dot products and the normalized shares on a wing and a branch.',
    note:'Toy two-key calculation for Appendix A. Query [1, u] meets fixed keys [1, 1] and [1, −1]. Divide by √2 and apply softmax only over these two keys.',
    draw(v,g){
      const {text,rect}=g,u=v/10,a=(1+u)/Math.sqrt(2),b=(1-u)/Math.sqrt(2),p=1/(1+Math.exp(b-a));
      let out=text(320,34,'Query [1, '+u.toFixed(1)+']',25)+text(247,76,'Scaled score',21)+text(471,76,'Softmax share',21);
      [[110,'Wing',a,p,'#285db5'],[173,'Branch',b,1-p,'#00796e']].forEach(([y,name,n,w,c])=>{
        out+=text(109,y+25,name,23,c,650,'end')+rect(171,y,152,31,'#f0eafa',6)+text(247,y+24,n.toFixed(2),22,c)+
          rect(364,y,212,31,'#f0ecf7',6)+rect(364,y,212*w,31,c,6)+text(620,y+24,Math.round(w*100)+'%',21,c,700,'end');
      });
      return out+text(320,247,'The two shares always sum to one',22);
    },
    readout(v){const p=1/(1+Math.exp(-Math.sqrt(2)*v/10));return 'Wing gets '+(100*p).toFixed(1)+'% of the attention. Branch gets '+(100*(1-p)).toFixed(1)+'%.';}
  }
];
