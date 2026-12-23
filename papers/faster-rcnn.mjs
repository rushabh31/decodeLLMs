export default {
  id:'faster-rcnn',
  title:'Faster R-CNN: Towards Real-Time Object Detection with Region Proposal Networks',
  authors:'Shaoqing Ren et al.',
  source:'https://arxiv.org/abs/1506.01497v3',
  year:2015,
  intro:"Before a detector names a bicycle, it has to choose where to look. Faster R-CNN uses the same picture clues to do both jobs. Follow the proposed box back to the evidence it reuses.",
  sections:[
    {
      heading:"Where does the shared grid go?",
      text:"Start by turning the whole street photo into a grid of clues, such as shapes around the wheels. The part that prepares this grid is the **backbone**. A **region proposal network**, or RPN, reads it and suggests some rectangles worth checking. The second stage gathers the clues inside those rectangles, names each object and improves the edges of its box. Both stages read the same grid. Seeing two wheels can help both decide that the box contains something and recognize what it contains.",
      figure:{
        h:238,label:'Detection stage',min:1,max:3,step:1,value:2,
        alt:'The bicycle photo flows through a shared feature map into object proposals and a labeled bicycle box.',
        note:"Follow the picture clues from the first grid. Both the box finder and the checker use that same grid.",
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
        readout(v){return ['The first part builds a grid of clues from the whole photo.','The box finder suggests places that could cover an object.','The checker names what is in one box and adjusts the edges of the box.'][v-1];}
      }
    },
    {
      heading:"Why start from an anchor?",
      text:"At each spot in the grid, place nine starting rectangles. They combine three sizes with three shapes, including one wider than it is tall. If a bicycle looks wide, that rectangle gives the program a helpful starting point. When the center moves, all nine shapes move together. Each reference rectangle is an **anchor**. The program adjusts its width, height and location to fit what the photo shows.",
      figure:{
        h:220,label:'Anchor center column',min:1,max:5,step:1,value:3,
        alt:'Square, tall, and wide anchor shapes move together across a feature grid.',
        note:"Three aspect ratios at one scale are shown. Figure 3 uses nine anchors for each location.",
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
      heading:"How far does an offset of 0.25 move a box?",
      text:"For an 80-pixel anchor, an offset of 0.25 moves the center right by 20 pixels. For a 40-pixel anchor it moves 10 pixels. Width and height can change as well, using an exponential multiplier instead of an additive pixel count. The RPN also predicts **objectness**, a score for whether a region is likely to contain any object.",
      figure:{
        h:242,label:'Horizontal offset × 100',min:-40,max:40,step:5,value:25,
        alt:'A bicycle stays still as a predicted box moves left or right from a fixed reference anchor.',
        note:"Invented horizontal translation for Equation 2. The demonstration holds box width and height fixed.",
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
      aside:{title:'Decode a width prediction',formula:'w = wₐ × exp(tw)',body:"Width w equals anchor width wₐ multiplied by exp(tw). With tw = ln(1.25) and wₐ = 80 pixels, w becomes 100 pixels. Heights are scaled separately.",ref:'§3.1.2 · Equation 2, PDF p. 5'}
    },
    {
      heading:"When does a training anchor get a class-independent label?",
      text:"Compare anchors with labeled boxes using **intersection over union**, shared area divided by combined footprint. An overlap of 60 square pixels out of a 100-square-pixel union has IoU 0.60. The rule normally marks anchors above 0.7 positive, and nonpositive anchors below 0.3 with every object negative. Others are ignored. The best-overlap anchor for each object is also positive, so the 0.60 anchor can still qualify for a difficult bicycle.\nObjectness trains on positives and negatives. The coordinate corrections train only on positive anchors.",
      figure:{
        h:207,label:'Candidate overlap (%)',min:0,max:100,step:5,value:55,
        alt:'A marker on an IoU scale moves through negative, ignored, and positive training ranges.',
        note:"Invented anchor with the best-overlap exception turned off. Switch overlap to see the strict cutoffs.",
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
      heading:"Who names the object in a well-placed box?",
      text:"Rank the adjusted boxes by how likely each one is to contain an object. Keep a high-scoring box and remove lower-scoring boxes that overlap it too much. This filtering is called non-maximum suppression. Send up to 300 surviving proposals to Fast R-CNN. Divide the clues inside each box into the same number of groups and summarize each group. This step is called **region-of-interest pooling** and works even when rectangles have different shapes. A wide bicycle and a tall person can then use the same classifier.\nThe second stage assigns a class and makes another box correction. Nothing in the RPN’s objectness score alone identifies the bicycle.",
      figure:{
        h:226,label:'Shortlist processing step',min:1,max:3,step:1,value:2,
        alt:'Overlapping proposals reduce to a selected box whose feature region is pooled and labeled bicycle.',
        note:"Invented shortlist and pooling steps. The second stage reads the backbone features already computed for this image.",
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
      heading:"How much time moved out of proposal generation?",
      text:"The matched VGG-16 comparison on VOC 2007 gives 66.9 mAP for Selective Search, a separate proposal method, versus 69.9 for the shared RPN with VOC 2007 trainval training. Mean average precision summarizes the class-specific ranked detections. Table 5 gives 1,830 ms per image for the complete Selective Search pipeline and 198 ms for the shared system. The baseline’s proposal search runs on a CPU, while the detector uses a K40 GPU.\nMost of the difference lies in finding proposals. The RPN sends fewer boxes to the detector as well, cutting later work.",
      figure:{
        h:254,label:'Timing budget to compare',min:1,max:3,step:1,value:1,
        alt:'On a common scale within each setting, two bars compare proposal-stage, region-wise, or total detector time.',
        note:"Reported VGG-16 timings on Table 5 hardware. Switch the stage to compare proposals, detection and total.",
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
      after:"The reported system runs at roughly five frames a second under its hardware and proposal settings."
    }
  ],
  takeaway:"Faster R-CNN uses one map of picture clues to suggest likely boxes and to name and improve the selected boxes.",
  check:{question:"A tight rectangle gets high RPN objectness. Can you call it a bicycle now? What else might happen when it passes to Fast R-CNN?",answer:"The RPN suggests that the region contains an object of some class. Fast R-CNN pools the region’s features, predicts a label and a further box adjustment, and can still give the candidate too low a score to retain."}
};
