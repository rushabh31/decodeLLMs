export default {
  id:'faster-rcnn',
  title:'Faster R-CNN: Towards Real-Time Object Detection with Region Proposal Networks',
  authors:'Shaoqing Ren et al.',
  source:'https://arxiv.org/abs/1506.01497v3',
  year:2015,
  intro:'A bicycle fills the lower half of a street photo. Before a detector can call it a bicycle, where should it look? Faster R-CNN learns to suggest promising boxes.',
  sections:[
    {
      heading:'Use the same image features twice',
      text:"Start with the whole photograph. A convolutional network turns it into a grid of visual features. At each grid position, a **region proposal network**, or RPN, suggests boxes that might cover an object. A second stage, Fast R-CNN, looks at the features inside those proposals to name objects and refine their boxes. Both stages reuse the same grid.\nFollow the bicycle from the whole picture to the small neighborhood that contains it. The shared grid keeps clues about many locations, including edges around the wheels. The proposal stage asks where to look more carefully. The detector stage asks what is at each shortlisted location and how to adjust its boundary. Reusing the same features avoids rerunning the full image network for every rectangle.",
      figure:{
        h:238,label:'Detection stage',min:1,max:3,step:1,value:2,
        alt:'The bicycle photo flows through a shared feature map into object proposals and a labeled bicycle box.',
        note:'Original street illustration based on Figure 2. The proposal and detector branches read the same features.',
        draw(v,g){
          const {text,rect,arrow,circle,path,line}=g;let out=text(320,32,['Compute image features','Suggest regions','Name and refine'][v-1],25);
          [[107,'Photo'],[320,'Feature grid'],[532,v===3?'Bicycle':'Candidate boxes']].forEach(([x,s],i)=>{
            out+=rect(x-82,62,164,117,i===v-1?'#e6ddff':'#eef3f9',10)+text(x,214,s,22);
            if(i===1){for(let j=1;j<6;j++)out+=line(x-75+j*25,68,x-75+j*25,174,'#8d7ab7',1.5);for(let j=1;j<4;j++)out+=line(x-77,68+j*25,x+77,68+j*25,'#8d7ab7',1.5);}
            else out+=circle(x-34,137,19,'#fff','#235cb4',3)+circle(x+34,137,19,'#fff','#235cb4',3)+path('M'+(x-34)+' 137 l22 -31 16 31 Z m22 -31 h33 l-17 31 m30 0 l-8 -40 h12','#235cb4',3);
            if(i===2){out+=rect(x-65,86,130,72,'none',5,'#00796e',3);if(v<3)out+=rect(x-55,96,128,64,'none',5,'#6141c8',2)+rect(x-76,83,136,83,'none',5,'#ba3863',2);}
          });
          return out+arrow(192,124,230,124)+arrow(406,124,443,124);
        },
        readout(v){return ['The backbone computes a grid from the entire photograph.','The RPN proposes several regions that could cover an object.','Fast R-CNN uses the proposed region to classify the bicycle and refine its box.'][v-1];}
      }
    },
    {
      heading:'Start each proposal with a reusable shape',
      text:"The RPN visits each location on the feature grid using the same small network. At every location it starts from nine **anchors**, rectangles with three sizes and three aspect ratios. A wide rectangle is a better starting fit for our bicycle than a tall one. Move the shared center and the same set of shapes moves with it.\nAn aspect ratio is width divided by height. Stretching a reference horizontally can cover a bicycle frame with less wasted area than a tall template. The anchor is only a reference for predicted corrections. It need not enclose an object yet. Repeating the templates across locations lets the same correction policy apply to a bicycle elsewhere in the picture.",
      figure:{
        h:220,label:'Anchor center column',min:1,max:5,step:1,value:3,
        alt:'Square, tall, and wide anchor shapes move together across a feature grid.',
        note:'Three shapes at one size are drawn for clarity. Figure 3 uses three scales and three aspect ratios per position.',
        draw(v,g){
          const {text,rect,line,circle}=g;const x=146+84*(v-1),y=124;
          let out=text(320,33,'Same shapes at each center',25)+rect(35,58,570,132,'#edf3fa',10);
          for(let j=0;j<10;j++)out+=line(40+56*j,63,40+56*j,184,'#d2c8e6',1.5);
          for(let j=0;j<4;j++)out+=line(41,67+38*j,598,67+38*j,'#d2c8e6',1.5);
          [[125,55,'#00796e'],[84,84,'#6141c8'],[53,113,'#ba3863']].forEach(([w,h,c])=>{out+=rect(x-w/2,y-h/2,w,h,'none',3,c,3);});
          return out+circle(x,y,7,'#202238','#fff',2);
        },
        readout(v){return 'Column '+v+' has the same reference shapes. Only their center moves.';}
      }
    },
    {
      heading:'Turn the wide anchor into a tighter box',
      text:"Each anchor gets an **objectness score**, an estimate that it contains some object, and four numbers that move or resize the rectangle. Horizontal movement is expressed as a fraction of anchor width. In our example, an anchor 80 pixels wide and a predicted offset of 0.25 move the box center 20 pixels right. The RPN can also change width by predicting its logarithmic ratio to anchor width.\nWatch the center as you increase the offset. The unit is the anchor’s own width. A 40-pixel anchor with the same offset moves 10 pixels rather than 20. Width changes use a different calculation. Exponentiating the predicted log ratio recovers an ordinary scale factor, so that an unchanged width corresponds to a predicted log ratio of zero.",
      figure:{
        h:242,label:'Horizontal offset × 100',min:-40,max:40,step:5,value:25,
        alt:'A bicycle stays still as a predicted box moves left or right from a fixed reference anchor.',
        note:'Toy translation for Equation 2. Width and height stay fixed and only the center offset changes.',
        draw(v,g){
          const {text,rect,circle,path,arrow}=g;const shift=v*.8*1.8,x=284;
          let out=text(320,33,'Move the predicted box',25)+circle(294,147,24,'#fff','#235cb4',3)+circle(382,147,24,'#fff','#235cb4',3)+
            path('M294 147 l24 -37 22 37 Z m24 -37 h42 l-20 37 m42 0 l-12 -48 h13','#235cb4',4)+
            rect(x-72,79,144,105,'none',4,'#6141c8',3)+rect(x+shift-72,79,144,105,'none',4,'#00796e',4)+
            circle(x,132,5,'#6141c8')+circle(x+shift,132,6,'#00796e','#fff',2);
          if(v!==0)out+=arrow(x,197,x+shift,197,'#00796e',3);
          return out+text(320,230,'Anchor center → predicted center',22);
        },
        readout(v){const d=v*.8;return d===0?'The predicted and reference centers coincide.':'The predicted center moves '+Math.abs(d).toFixed(0)+' pixels '+(d>0?'right.':'left.');}
      },
      aside:{title:'Decode a width prediction',formula:'w = wₐ × exp(tw)',body:'The anchor width wₐ gives a scale. If the network predicts tw = ln(1.25), exponentiating gives 1.25 and the 80-pixel anchor expands to 100 pixels. Heights use the same rule independently.',ref:'§3.1.2 · Equation 2, PDF p. 5'}
    },
    {
      heading:'Teach proposals with labeled objects and background',
      text:"During training, every labeled object needs at least one positive anchor. The paper marks the highest-overlap anchor or anchors for each ground-truth box as positive, and also marks anchors with overlap above 0.7. Unassigned anchors below 0.3 for every object are negative. Overlap means **intersection over union**, the area both rectangles share divided by their combined footprint. The RPN learns objectness from positives and negatives, but box corrections only from positives.\nIf the true bicycle and anchor overlap in 60 square pixels of a 100-square-pixel union, their IoU is 0.60. That misses the automatic positive threshold. It can still be used as the positive example if it has the highest overlap for that particular object. This fallback keeps a difficult bike in the training signal.",
      figure:{
        h:207,label:'Candidate overlap (%)',min:0,max:100,step:5,value:55,
        alt:'A marker on an IoU scale moves through negative, ignored, and positive training ranges.',
        note:'Toy candidate with one ground-truth bicycle. This is not its best-overlap anchor. Under that assumption the strict cutoffs alone determine the training label.',
        draw(v,g){
          const {text,rect,line,circle}=g;const x=60+v*5.2,c=v<30?'#ba3863':v>70?'#00796e':'#6141c8';
          return text(320,32,'Training assignment',24)+rect(60,98,156,25,'#ffdeeb',5)+rect(216,98,208,25,'#e6ddff',1)+rect(424,98,156,25,'#c8f2e6',5)+
            line(x,70,x,98,c,3)+circle(x,110,7,c)+text(Math.min(566,Math.max(73,x)),65,v+'%',22,c)+
            text(138,169,'Negative',22,'#ba3863')+text(320,169,'Ignored',22,'#6141c8')+text(502,169,'Positive',22,'#00796e');
        },
        readout(v){return v<30?'Train objectness with a negative label.':v>70?'Train objectness and box corrections with a positive label.':'This anchor contributes neither loss in the toy setup.';}
      }
    },
    {
      heading:'Use the shortlist to recognize the bicycle',
      text:"At test time the RPN ranks adjusted boxes by objectness. Non-maximum suppression keeps high-scoring boxes and removes lower-scoring ones with too much overlap. The final system sends at most 300 proposals into Fast R-CNN. Inside one proposal, **region-of-interest pooling** collects a fixed-size grid of features even when the rectangle has a different size. The detector then produces class scores and another box adjustment.\nA proposal covering the bicycle can be much wider than a proposal covering a pedestrian. Dividing each region into the same number of pooling bins gives the classifier a consistent input size. Once it sees that pooled region, the detector can distinguish bicycle from person and correct the rectangle further. Objectness alone only suggests somewhere worth checking.",
      figure:{
        h:226,label:'Shortlist processing step',min:1,max:3,step:1,value:2,
        alt:'Overlapping proposals reduce to a selected box whose feature region is pooled and labeled bicycle.',
        note:'Toy example of the proposal and recognition stages. The proposals are read from the shared grid, not from a new backbone pass.',
        draw(v,g){
          const {text,rect,circle,path,arrow,line}=g;
          const c='#235cb4';let out=text(320,32,['Rank proposals','Pool selected features','Classify and refine'][v-1],25);
          out+=rect(43,62,214,122,'#dceaff',10)+circle(100,143,20,'#fff',c,3)+circle(195,143,20,'#fff',c,3)+
            path('M100 144 l24 -37 19 37 Z m24 -37 h54 l-35 37 m52 0 l-16 -48 h13',c,4)+rect(63,84,166,85,'none',4,'#00796e',3);
          if(v===1)out+=rect(80,94,156,74,'none',4,'#6141c8',3)+rect(52,97,154,75,'none',4,'#ba3863',3);
          out+=arrow(270,124,340,124);
          if(v===2)for(let i=0;i<21;i++)out+=rect(355+i%7*34,81+Math.floor(i/7)*28,30,23,i%5===0?'#6141c8':'#e6ddff',4);
          if(v===3)out+=rect(367,84,233,79,'#c8f2e6',9)+text(484,133,'Bicycle',28,'#00796e');
          return out;
        },
        readout(v){return ['Rank the regressed proposals by objectness and suppress duplicates.','Convert an arbitrary-size feature crop into a fixed grid.','Predict a class and adjust the proposal box again.'][v-1];}
      }
    },
    {
      heading:'Check speed and accuracy together',
      text:"In the matched VGG-16 comparison on VOC 2007, changing from Selective Search to shared RPN proposals raised mAP from 66.9 to 69.9 with both systems trained on VOC 2007 trainval. Mean average precision summarizes ranked detections by class. Table 5 times the complete systems. The RPN version takes 198 ms per image versus 1,830 ms for the Selective Search pipeline, including that baseline’s CPU proposal stage. Switch the chart between the stages. Where did most of the time go?\nAdd the stages when comparing speed. The proposal rectangle search is expensive if it runs independently on the original pixels. The shared RPN does work on the feature map that the detector already needs. A gain for the full pipeline can also reflect how many pooled regions the later detector processes, so compare the stated system settings.",
      figure:{
        h:254,label:'Timing budget to compare',min:1,max:3,step:1,value:1,
        alt:'On a common scale within each setting, two bars compare proposal-stage, region-wise, or total detector time.',
        note:'Table 5. VGG-16 timing on a K40 GPU, except Selective Search runs on a CPU. Each view shares a zero baseline between the two methods.',
        draw(v,g){
          const {text,rect,line}=g;
          const [title,a,b,scale]=[['Proposal generation',1510,10,.204],['Region-wise processing',174,47,1.74],['Complete pipeline',1830,198,.169]][v-1];
          let out=text(320,33,title,25)+line(212,64,212,205,'#c7bed6',2);
          [[78,'Selective Search',a,'#ba3863'],[148,'Shared RPN',b,'#00796e']].forEach(([y,name,n,c])=>{
            out+=text(195,y+25,name,21,c,650,'end')+rect(212,y,n*scale,31,c,5)+text(225+n*scale,y+24,n.toLocaleString('en-US')+' ms',20,c,700,'start');
          });
          return out+text(320,234,'Reported time per image',22);
        },
        readout(v){return ['Making proposals took 1,510 ms with Selective Search and 10 ms with the shared RPN.','Region-wise processing took 174 ms for the baseline and 47 ms for Faster R-CNN.','From image to detections, the baseline took 1,830 ms and Faster R-CNN took 198 ms.'][v-1];}
      },
      after:'Most of the timing difference comes from how the two systems make proposals and how many proposals the detector evaluates. The paper reports roughly five frames per second for VGG-16 on its hardware.'
    }
  ],
  takeaway:'Faster R-CNN learns where to look and what it found using two stages that share one image feature map.',
  check:{question:'A proposal tightly encloses a bicycle and has high RPN objectness. Has the system already decided it is a bicycle?',answer:"No. The RPN estimates whether the region contains an object of any class. The second-stage detector reads its pooled features to decide whether the object is a bicycle.\nA tightly enclosed stroller could also receive high objectness. Fast R-CNN must read the pooled features before it chooses between those classes, and it can still adjust the proposed edges after it chooses the bicycle label."}
};
