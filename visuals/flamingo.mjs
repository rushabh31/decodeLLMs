export default [
  {
    section:1,refs:[['3',9]],h:273,label:'Route to trace',min:1,max:3,step:1,value:2,
    alt:'An image passes through a frozen encoder and a trainable resampler before its visual tokens join a frozen language stack.',
    note:'Figure 3, tracing one leaf image. Repeated language blocks and conditioning layers are condensed into three stages.',
    draw(v,g){
      const {text,rect,path,flow,arrow}=g;
      const l=['Encode the photo','Gather visual tokens','Condition the decoder'][v-1];
      let out=text(320,32,l,26)+rect(38,68,100,83,'#edf3fa',8)+path('M54 130 Q61 95 119 85 Q104 128 54 130Z','#00796e',2.5,'#c8f2e6');
      out+=flow(143,108,186,108,v===1?'#235cb4':'#aaa0be')+rect(191,70,175,76,'#dceaff',11)+text(279,102,'Vision encoder',22,'#235cb4')+text(279,128,'Frozen',20,'#235cb4');
      out+=flow(371,108,422,108,v===2?'#6141c8':'#aaa0be')+rect(429,70,176,76,'#e6ddff',11)+text(518,102,'Resampler',23,'#6141c8')+text(518,128,'Trainable',20,'#6141c8');
      out+=rect(22,206,156,49,'#dceaff',9)+text(100,237,'Previous text',21,'#235cb4')+arrow(183,230,211,230);
      out+=rect(216,203,197,54,'#e6ddff',9)+text(314,237,'Gated visual route',21,'#6141c8')+arrow(419,230,446,230)+rect(451,204,167,53,'#dceaff',9)+text(534,237,'Next text token',21,'#235cb4');
      out+=path('M518 150 V178 H314 V200',v===3?'#6141c8':'#aaa0be',3);
      return out;
    },
    readout(v){return ['A pretrained frozen image encoder converts part of the garden scene to a grid.','A learned resampler condenses the grid into a fixed-size visual representation.','Inserted cross-attention layers route visual tokens into the language decoder before it predicts text.'][v-1];}
  },
  {
    section:2,refs:[['4',11]],h:247,label:'Toy frames in one clip',min:1,max:9,step:1,value:5,
    alt:'The clip’s feature entries grow with frame count while eight-by-eight latents stay fixed.',
    note:'Figure 4. Every toy frame in the drawing contributes 16 visual feature entries. The actual resampler also includes its latents among keys and values.',
    draw(v,g){
      const {text,rect,arrow}=g;
      let out=text(159,31,'Frame feature positions',23)+text(495,31,'Learned latents',24);
      for(let k=0;k<16*v;k++){
        const x=45+(k%16)*13.5,y=59+Math.floor(k/16)*13;
        out+=rect(x,y,11,10,Math.floor(k/16)%2?'#b9d5ff':'#dceaff',2);
      }
      for(let k=0;k<64;k++)out+=rect(407+(k%8)*24,56+Math.floor(k/8)*15,19,11,'#e6ddff',3);
      out+=arrow(270,113,376,113,'#6141c8',3);
      return out+text(157,224,(16*v)+' visual entries',22,'#235cb4')+text(492,224,'64 output tokens',22,'#6141c8');
    },
    readout(v){return v+' frame'+(v===1?'':'s')+' × 16 positions = '+(v*16)+' vision entries in this sketch. Flamingo still returns 64 visual tokens.';}
  },
  {
    section:3,refs:[['5',12]],h:259,label:'Attention gate gain (%)',min:0,max:90,step:10,value:50,
    alt:'A gated cross-attention update adds to a language vector before a separately gated feed-forward layer. Bars on the right show the positive and negative changes from zero.',
    note:'Figure 5. The cross-attention and feed-forward residual updates have separate tanh gates. This toy view holds the feed-forward gate at zero to isolate the first update.',
    draw(v,g){
      const {text,rect,line,arrow}=g;
      const gain=v/100,d=(4*gain).toFixed(1),e=(-2*gain).toFixed(1);
      let out=text(320,30,'The cross-attention residual update',24);
      out+=rect(33,63,156,47,'#dceaff',9)+text(111,93,'Text [1, 3]',22,'#235cb4')+arrow(194,86,255,86);
      out+=rect(260,61,199,51,'#e6ddff',10)+text(359,94,'Add ['+d+', '+e+']',22,'#6141c8')+arrow(465,87,518,87)+text(558,94,'State',21);
      out+=rect(33,145,156,48,'#c8f2e6',9)+text(111,175,'Photo tokens',22,'#00796e')+arrow(194,168,255,168,'#00796e',2.8);
      out+=rect(260,141,199,52,'#e6ddff',10)+text(358,175,'Gain × [4, −2]',22,'#6141c8')+arrow(358,139,358,117,'#6141c8');
      // Show both the sign and magnitude of the update from the photo.
      out+=line(537,143,537,193,'#56516b',2)+rect(537,146,94*gain,16,'#00796e',4)+rect(537-47*gain,174,47*gain,16,'#ba3863',4);
      return out+text(320,235,'Then the feed-forward branch can add its update.',21);
    },
    readout(v){return 'Toy gain '+v+'%. The updated language vector is ['+(1+4*v/100).toFixed(1)+', '+(3-2*v/100).toFixed(1)+'].';}
  },
  {
    section:3,refs:[['14',66]],h:241,label:'Training phase',min:1,max:4,step:1,value:2,
    alt:'Schematic curves trace a zero-initialized gate whose magnitude grows during training.',
    note:'Figure 14a–b, qualitative schematic. Real values differ by layer and the original plots attention and feed-forward gates separately. Heights are illustrative.',
    draw(v,g){
      const {text,line,path,circle}=g;
      let out=text(319,33,'Gates move away from zero',25)+line(83,189,584,189)+line(83,61,83,189)+text(102,57,'|gain|',21);
      const x0=94,x=94+(v-1)*153;
      const ys=[[189,143,127,118],[189,163,144,139],[189,128,104,89]],colors=['#6141c8','#235cb4','#00796e'];
      ys.forEach((row,i)=>{
        out+=path(row.map((y,k)=>(k?'L':'M')+(x0+153*k)+' '+y).join(' '),colors[i],3)+circle(x,row[v-1],6,colors[i]);
      });
      return out+text(316,223,'Initialization → Later optimization',22);
    },
    readout(v){return v===1?'Both inserted routes start with zero gain.':'At this schematic training phase, some layers use larger gate magnitudes than others. Gate magnitudes alone do not tell how large the actual updates are.';}
  },
  {
    section:4,refs:[['6',13]],h:263,label:'Text position to inspect',min:0,max:3,step:1,value:2,
    alt:'A cross-attention mask shows no visual route before any image, and one route to the most recent image afterward.',
    note:"Toy interleaving for Figure 6. The visual index follows the last preceding image. Earlier image-conditioned text stays accessible through the language model.",
    draw(v,g){
      const {text,rect,circle,arrow}=g;
      let out=text(320,31,'Cross-attention permissions',25);
      ['Intro','After A','After B','After query'].forEach((s,i)=>{
        const x=231+i*105;
        out+=text(x,65,s,18,i===v?'#6141c8':'#61667a')+rect(x-40,75,80,153,i===v?'#f2edff':'#f5f4f9',7);
      });
      ['Leaf A','Leaf B','New leaf'].forEach((s,i)=>{
        const y=108+i*47;
        out+=text(159,y+7,s,22,'#235cb4',650,'end');
        for(let j=0;j<4;j++){
          const x=231+j*105,ok=i+1===j;
          out+=circle(x,y,11,ok?'#00796e':'#d7cfdf');
          if(ok&&j===v)out+=circle(x,y,18,'none','#6141c8',3);
        }
      });
      return out+text(317,252,v===0?'No previous image':'Only the latest visual input opens a direct route',21);
    },
    readout(v){return ['Before any photo, the selected text receives no direct visual input.','After leaf A, direct attention can read A.','After leaf B, direct attention can read B.','At the final question, direct attention can read the query photo.'][v];}
  },
  {
    section:5,refs:[['7',14]],h:227,label:'Training source',min:1,max:4,step:1,value:1,
    alt:'A web sequence, one image with a short or long caption, or a clip with text appears in the same training-style row.',
    note:'Figure 7, original short examples of the three data types. The image-pair type has two sources, ALIGN and LTIP.',
    draw(v,g){
      const {text,rect,path,line}=g;
      const [title,desc,c,l]=[['M3W','Interleaved web page','#6141c8','1.0'],['ALIGN','Image paired with alt text','#235cb4','0.2'],['LTIP','Image with a longer caption','#00796e','0.2'],['VTP','Clip paired with text','#ba3863','0.03']][v-1];
      let out=text(320,32,title,26,c);
      const parts=v===1?['Text','Photo','Text','Photo']:v===4?['Frame','Frame','Frame','Caption']:['Photo','Caption'];
      parts.forEach((s,i)=>{
        const x=(640-parts.length*126)/2+126*i;
        out+=rect(x,73,116,58,s==='Caption'||s==='Text'?'#f2eff8':'#dceaff',8)+text(x+58,110,s,21,s==='Caption'||s==='Text'?'#61667a':'#235cb4');
      });
      return out+text(320,178,desc,23)+text(320,216,'Training loss weight '+l,22,c);
    },
    readout(v){return ['M3W teaches text and multiple images in their page order.','ALIGN supplies image with text pairs, often with shorter captions.','LTIP supplies image pairs with more descriptive captions.','VTP provides video and text pairs.'][v-1];}
  },
  {
    section:6,refs:[['1',2],['8',16]],h:245,label:'Demo prompt format',min:1,max:3,step:1,value:2,
    alt:'The same leaf images support a caption prompt, a question-answering prompt, or a text-only-format prompt.',
    note:'Figures 1 and 8 show varied inputs, outputs and support prompts. The leaf words and drawn example responses are original, hypothetical prompt contents.',
    draw(v,g){
      const {text,rect,path,arrow}=g;
      const l=['Captioning','Question answering','Text-only example'][v-1];
      let out=text(320,33,l,25);
      [167,473].forEach((x,i)=>{
        out+=rect(x-120,53,240,120,'#eef4f9',11);
        if(v!==3||i)out+=path('M'+(x-45)+' 140 Q'+(x-23)+' 83 '+(x+51)+' 74 Q'+(x+30)+' 137 '+(x-45)+' 140Z','#00796e',3,'#c8f2e6');
        else out+=text(x,130,'No support image',22,'#61667a');
        out+=text(x,213,i?'New query':'Demonstration',22,'#235cb4');
      });
      out+=arrow(299,116,341,116,'#6141c8',3);
      return out;
    },
    readout(v){return ['Give a visual example with an output caption and leave the query output empty.','Give a visual example, question and answer, then a query with the answer left empty.','A zero-shot open-ended prompt can show format examples in text while withholding their images.'][v-1];}
  },
  {
    section:7,refs:[['2',3]],h:231,label:'Task comparison',min:1,max:3,step:1,value:1,
    alt:'Exact scores compare Flamingo with 32 shots with the cited fine-tuned model on the chosen task.',
    note:'Figure 2 introduction and Table 3. Exact task scores use separate units and baselines. Changing the task also changes the amount and type of the baseline supervision.',
    draw(v,g){
      const {text,rect}=g;
      const [title,a,b,count,max]=[['OK-VQA',57.8,54.4,'10K',80],['VQAv2',67.6,80.2,'444K',100],['COCO CIDEr',113.8,143.3,'500K',160]][v-1];
      let out=text(320,31,title,25);
      [[66,'Flamingo · 32',a,'#00796e'],[133,'Fine-tuned · '+count,b,'#6141c8']].forEach(([y,s,n,c])=>{
        const len=345*n/max;
        out+=text(209,y+25,s,20,c,650,'end')+rect(226,y,len,29,c,6)+text(237+len,y+24,n.toFixed(1),21,c,700,'start');
      });
      return out;
    },
    readout(v){return ['OK-VQA: 57.8 with 32 demonstrations, against 54.4 for the cited task-specific method.','VQAv2: 67.6 with 32 demonstrations, against 80.2 for the cited task-specific method.','COCO captioning: 113.8 CIDEr with 32 demonstrations, against 143.3 for the cited task-specific method.'][v-1];}
  },
  {
    section:7,refs:[['9',23]],h:282,label:'Shot setting',min:1,max:5,step:1,value:3,
    alt:'Three model-size lines show reported OK-VQA results as the shot count goes from zero to 32.',
    note:'Figure 9 studies scaling with model size and shot count across benchmarks. This exact replot uses one task, OK-VQA from Table 3, so the heights are not the figure’s aggregate.',
    draw(v,g){
      const {text,line,path,circle}=g;
      const x=[94,156,219,344,586],values=[[41.2,43.3,44.6,45.6,45.9],[44.7,49.3,50.0,50.8,51.0],[50.6,57.4,57.5,57.8,57.8]];
      const colors=['#235cb4','#6141c8','#00796e'],ys=n=>197-(n-40)*6.6;
      let out=text(320,31,'OK-VQA · exact Table 3 scores',25)+line(83,54,83,197)+line(83,197,591,197);
      [40,50,60].forEach(n=>{out+=line(83,ys(n),591,ys(n),'#e1dbea',1.5)+text(73,ys(n)+7,String(n),20,'#61667a',600,'end');});
      values.forEach((row,i)=>{out+=path(row.map((n,k)=>(k?'L':'M')+x[k]+' '+ys(n)).join(' '),colors[i],3)+circle(x[v-1],ys(row[v-1]),7,colors[i]);});
      [0,4,8,16,32].forEach((s,i)=>{out+=text(x[i],228,String(s),20);});
      return out+text(146,267,'3B',21,colors[0])+text(234,267,'9B',21,colors[1])+text(332,267,'80B',21,colors[2])+text(519,267,'Visual shots',21);
    },
    readout(v){
      const shots=[0,4,8,16,32],a=[41.2,43.3,44.6,45.6,45.9],b=[44.7,49.3,50.0,50.8,51.0],c=[50.6,57.4,57.5,57.8,57.8];
      return shots[v-1]+' visual shots. OK-VQA scores: 3B '+a[v-1]+', 9B '+b[v-1]+', 80B '+c[v-1]+'.';
    }
  },
  {
    section:8,refs:[['10',31],['11',32],['12',33]],h:251,label:'Interaction example',min:1,max:3,step:1,value:2,
    alt:'An image, a multi-turn dialogue, or a sampled clip is paired with a question about visible leaf features.',
    note:'Figures 10–12, illustrative input redesigns by interaction type. The garden questions are constructed, and this drawing makes no model success claim.',
    draw(v,g){
      const {text,rect,path,arrow}=g;
      const [title,question]=[['Single image','What shape is this leaf?'],['Interleaved dialogue','Compare the next leaf.'],['Video frames','What changed in view?']][v-1];
      let out=text(320,34,title,25);
      const n=v===1?1:v===2?2:3;
      for(let i=0;i<n;i++){
        const x=(640-n*156)/2+i*156,y=63;
        out+=rect(x,y,140,83,'#edf4fa',9)+path('M'+(x+31)+' 122 Q'+(x+39)+' '+(80+i*6)+' '+(x+102)+' '+(74+i*9)+' Q'+(x+91)+' 121 '+(x+31)+' 122Z','#00796e',3,'#c8f2e6');
        if(v===2&&i===0)out+=text(x+70,172,'Earlier turn',20,'#61667a');
        if(v===3)out+=text(x+70,171,'t = '+i+' s',21,'#61667a');
      }
      return out+text(320,228,question,24,'#6141c8');
    },
    readout(v){return ['Ask a question about one photo.','The next user turn can introduce another photo. The earlier conversation remains in the text history.','A clip becomes a sequence of sampled frames. A movement between frames can go unseen.'][v-1];}
  },
  {
    section:8,refs:[['13',34]],h:244,label:'Grounding check',min:1,max:3,step:1,value:1,
    alt:'One photo stays fixed while a second panel asks about visible shape, hidden species, or unrelated information.',
    note:'Figure 13, constructed cases illustrating the paper’s failure patterns. Text plausibility is no substitute for evidence about the image.',
    draw(v,g){
      const {text,rect,path}=g;
      const labels=[['What is its shape?','Visible evidence','#00796e','#c8f2e6'],['What species is it?','May be undetermined','#ba3863','#ffdeeb'],['What time is it?','Irrelevant to the image','#ba3863','#ffdeeb']];
      const [q,a,c,fill]=labels[v-1];
      let out=text(320,33,'Can the leaf photo settle this?',25)+rect(51,60,211,132,'#edf4fa',10)+
        path('M88 160 Q99 97 225 78 Q200 157 88 160Z','#00796e',4,'#c8f2e6')+path('M90 163 Q125 146 184 107','#00796e',2);
      out+=rect(314,69,291,52,'#f0edf8',9)+text(459,103,q,22)+rect(314,139,291,47,fill,9)+text(459,170,a,22,c);
      return out;
    },
    readout(v){return ['The leaf outline supports a description of its shape.','A sharp-looking answer may still guess the species without enough visual evidence.','An irrelevant prompt can provoke a fluent answer with no basis in the picture.'][v-1];}
  },
  {
    section:6,refs:[],h:240,label:'Second-token chance (%)',min:20,max:95,step:5,value:50,
    alt:'Two candidate answer bars compare the product of successive token probabilities with a fixed competing answer.',
    note:'Toy close-ended choice. The first token of “pointed tip” has probability 0.80, the second uses this slider, and the competitor “round” stays at probability 0.50. For this exercise no terminal-token factor is included.',
    draw(v,g){
      const {text,rect,line}=g,a=.8*v/100,x=206,k=352;
      let out=text(320,31,'Rank whole answers, not single tokens',24)+line(x,62,x,187,'#d9cfe9',2);
      [[71,'pointed tip',a,'#6141c8'],[135,'round',.5,'#00796e']].forEach(([y,name,n,c])=>{
        out+=text(189,y+26,name,23,c,650,'end')+rect(x,y,n*k,31,c,5)+text(x+n*k+13,y+25,n.toFixed(2),22,c,700,'start');
      });
      return out+text(320,219,'pointed tip = 0.80 × '+(v/100).toFixed(2),22,'#6141c8');
    },
    readout(v){const a=.8*v/100;return 'The whole answer “pointed tip” has probability '+a.toFixed(2)+'. “Round” stays at 0.50. '+(a>.5?'Pointed tip ranks first.':'Round ranks first.');}
  }
];
