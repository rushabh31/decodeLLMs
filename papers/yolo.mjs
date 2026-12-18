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
      text:"A detector names objects and draws a tight rectangle around each one. Original YOLO runs one network on the whole image, then reads predictions from a grid. The cell containing an object’s **center** is responsible for detecting it.\nA bicycle can cross several boundaries and still belong to one cell. The grid assigns responsibility for each object. The network still takes in the whole image at once, so the cell near the bicycle frame can use evidence from both wheels.\nThe box can extend past the cell that is responsible for it. Watch the bicycle’s midpoint cross a grid boundary as you move it. Its responsibility changes there, even if a wheel was already on the other side. This assignment is a way to arrange the model’s outputs, not a crop of the image the network sees.",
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
      text:"Each cell proposes two boxes in the paper’s PASCAL VOC setup. Each box has a center and size. The center is measured relative to its cell, so a center of (0.5, 0.5) lies right in the middle. Width and height are measured relative to the whole image, which allows the box to extend beyond the cell. Each box also gets a confidence score, while the cell supplies one shared set of class probabilities.\nDuring training, a box’s fit to the labeled bicycle is measured by **intersection over union**, or IoU. Divide the area covered by both boxes by the area covered by either box. Identical boxes give 1. Separated boxes give 0. Slide the prediction 35 units to the right. The overlap is 105 units wide and the union is 175 units wide. The height cancels because both rectangles have the same height, giving 105 ÷ 175 = 0.60.\nThe union counts each piece of shared area once. With two equal-width toy boxes you add both widths and subtract the overlapping width to get the union width. A small shift changes the shared area and the union in opposite directions, which is why the fit decreases clearly as the boxes slide apart.",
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
      text:"Our bicycle cell proposes two boxes. Suppose their box confidences are 0.80 and 0.60, and the cell gives “bicycle” a probability of 0.90 if an object is present. For a bicycle detection, multiply each box’s confidence by that 0.90. The two rectangles now have comparable bicycle scores of 0.72 and 0.54. Predict what happens to their order if the cell halves the bicycle probability. On the full grid, the network proposes 49 × 2 = 98 boxes before filtering.\nThe class share is common to this cell, while box confidence belongs to each rectangle. Halving the class probability halves both bicycle scores and keeps their relative order. It can still change whether a box clears a score threshold. Location and class evidence act together before filtering begins.",
      figure:{
        h:241,label:'Bicycle probability given an object (%)',min:0,max:100,step:10,value:90,
        alt:'A shared bicycle class probability changes the two final class scores while individual box confidences stay fixed.',
        note:'Toy numbers based on Section 2. The two candidate box confidences remain 0.80 and 0.60.',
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
      after:'During training, the labeled bicycle supplies a real box and class. For that object the model trains the coordinates of the candidate with the higher overlap. That candidate’s confidence learns to estimate its overlap. A cell with no labeled object is trained toward zero box confidence. For a photo at test time, YOLO estimates confidences from the image and has no labeled rectangle to calculate overlap against.'
    },
    {
      heading:'Keep the strongest box for each bicycle',
      text:"Our two boxes may both cover the same bicycle. **Non-maximum suppression** ranks candidates by their scores for each class. Keep the highest-scoring box, then drop lower-scoring boxes that overlap it more than a chosen cutoff. Repeat with the remaining boxes.\n\nSay the two boxes from our cell overlap by 0.70 IoU and the cutoff is 0.50. A’s score of 0.72 ranks first, so B is suppressed. A box on a second bicycle across the street could have an IoU of 0.10 with A. It stays because the boxes cover separate parts of the image.\nThe procedure operates on a ranked list for a class. The largest score gets compared with the boxes behind it in rank, and only close overlaps are removed at that step. A low-scoring box can survive if it covers a distinct bicycle, although a separate confidence threshold might later exclude it.",
      figure:{
        h:266,label:'Shift candidate B to the right',min:0,max:120,step:10,value:30,
        alt:'Moving the second bicycle box reduces its overlap with the strongest box and can change whether suppression keeps it.',
        note:'Toy equal-sized boxes. A scores 0.72, B scores 0.54 and the cutoff stays at IoU 0.50. The separate bicycle on the right has no overlap with A.',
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
      after:'Crowds pose a different problem. A cell has two box slots and one shared class distribution, so several small objects whose centers gather in the same cell are difficult to detect.'
    },
    {
      heading:'How much speed did that buy?',
      text:"On the PASCAL VOC 2007 test set, **Table 1** reports 45 frames per second and 63.4 mAP for standard YOLO, versus 7 frames per second and 73.2 mAP for Faster R-CNN VGG-16. Mean average precision summarizes the trade-off between how many predictions are correct and how many labeled objects are found, across confidence levels and object classes.\nFigure 4 shows another trade-off against Fast R-CNN. YOLO made fewer background errors but more mistakes in box placement among the top detections. For each class, that analysis kept as many top detections as there were labeled objects.\nFrames per second measures how quickly images are processed under the paper’s timing setup. The higher number is relevant to video, where many frames must be handled in sequence. The accuracy metric covers the quality of ranked detections. An application can value these outcomes differently when a loose, fast location is enough or when precise boundaries matter.",
      figure:{
        h:319,label:'Detector to inspect',min:1,max:3,step:1,value:2,
        alt:'A highlighted point selects Faster R-CNN VGG-16, YOLO, or Fast YOLO on a VOC 2007 speed and accuracy plot.',
        note:'Table 1 on VOC 2007. The vertical range begins at 50 mAP. The paper reports running YOLO on a Titan X GPU.',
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
  takeaway:'Original YOLO turns a whole photo into scored object boxes in one network pass, then removes duplicates.',
  check:{
    question:'A street photo shows two bicycles. The detector’s strong box scores 0.72 and a second box scores 0.54. Should YOLO drop the second box when their IoU is 0.10 and the cutoff is 0.50?',
    answer:"No. The overlap is below the cutoff, so non-maximum suppression keeps both. The score controls which candidate is considered first, while overlap decides whether another candidate is a duplicate.\nThe second box clears this overlap comparison because 0.10 is below 0.50. The weaker score determines the order in which it gets compared, and the overlap determines whether the stronger box suppresses it. A separate threshold could still remove the lower-scoring candidate even when the objects are far apart."
  }
}
