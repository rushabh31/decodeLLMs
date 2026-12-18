export default [
  {
    section:1,refs:[['2',3]],h:243,label:'Shared route to trace',min:1,max:3,step:1,value:2,
    alt:'A feature grid branches toward proposals and the final detector, with proposals pointing into the detector.',
    note:'Figure 2. Follow shared features to either head, then follow proposed locations to region-of-interest pooling.',
    draw(v,g){
      const {text,rect,line,path,arrow}=g;
      let out=text(320,32,'One grid, two jobs',26)+rect(40,75,150,123,'#dceaff',10);
      for(let j=1;j<6;j++)out+=line(40+j*25,76,40+j*25,196,'#86a1c5',1);
      for(let j=1;j<5;j++)out+=line(43,75+j*24,189,75+j*24,'#86a1c5',1);
      out+=rect(89,98,75,49,'none',4,'#6141c8',3);
      out+=path('M194 136 H250 V85 H356',v<3?'#6141c8':'#b6acc7',3)+path('M194 136 H250 V172 H356',v>1?'#00796e':'#b6acc7',3)+
        rect(370,62,226,48,'#e6ddff',10)+text(482,94,'Proposal head',23,'#6141c8')+
        rect(370,149,226,48,'#c8f2e6',10)+text(482,181,'Detection head',23,'#00796e')+arrow(483,112,483,146,v===3?'#6141c8':'#aaa1b9',3);
      return out+text(117,226,'Shared features',22,'#235cb4');
    },
    readout(v){return ['The backbone provides one feature grid.','The RPN scores and regresses anchors using that grid.','The detector reuses the grid and reads features at the RPN’s proposed boxes.'][v-1];}
  },
  {
    section:2,refs:[['1',2]],h:235,label:'Multiscale strategy',min:1,max:3,step:1,value:3,
    alt:'Resize the image, vary spatial filters, or attach different anchors to a single feature position.',
    note:'Figure 1a–c, original schematic. All strategies address object size. The movement selects what changes scale.',
    draw(v,g){
      const {text,rect,line,circle}=g;
      let out=text(320,33,['Pyramid of images','Pyramid of filters','Pyramid of anchors'][v-1],25);
      [72,108,147].forEach((w,i)=>{
        const x=114+203*i,y=118-w/2;
        if(v===1)out+=rect(x-w/2,y,w,w,'#dceaff',8,'#235cb4',3)+circle(x,y+w/2,w*.19,'#fff','#235cb4',3);
        if(v===2)out+=rect(x-66,64,132,110,'#edf3fa',9)+rect(x-w*.39,118-w*.28,w*.78,w*.56,'none',6,'#6141c8',3);
        if(v===3){
          if(i===1){[52,78,120].forEach((a,j)=>{out+=rect(x-a/2,118-a*.33,a,a*.66,'none',4,['#235cb4','#6141c8','#00796e'][j],3);});out+=circle(x,118,6,'#202238');}
          else out+=line(x-55,118,x+55,118,'#c1b5d9',2);
        }
      });
      return out+text(320,219,['Recompute features at each image size','Apply different filter sizes','One center, several box sizes'][v-1],22);
    },
    readout(v){return ['Process a resized image pyramid.','Process a feature map with filters of different shapes or sizes.','Use one feature map and a fixed-size proposal head with several references per location.'][v-1];}
  },
  {
    section:3,refs:[['3',4]],h:234,label:'Anchor shape',min:1,max:3,step:1,value:1,
    alt:'Anchor shape changes while the RPN produces a class-agnostic score and four corrections.',
    note:'Figure 3, original bicycle sketch. The width-to-height shape changes, but this drawing supplies no measured confidence.',
    draw(v,g){
      const {text,rect,circle,path,arrow}=g;const [ww,hh]=[[161,72],[107,107],[73,147]][v-1];
      let out=text(164,33,'One grid position',24)+text(491,33,'Two outputs',24)+rect(51,59,224,143,'#edf3fa',10);
      out+=circle(111,152,19,'#fff','#235cb4',3)+circle(217,152,19,'#fff','#235cb4',3)+path('M111 152 l28 -40 20 40 Z m28 -40 h58 l-38 40 m58 0 l-17 -53','#235cb4',3);
      out+=rect(163-ww/2,126-hh/2,ww,hh,'none',4,'#6141c8',4)+circle(163,126,6,'#6141c8','#fff',1.5)+arrow(293,127,353,127);
      return out+rect(373,68,234,47,'#e6ddff',9)+text(487,98,'Object or background',21,'#6141c8')+
        rect(373,143,234,47,'#c8f2e6',9)+text(487,173,'Shift and resize box',21,'#00796e');
    },
    readout(v){return ['A wide reference follows the bicycle’s shape.','A square reference would need a different correction.','A tall reference looks less like the bicycle, but still gets a score and four offsets.'][v-1];}
  },
  {
    section:4,refs:[],h:230,label:'Alternating training step',min:1,max:4,step:1,value:3,
    alt:'The proposal head, detection head, and backbone are marked as trainable or fixed in each of four steps.',
    note:'§3.2 four-step training, schematic. Highlighted boxes are updated in the selected step.',
    draw(v,g){
      const {text,rect,arrow}=g;
      const items=['Backbone','RPN head','Detector head'],on=[[1,1,0],[1,0,1],[0,1,0],[0,0,1]][v-1];
      let out=text(320,32,'Alternating step '+v,25);
      items.forEach((s,i)=>{
        const x=121+i*199,m=on[i],c=m?'#6141c8':'#61667a';
        out+=rect(x-87,72,174,77,m?'#e6ddff':'#f2eff8',9)+text(x,106,s,22,c)+text(x,133,m?'Update':(v===1&&i===2||v===2&&i===1?'Inactive':'Fixed'),20,c);
      });
      return out+text(320,202,v<=2?'Separate training backbones':'Same frozen shared backbone',22);
    },
    readout(v){return ['Train the region proposal network from ImageNet weights.','Train the separate detector on RPN proposals.','Copy the detector backbone and keep it fixed while training the proposal head.','Keep the shared backbone fixed and fine-tune the detector head.'][v-1];}
  },
  {
    section:5,refs:[['4',10]],h:257,label:'Proposal budget setting',min:1,max:3,step:1,value:1,
    alt:'Schematic recall curves compare the RPN and older proposal methods as the number of proposals changes.',
    note:'Figure 4, qualitative tracing. The original contains separate Selective Search, EdgeBoxes, ZF-RPN and VGG-RPN curves. No numerical recall is read from this sketch.',
    draw(v,g){
      const {text,line,path}=g;const q=[300,1000,2000][v-1],gap=[48,29,20][v-1];
      let out=text(322,32,q.toLocaleString('en-US')+' proposals per image',25)+line(79,194,589,194)+line(79,64,79,194)+text(95,58,'Recall',20);
      out+=path('M86 78 Q367 76 473 109 T580 186','#00796e',4)+
        path('M86 '+(84+gap/2)+' Q369 '+(86+gap)+' 475 '+(128+gap/2)+' T580 190','#ba3863',4);
      return out+text(135,222,'RPN',22,'#00796e')+text(288,222,'Older proposals',21,'#ba3863')+text(517,222,'Stricter IoU →',21);
    },
    readout(v){return ['With 300 proposals, the learned RPN preserves recall better than the older proposals.','With 1,000 proposals, the older methods recover more of their recall.','With 2,000 proposals, extra candidates improve coverage, but the recognition head must score more regions.'][v-1];}
  },
  {
    section:6,refs:[['5',12],['6',13]],h:239,label:'Example dataset',min:1,max:2,step:1,value:1,
    alt:'An original sparse or crowded street sketch shows how detected boxes can be displayed with predicted object labels.',
    note:'Figures 5 and 6 display selected VOC and COCO results with predictions. These sketches are independent diagrams, not transcriptions of model output.',
    draw(v,g){
      const {text,rect,circle,path,line}=g;
      let out=text(320,31,v===1?'VOC 2007 test examples':'COCO test-dev examples',25)+rect(51,51,538,144,'#eef3fa',9)+line(56,183,583,183,'#8490a5',2);
      out+=circle(141,141,19,'#fff','#235cb4',3)+circle(225,141,19,'#fff','#235cb4',3)+path('M141 141 l22 -42 24 42 Z m22 -42 h41 l-17 42 m38 0 l-14 -51','#235cb4',3)+rect(112,80,142,85,'none',4,'#00796e',3)+text(183,76,'Bicycle',20,'#00796e');
      if(v===2){
        [355,494].forEach((x,i)=>{out+=circle(x,98,11,'#6141c8')+path('M'+x+' 114 v29 m0 -22 l-21 8 m21 -8 l22 8 m-22 14 l-13 29 m13 -29 l14 29','#6141c8',7)+rect(x-29,77,58,103,'none',4,'#6141c8',3)+text(x,73,'Person',20,'#6141c8');});
      }
      return out+text(320,223,'Show the label and the final box',22);
    },
    readout(v){return v===1?'VOC examples show predicted classes and boxes on selected images.':'COCO examples demonstrate predictions in more crowded scenes. Qualitative examples alone cannot quantify performance.';}
  },
  {
    section:1,refs:[],h:296,label:'Proposal width (feature cells)',min:3,max:4,step:1,value:3,
    alt:'The highlighted proposal width changes the feature values assigned to four pooling bins while the pooled output stays two by two.',
    note:'Toy region-of-interest max pooling. This diagram splits the horizontal extent at floor(width ÷ 2). The actual implementation rounds feature-grid bin boundaries and uses multiple channels.',
    draw(v,g){
      const {text,rect,arrow}=g;
      const a=[[2,8,3,4],[1,5,6,9]],k=Math.floor(v/2),colors=['#dceaff','#c8f2e6','#ffdeeb','#e6ddff'];
      let out=text(156,32,'Proposal on features',24)+text(487,32,'Pooled grid',24)+arrow(287,129,363,129,'#6141c8');
      a.forEach((row,r)=>{
        row.forEach((n,c)=>{
          const x=39+c*60,y=66+r*63;
          out+=rect(x,y,56,57,c<v?colors[r*2+Number(c>=k)]:'#f2eff7',6)+text(x+28,y+37,String(n),23,c<v?'#202238':'#83788f');
        });
        [row.slice(0,k),row.slice(k,v)].forEach((bin,c)=>{
          const x=409+c*74,y=66+r*63;
          out+=rect(x,y,67,57,colors[r*2+c],6)+text(x+34,y+37,String(Math.max(...bin)),24);
        });
      });
      return out+rect(35,62,60*v+3,124,'none',6,'#6141c8',3)+text(319,225,'Take the maximum in each colored bin',22)+text(320,264,'The output stays 2 × 2',22,'#00796e');
    },
    readout(v){return v===3?'With three columns selected, the pooled rows are [2, 8] and [1, 6].':'With four columns selected, the pooled rows are [8, 4] and [5, 9]. The output shape stays 2 × 2.';}
  }
];
