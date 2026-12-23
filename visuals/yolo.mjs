export default [
  {
    section:1,refs:[['3',3]],label:'Network stage',min:1,max:4,step:1,value:2,h:219,
    alt:'Selected stages progress from street photo through convolutional maps to a seven-by-seven output.',
    note:"Compressed redraw of Figure 3. The final block gives 30 values per cell across the whole 7 × 7 grid, so detection begins with one tensor.",
    draw(v,g){
      const {text,rect,line,circle,path,arrow}=g;
      const labels=['448 px image','Convolution','Dense layers','7 × 7 × 30'];
      let out=text(320,32,'From image to detection grid',25);
      labels.forEach((s,i)=>{
        const x=83+157*i,c=i===v-1?'#6746ce':'#7e7495';
        out+=rect(x-46,70,92,91,i===v-1?'#e6ddff':'#f2eff8',9,c,2)+text(x,198,s,19,c);
        if(i<3)out+=arrow(x+51,115,x+104,115);
        if(i===0)out+=circle(x-20,131,14,'#fff',c,2)+circle(x+19,131,14,'#fff',c,2)+path('M'+(x-20)+' 131 l12 -22 15 22 Z m12 -22 h25 l-10 22',c,2.5);
        if(i===1)for(let j=0;j<4;j++)out+=rect(x-34+j*5,93+j*5,54,46,'#e6ddff',5,c,2);
        if(i===2)for(let j=0;j<3;j++)out+=circle(x-25+25*j,116,8,c);
        if(i===3)for(let j=1;j<7;j++)out+=line(x-42+j*12,74,x-42+j*12,156,c,1)+line(x-43,74+j*12,x+43,74+j*12,c,1);
      });
      return out;
    },
    readout(v){return ['The detector resizes the input to 448 by 448 pixels.','Twenty-four convolutional layers extract and transform features.','Two fully connected layers produce the detection values.','Each of 49 grid cells returns two boxes and 20 class scores.'][v-1];}
  },
  {
    section:2,refs:[['1',1],['2',2]],label:'Detection pipeline',min:1,max:3,step:1,value:1,h:249,
    alt:'A resized street photo becomes a grid of candidate boxes, then a filtered set of detections.',
    note:"Figures 1 and 2, retold with an invented bicycle. Trace the reference center to its training cell, then the two inference candidates to their class scores and overlap filtering.",
    draw(v,g){
      const {text,rect,line,circle,path}=g;const x=52,y=42,w=210,c='#285db5';
      let out=rect(x,y,w,w-21,'#edf5fd',10);
      if(v>=2)for(let i=1;i<7;i++)out+=line(x+i*30,y,x+i*30,y+189,'#b5acd0',1)+line(x,y+i*27,x+210,y+i*27,'#b5acd0',1);
      out+=circle(118,148,28,'#fff',c,4)+circle(202,148,28,'#fff',c,4)+path('M118 149 l23 -39 23 39 Z m23 -39 h48 l-25 39 h-46 m84 0 l-14 -52 h12',c,4);
      if(v>=2)out+=circle(159,131,7,'#6746ce','#fff',2)+rect(82,87,156,96,'none',4,'#00796e',3);
      if(v===2)out+=rect(97,96,149,98,'none',4,'#b52e62',3)+rect(89,109,132,91,'none',4,'#6746ce',3);
      out+=text(447,87,['Resize input','Read cell outputs','Filter duplicates'][v-1],24)+text(447,137,['Whole frame','2 boxes per cell','One bicycle box'][v-1],23,'#00796e')+
        text(447,174,['One forward pass','20 class scores','Keep highest score'][v-1],22);
      return out;
    },
    readout(v){return ['Resize the complete image before detection.','Use the grid outputs to decode the boxes and class probabilities.','Non-maximum suppression removes overlapping lower-scoring bicycle boxes.'][v-1];}
  },
  {
    section:3,refs:[],label:'Candidate A overlap (%)',min:10,max:90,step:5,value:60,h:221,
    alt:'Changing the overlap of candidate A can change which box receives coordinate training.',
    note:"Invented comparison for Equation 3. Around the 55% tie, observe the whole coordinate-training assignment move from one predictor to the other. This example gives ties to B.",
    draw(v,g){
      const {text,rect}=g;
      let out=text(321,31,'Which box learns the coordinates?',24);
      [[64,'A',v,v>55],[124,'B',55,v<=55]].forEach(([y,name,n,win])=>{
        const c=win?'#00796e':'#6746ce';
        out+=text(84,y+28,name,24,c)+rect(111,y,n*3.5,29,c,5)+text(122+n*3.5,y+24,n+'%',22,c,700,'start');
        if(win)out+=text(589,y+24,'Update',20,c,700,'end');
      });
      return out+text(323,198,'Higher overlap selects the responsible candidate',21);
    },
    readout(v){return 'A overlaps '+v+'%. B overlaps 55%. Candidate '+(v>55?'A':'B')+' receives the coordinate loss in this example.';}
  },
  {
    section:4,refs:[['4',6]],label:'Error category',min:1,max:5,step:1,value:2,h:218,
    alt:'Two bars compare the share of top detections in a chosen outcome category for Fast R-CNN and YOLO.',
    note:"Exact proportions from Figure 4. Switch between Localization and Background to see which model has more of each error among the top N predictions of each class.",
    draw(v,g){
      const {text,rect}=g;
      const [title,a,b]=[['Correct',71.6,65.5],['Localization',8.6,19],['Similar class',4.3,6.75],['Other class',1.9,4],['Background',13.6,4.75]][v-1];
      let out=text(322,38,title,26);
      [[75,'Fast R-CNN',a,'#b52e62'],[143,'YOLO',b,'#00796e']].forEach(([y,name,n,c])=>{
        out+=text(156,y+25,name,22,c,650,'end')+rect(174,y,5.3*n,30,c,5)+text(184+5.3*n,y+25,n+'%',21,c,700,'start');
      });
      return out;
    },
    readout(v){return ['Correct: Fast R-CNN 71.6%, YOLO 65.5%.','Localization: Fast R-CNN 8.6%, YOLO 19.0%.','Similar class: Fast R-CNN 4.3%, YOLO 6.75%.','Other class: Fast R-CNN 1.9%, YOLO 4.0%.','Background: Fast R-CNN 13.6%, YOLO 4.75%.'][v-1];}
  },
  {
    section:5,refs:[['5',8]],label:'Person detection dataset',min:1,max:3,step:1,value:2,h:245,
    alt:'Three model bars show average precision on VOC 2007, Picasso, or People-Art.',
    note:"Selected AP values printed in Figure 5. Training photos and test artwork come from different collections. Compare person detection within each collection.",
    draw(v,g){
      const {text,rect}=g;
      const [title,ys,rc,dp]=[['VOC 2007',59.2,54.2,43.2],['Picasso',53.3,10.4,37.8],['People-Art',45,26,32]][v-1];
      let out=text(320,33,title+' · person AP',25);
      [[56,'YOLO',ys,'#00796e'],[115,'R-CNN',rc,'#b52e62'],[174,'DPM',dp,'#6746ce']].forEach(([y,label,n,c])=>{out+=text(137,y+24,label,23,c,650,'end')+rect(155,y,n*6.4,28,c,5)+text(165+n*6.4,y+24,String(n),22,c,700,'start');});
      return out;
    },
    readout(v){return ['VOC 2007: YOLO 59.2, R-CNN 54.2, DPM 43.2 AP.','Picasso: YOLO 53.3, R-CNN 10.4, DPM 37.8 AP.','People-Art: YOLO 45, R-CNN 26, DPM 32 AP.'][v-1];}
  },
  {
    section:5,refs:[['6',8]],label:'Example outcome',min:1,max:2,step:1,value:1,h:208,
    alt:'The same person-shaped artwork silhouette has either a correct person label or an erroneous airplane label.',
    note:"Original silhouette illustrating the point of Figure 6. The paper shows both successful transfer to artwork and a person erroneously labeled as an airplane.",
    draw(v,g){
      const {text,rect,circle,path}=g;const correct=v===1,c=correct?'#00796e':'#b52e62';
      return rect(97,16,216,173,'#f5e8dc',9)+circle(205,54,18,'#946a9f')+
        path('M205 76 V131 M205 88 L146 107 M205 88 L265 101 M205 128 L168 176 M205 128 L239 175','#946a9f',12)+
        rect(138,31,140,150,'none',3,c,3)+g.arrow(327,101,373,101)+
        rect(382,76,171,49,correct?'#c8f2e6':'#ffdeeb',9)+text(467,109,correct?'Person':'Airplane',25,c);
    },
    readout(v){return v===1?'A person detection can transfer to artwork.':'The paper also shows a false airplane label on a person.';}
  },
  {
    section:3,refs:[],h:260,label:'True box width (% of image)',min:4,max:64,step:4,value:4,
    alt:'The same width overestimate is drawn on small or large boxes, and its penalty changes after taking square roots.',
    note:"Invented width calculation for Equation 3. Move from 4% to 64% true width and compare the score for the same four-percentage-point overestimate.",
    draw(v,g){
      const {text,rect,line}=g,a=v/100,b=a+.04,err=(Math.sqrt(b)-Math.sqrt(a))**2;
      let out=text(320,32,'The same width error costs more on small boxes',23);
      out+=rect(194,65,538*a,28,'#c8f2e6',5)+text(179,87,'True width',22,'#00796e',650,'end');
      out+=rect(194,108,538*b,28,'#e6ddff',5)+text(179,130,'Predicted',22,'#6746ce',650,'end');
      out+=line(194+538*a,61,194+538*a,142,'#00796e',2.5);
      out+=rect(195,167,err*47800,25,'#ba3863',5)+text(180,187,'Width cost',22,'#ba3863',650,'end')+
        text(208+err*47800,187,err.toFixed(5),22,'#ba3863',700,'start');
      return out+text(320,234,'Width overestimate stays at 4 percentage points',22);
    },
    readout(v){const n=(Math.sqrt(v/100+.04)-Math.sqrt(v/100))**2;return 'True width '+v+'%, predicted width '+(v+4)+'%. The squared difference between their square roots is '+n.toFixed(5)+'.';}
  }
];
