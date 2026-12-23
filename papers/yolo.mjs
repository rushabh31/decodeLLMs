export default {
  id:'yolo',
  title:'You Only Look Once: Unified, Real-Time Object Detection',
  authors:'Joseph Redmon et al.',
  source:'https://arxiv.org/abs/1506.02640v5',
  year:2016,
  intro:"A bicycle can cover several grid squares, while the middle of its rectangle lies in just one. See how original YOLO organizes its guesses around that point, then compares boxes that nearly sit on top of one another.",
  sections:[
    {
      heading:"Which cell answers for the bicycle?",
      text:"Lay a seven-by-seven grid over the photograph. Draw a rectangle just large enough for the labeled bicycle and put a dot in the rectangle’s middle. During training, the square under that dot is responsible for the bike. A wheel can still lie outside that square. The detector receives the whole photo when it makes its predictions.\nUse the slider to move the bicycle across a line. Follow the center dot to see exactly where the responsible square changes.",
      figure:{
        alt:'A bicycle moves across a seven by seven grid. Its center determines which cell is highlighted.',
        label:'Bicycle center column',min:2,max:6,step:1,value:4,h:287,
        draw:(v,g)=>{
          const {text,rect,path,line,circle,flow}=g;
          const gx=27,gy=37,cell=32,x=gx+(v-.5)*cell,y=gy+3.5*cell;
          let out=rect(gx,gy,224,224,'#f5f2fb',0,'#827a9d',2)+
            rect(gx+(v-1)*cell,gy+3*cell,cell,cell,'#c8f2e6',0);
          for(let i=1;i<7;i++){
            out+=line(gx+i*cell,gy,gx+i*cell,gy+224,'#bdb5d4',1.4)+
              line(gx,gy+i*cell,gx+224,gy+i*cell,'#bdb5d4',1.4);
          }
          const bx=Math.max(gx+1,x-43), right=Math.min(gx+223,x+43);
          out+=rect(bx,y-38,right-bx,76,'none',4,'#00796e',3)+
            `<g transform="translate(${x} ${y})">`+
            circle(-24,15,14,'#fff','#285db5',3)+circle(24,15,14,'#fff','#285db5',3)+
            path('M-24 15 -10 -12 5 15 Z M-10 -12 H16 L5 15 H-24 M24 15 L15 -23 H22 M-16 -14 H-6','#285db5',3)+
            circle(0,0,5,'#00796e','#fff',1.5)+'</g>';
          out+=flow(268,149,336,149,'#00796e')+text(487,56,'Responsible cell',25,'#00796e')+
            rect(395,79,147,109,'#edf9f6',12)+rect(411,96,76,56,'none',3,'#00796e',3)+
            rect(443,114,85,57,'none',3,'#6746ce',3)+text(487,222,'Two candidate boxes',22)+
            text(487,253,'One set of class scores',22);
          return out;
        },
        note:"Move the bicycle across a grid line and follow the center dot. This made-up scene uses the paper’s original seven-by-seven grid.",
        readout:v=>`The box’s center is in row 4, column ${v}`
      }
    },
    {
      heading:"How can the closer box earn a better score?",
      text:"When the authors train on PASCAL VOC, a collection of labeled pictures, each square can suggest two boxes. Describe a box’s center using its position inside the square, and its width and height as shares of the full photograph. The two boxes can start from the same square and cover very different areas.\nTo grade a guess during training, take the area that its rectangle shares with the labeled rectangle. Divide by the area covered by either. That ratio is **intersection over union**, or IoU. Slide the example, 140 units wide, by 35 units. The shared width is 105 and the whole covered width is 140 + 140 − 105 = 175. Both rectangles have the same height, so multiplying both widths by that height would cancel in the division. We can divide the widths alone: 105 ÷ 175 = 0.60. Full overlap gives 1 and no overlap gives 0.",
      figure:{
        alt:'Sliding a predicted box across a fixed reference rectangle changes the striped intersection and overlap score.',
        label:'Distance between boxes',min:0,max:140,step:5,value:35,h:250,
        draw:(v,g)=>{
          const {text,rect,path}=g;
          const x=28,y=85,w=140,h=94,overlap=w-v,iou=overlap/(w+v);
          let out=text(149,31,'Reference',23,'#00796e')+text(445,31,'Prediction',23,'#6746ce')+
            rect(58,45,181,5,'#00796e',2)+rect(354,45,181,5,'#6746ce',2);
          out+=rect(x,y,w,h,'#c8f2e6',0)+rect(x+v,y,w,h,'#e6ddff',0);
          if(overlap>0){
            out+=rect(x+v,y,overlap,h,'#a9d6da',0);
            out+=`<defs><clipPath id="yolo-overlap"><rect x="${x+v}" y="${y}" width="${overlap}" height="${h}"/></clipPath></defs><g clip-path="url(#yolo-overlap)">`;
            for(let k=-h;k<overlap;k+=12)out+=path(`M${x+v+k} ${y+h} l${h} -${h}`,'#52908d',1.7);
            out+='</g>';
          }
          out+=rect(x,y,w,h,'none',0,'#00796e',3)+rect(x+v,y,w,h,'none',0,'#6746ce',3)+
            text(459,103,'Overlap ÷ union',24)+rect(357,125,204,17,'#f0edf7',8);
          if(iou>0)out+=rect(357,125,204*iou,17,'#6746ce',8);
          return out+text(459,180,iou.toFixed(2),33,'#6746ce')+text(320,229,'Same-size boxes in this example',22);
        },
        note:"Invented boxes of equal height. Shading shows the intersection. The denominator includes both footprints with the overlap counted once.",
        readout:v=>`Intersection over union: ${((140-v)/(140+v)).toFixed(2)}`
      },
      aside:{
        title:'Where does a class score come from?',
        formula:'Pr(class | object) × confidence',
        body:"The training target for box confidence combines object presence and IoU with the labeled box. For each class, multiply box confidence by the cell’s probability of that class given an object. At inference both factors come from the network.",
        ref:'Section 2'
      }
    },
    {
      heading:"Which piece of the score belongs to the cell?",
      text:"Read the two numbers beside the proposed rectangles, 0.80 and 0.60. They score whether each rectangle contains something and how well it fits. Now suppose the model says that if the cell contains an object it has a 0.90 chance of being a bicycle. The class probability is shared by the two rectangles, so their bicycle scores are 0.80 × 0.90 = 0.72 and 0.60 × 0.90 = 0.54. Try 0.40. The scores fall to 0.32 and 0.24 and the first remains ahead, although fewer boxes might meet a fixed confidence threshold.\nAcross the full photo there are 7 × 7 × 2 = 98 box candidates before filtering. Each has class-specific scores built the same way.",
      figure:{
        h:241,label:'Bicycle probability given an object (%)',min:0,max:100,step:10,value:90,
        alt:'A shared bicycle class probability changes the two final class scores while individual box confidences stay fixed.',
        note:"Invented confidences held at 0.80 and 0.60. The same bicycle chance multiplies both box scores.",
        draw(v,g){
          const {text,rect}=g;const prob=v/100;
          let out=text(320,33,'Shared bicycle probability '+v+'%',24);
          [[65,'A',.8,'#00796e'],[133,'B',.6,'#6746ce']].forEach(([y,name,c,ink])=>{
            const score=c*prob,x=252,w=326;
            out+=text(231,y+25,name+' · '+c.toFixed(2)+' × '+prob.toFixed(2),22,ink,650,'end')+
              rect(x,y,w,32,'#f0ecf7',8)+rect(x,y,w*score,32,ink,8)+text(x+w*score+13,y+25,score.toFixed(2),22,ink,700,'start');
          });
          return out+text(320,221,'One multiplier changes both bicycle scores',22);
        },
        readout(v){return 'A scores '+(.008*v).toFixed(2)+', and B scores '+(.006*v).toFixed(2)+'. '+(v===0?'They tie at zero.':'A remains higher because its box confidence is higher.');}
      },
      after:"For each labeled object, look at the two guesses from its grid square. During practice, the one that overlaps the labeled box more closely learns where the box should go. The program also learns to give low scores to boxes from empty squares."
    },
    {
      heading:"When are two boxes one detection?",
      text:"Rank bicycle candidates. A’s score of 0.72 comes before B’s 0.54. The two examples may describe the same bicycle, so compare the predictions with each other this time. At the default 30-unit shift, their overlap is 110 ÷ 170 ≈ 0.65. That is above our cutoff of 0.50, so discard B. This is **non-maximum suppression**. Compare the next remaining high scorer with the rest and continue.\nThe separated bicycle across the street has zero overlap with A, so it survives that comparison. Shift B a full 120 units. Its overlap becomes 20 ÷ 260 ≈ 0.08 and it now survives too. A confidence cutoff still applies separately to either candidate.",
      figure:{
        h:266,label:'Shift candidate B to the right',min:0,max:120,step:10,value:30,
        alt:'Moving the second bicycle box reduces its overlap with the strongest box and can change whether suppression keeps it.',
        note:"Invented bicycle scores and IoU cutoff. Watch B change while the separate bicycle stays outside A’s overlap.",
        draw(v,g){
          const {text,rect,circle,path}=g;const overlap=(140-v)/(140+v),removed=overlap>.5;
          let out=text(320,33,'Same-class duplicate check',25);
          [111,503].forEach(x=>{
            out+=circle(x-25,135,14,'#fff','#285db5',3)+circle(x+25,135,14,'#fff','#285db5',3)+
              path('M'+(x-25)+' 135 l15 -26 14 26Z m15 -26 h20 l-6 26 m21 0 l-7 -31','#285db5',3);
          });
          out+=rect(44,82,140,77,'none',5,'#00796e',4)+text(56,72,'A',24,'#00796e')+
            rect(44+v,82,140,77,'none',5,removed?'#ba3863':'#6746ce',3)+text(170+v,178,'B',24,removed?'#ba3863':'#6746ce')+
            rect(431,82,145,77,'none',5,'#00796e',4);
          return out+text(208,230,'IoU '+overlap.toFixed(2)+' · '+(removed?'B removed':'B survives'),23,removed?'#ba3863':'#6746ce')+
            text(503,230,'Other bike stays',22,'#00796e');
        },
        readout(v){const n=(140-v)/(140+v);return 'Overlap between A and B is '+n.toFixed(2)+'. '+(n>.5?'B is removed because it overlaps A too much.':'B is kept because its overlap is at or below the cutoff.');}
      },
      after:"A tightly packed group exposes a different limitation. Several bikes can have their centers in one square. That square can report only two rectangles and has to use the same list of possible object names for both."
    },
    {
      heading:"How fast was one pass on the benchmark?",
      text:"For PASCAL VOC 2007 test images, Table 1 puts the original YOLO at 45 frames per second and 63.4 mAP. Faster R-CNN with VGG-16 reaches 7 FPS and 73.2 mAP. Moving to Fast YOLO raises speed to 155 FPS while mAP falls to 52.7. **Precision** asks how many of the model’s reported boxes are right. **Recall** asks how many labeled objects it found. Mean average precision, or mAP, combines these measures across score cutoffs and object categories. Frames per second tells us how many photos the detector handles in one second under the paper’s timing setup. The authors report YOLO’s speed on a Titan X graphics card.\nFigure 4 compares error types against Fast R-CNN in a separate analysis. It takes as many top detections as labeled objects exist for each class. YOLO flags less background as an object but more often puts the box in the wrong place. In a bicycle count, the first change could matter more, while annotating tight boundaries could favor the second model’s error profile.",
      figure:{
        h:319,label:'Detector to inspect',min:1,max:3,step:1,value:2,
        alt:'A highlighted point selects Faster R-CNN VGG-16, YOLO, or Fast YOLO on a VOC 2007 speed and accuracy plot.',
        note:"Reported speed and mAP from Table 1 on VOC 2007. The plotted mAP scale starts at 50.",
        draw(v,g){
          const {text,line,circle}=g,x=f=>88+f*3.23,y=a=>237-(a-50)*7.6;
          let out=text(320,30,'VOC 2007 speed and accuracy',25)+text(57,57,'mAP',21);
          [50,60,70].forEach(a=>{out+=line(85,y(a),600,y(a),'#e5e0ef',2)+text(74,y(a)+7,String(a),21,'#554f68',600,'end');});
          [0,50,100,150].forEach(f=>{out+=line(x(f),237,x(f),244,'#777088',2)+text(x(f),264,String(f),21,'#554f68');});
          [[7,73.2,'Faster R-CNN VGG-16','#b52e62'],[45,63.4,'YOLO','#00796e'],[155,52.7,'Fast YOLO','#6746ce']].forEach(([f,a,name,c],i)=>{
            const tx=x(f),ty=y(a),on=i===v-1;
            if(on)out+=circle(tx,ty,14,'none',c,2.5);
            out+=circle(tx,ty,on?7:5,c)+text(tx+(i===2?-21:21),ty+(i===0?10:-9),name,21,c,on?800:550,i===2?'end':'start');
          });
          return out+text(336,302,'Frames per second',21,'#554f68');
        },
        readout(v){return ['Faster R-CNN VGG-16: 7 frames per second and 73.2 mAP.','YOLO: 45 frames per second and 63.4 mAP.','Fast YOLO: 155 frames per second and 52.7 mAP.'][v-1];}
      }
    }
  ],
  takeaway:"Original YOLO looks at the whole photo once and proposes boxes and names. It then drops lower-scoring boxes that overlap a stronger box too much.",
  check:{
    question:"A scores 0.72 and B scores 0.54. How does B’s fate change when its IoU with A drops from 0.65 to 0.08, with a suppression cutoff of 0.50 and a score cutoff of 0.60?",
    answer:"At overlap 0.65, A can suppress B if both reach the overlap step. At overlap 0.08, A and B cover sufficiently different regions and the overlap comparison would keep B. The separate score cutoff still removes B because 0.54 is below 0.60. With both filters active, only A remains at either shift."
  }
}
