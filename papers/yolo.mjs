export default {
  id:'yolo',
  title:'You Only Look Once: Unified, Real-Time Object Detection',
  authors:'Joseph Redmon et al.',
  source:'https://arxiv.org/abs/1506.02640v5',
  year:2016,
  intro:'A street photo can contain a cyclist, a dog and several cars. How did the original YOLO find and label objects like these fast enough to keep up with a camera?',
  sections:[
    {
      heading:'One look across the street',
      text:'A detector names objects and draws a tight rectangle around each one. Original YOLO runs one network on the whole image, then reads predictions from a grid. The cell containing an object’s **center** is responsible for detecting it.\nA bicycle can cross several boundaries and still belong to one cell. The grid assigns responsibility for each object. The network still takes in the whole image at once, so the cell near the bicycle frame can use evidence from both wheels.',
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
        note:'Toy street scene using the original seven-by-seven grid. The dot marks the center of the bicycle’s reference box.',
        readout:v=>`Responsible cell: row 4, column ${v}`
      }
    },
    {
      heading:'Score a box by how well it fits',
      text:'Each cell proposes two boxes in the paper’s PASCAL VOC setup. Each box has a center and size. The center is measured relative to its cell, so a center of (0.5, 0.5) lies right in the middle. Width and height are measured relative to the whole image, which allows the box to extend beyond the cell. Each box also gets a confidence score, while the cell supplies one shared set of class probabilities.\nDuring training, a box’s fit to the labeled bicycle is measured by **intersection over union**, or IoU. Divide the area covered by both boxes by the area covered by either box. Identical boxes give 1. Separated boxes give 0. Slide the prediction 35 units to the right. The overlap is 105 units wide and the union is 175 units wide. The height cancels because both rectangles have the same height, giving 105 ÷ 175 = 0.60.',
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
        note:'The shaded overlap shrinks as the predicted rectangle moves away. The full footprint of both rectangles is the union.',
        readout:v=>`Intersection over union: ${((140-v)/(140+v)).toFixed(2)}`
      },
      aside:{
        title:'Where does a class score come from?',
        formula:'Pr(class | object) × confidence',
        body:'The cell’s class probability assumes an object is present. The box confidence is trained toward object presence times IoU. Their product gives one box’s class-specific score. At inference there is no labeled reference box to measure.',
        ref:'Section 2'
      }
    },
    {
      heading:'Turn the bicycle cell’s outputs into scores',
      text:'Our bicycle cell proposes two boxes. Suppose their box confidences are 0.80 and 0.60, and the cell gives “bicycle” a probability of 0.90 if an object is present. For a bicycle detection, multiply each box’s confidence by that 0.90. The two rectangles now have comparable bicycle scores of 0.72 and 0.54. On the full grid, the network proposes 49 × 2 = 98 boxes before filtering.',
      figure:{
        alt:'One cell’s bicycle probability of 0.90 multiplies the individual box confidences to give bicycle scores of 0.72 and 0.54.',
        h:266,
        draw:(v,g)=>{
          const {text,rect,arrow,path}=g;
          let art=text(107,32,'Predicted boxes',24)+text(316,32,'Bicycle class',24)+text(532,32,'Bicycle scores',24);
          art+=rect(30,54,153,155,'#f1f5fe',14)+rect(52,79,97,79,'none',5,'#00796e',4)+rect(68,102,100,82,'none',5,'#6746ce',4);
          art+=text(70,107,'A',23,'#00796e')+text(151,175,'B',23,'#6746ce');
          art+=rect(247,68,136,35,'#ffe1bd',7)+text(315,93,'Shared 0.90',23,'#a84912');
          [[142,'A · 0.80','0.72','#00796e','#c8f2e6'],[198,'B · 0.60','0.54','#6746ce','#e6ddff']].forEach(([y,label,score,ink,fill])=>{
            art+=rect(218,y-21,197,37,fill,8)+text(315,y+5,label+' × 0.90',22,ink);
            art+=arrow(425,y-3,469,y-3)+rect(480,y-21,105,37,fill,8)+text(533,y+6,score,24,ink);
          });
          return art+text(314,250,'Each box gets its own class score',23);
        },
        note:'Teaching numbers. The multiplier is shared by the two candidates from the same cell.'
      },
      after:'During training, the labeled bicycle supplies a real box and class. For that object the model trains the coordinates of the candidate with the higher overlap. That candidate’s confidence learns to estimate its overlap. A cell with no labeled object is trained toward zero box confidence. For a photo at test time, YOLO estimates confidences from the image and has no labeled rectangle to calculate overlap against.'
    },
    {
      heading:'Keep the strongest box for each bicycle',
      text:'Our two boxes may both cover the same bicycle. **Non-maximum suppression** ranks candidates by their scores for each class. Keep the highest-scoring box, then drop lower-scoring boxes that overlap it more than a chosen cutoff. Repeat with the remaining boxes.\n\nSay the two boxes from our cell overlap by 0.70 IoU and the cutoff is 0.50. A’s score of 0.72 ranks first, so B is suppressed. A box on a second bicycle across the street could have an IoU of 0.10 with A. It stays because the boxes cover separate parts of the image.',
      figure:{
        alt:'Three candidate bicycle boxes become one after the highest-scoring box is kept and overlapping alternatives are suppressed.',
        h:212,
        draw:(v,g)=>{
          const {text,rect,circle,path,flow}=g;
          const bike=(x,y)=>`<g transform="translate(${x} ${y})">`+
            circle(-31,17,16,'#fff','#285db5',3)+circle(31,17,16,'#fff','#285db5',3)+
            path('M-31 17 -13 -12 8 17 Z M-13 -12 H19 L8 17 H-31 M31 17 L18 -23 H29 M-20 -15 H-7','#285db5',3)+'</g>';
          return text(159,34,'Three proposals',24)+text(481,34,'Keep the top score',24)+
            rect(76,65,155,109,'#f4efff',10)+rect(404,65,155,109,'#eefaf6',10)+
            bike(159,117)+bike(481,117)+rect(91,77,126,80,'none',4,'#b52e62',3)+
            rect(111,89,118,77,'none',4,'#6746ce',3)+rect(106,83,108,76,'none',4,'#00796e',3)+
            flow(255,116,386,116)+rect(428,83,108,76,'none',4,'#00796e',4)+
            text(159,200,'Same object',22)+text(481,200,'One detection',22,'#00796e');
        },
        note:'Toy candidates for one class. Suppression compares predicted boxes with one another, while training overlap is measured against a labeled rectangle.'
      },
      after:'Crowds pose a different problem. A cell has two box slots and one shared class distribution, so several small objects whose centers gather in the same cell are difficult to detect.'
    },
    {
      heading:'How much speed did that buy?',
      text:'On the PASCAL VOC 2007 test set, **Table 1** reports 45 frames per second and 63.4 mAP for standard YOLO, versus 7 frames per second and 73.2 mAP for Faster R-CNN VGG-16. Mean average precision summarizes the trade-off between how many predictions are correct and how many labeled objects are found, across confidence levels and object classes.\nFigure 4 shows another trade-off against Fast R-CNN. YOLO made fewer background errors but more mistakes in box placement among the top detections. For each class, that analysis kept as many top detections as there were labeled objects.',
      figure:{
        alt:'A speed and accuracy scatter plot compares Faster R-CNN VGG-16, YOLO and Fast YOLO.',
        h:316,
        draw:(v,g)=>{
          const {text,line,circle}=g;
          const x=f=>88+f*3.23, y=a=>239-(a-50)*7.6;
          let out=text(320,30,'VOC 2007 test results',25)+text(53,60,'mAP',22,'#554f68');
          [50,60,70].forEach(a=>{
            out+=line(83,y(a),605,y(a),'#e5e0ef',2)+text(73,y(a)+7,String(a),21,'#554f68',600,'end');
          });
          [0,50,100,150].forEach(f=>{
            out+=line(x(f),239,x(f),246,'#777088',2)+text(x(f),267,String(f),21,'#554f68');
          });
          return out+text(344,301,'Frames per second',21,'#554f68')+
            circle(x(7),y(73.2),8,'#b52e62')+text(x(7)+16,y(73.2)+7,'Faster R-CNN VGG-16',22,'#b52e62',650,'start')+
            circle(x(45),y(63.4),8,'#00796e')+text(x(45)+17,y(63.4)+7,'YOLO',23,'#00796e',650,'start')+
            circle(x(155),y(52.7),8,'#6746ce')+text(x(155)-15,y(52.7)-9,'Fast YOLO',22,'#6746ce',650,'end');
        },
        note:'Table 1. Fast YOLO has fewer layers and reached 155 frames per second with 52.7 mAP. The authors report evaluating YOLO on a Titan X GPU.'
      }
    }
  ],
  takeaway:'Original YOLO turns a whole photo into scored object boxes in one network pass, then removes duplicates.',
  check:{
    question:'A street photo shows two bicycles. The detector’s strong box scores 0.72 and a second box scores 0.54. Should YOLO drop the second box when their IoU is 0.10 and the cutoff is 0.50?',
    answer:'No. The overlap is below the cutoff, so non-maximum suppression keeps both. The score controls which candidate is considered first, while overlap decides whether another candidate is a duplicate.'
  }
}
