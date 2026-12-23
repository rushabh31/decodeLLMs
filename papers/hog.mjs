export default {
  id:'hog',
  title:'Histograms of Oriented Gradients for Human Detection',
  authors:'Navneet Dalal and Bill Triggs',
  source:'https://lear.inrialpes.fr/people/triggs/pubs/Dalal-cvpr05.pdf',
  year:2005,
  intro:"A lamppost and a walking person may both make tall shapes. Find their brightness edges, keep track of roughly where they occur and see how the detector uses those clues.",
  sections:[
    {
      heading:"What does the detector score as it slides?",
      text:"Put a tall viewing window on the street photo. A pole may draw a long straight line inside it. A person can give the window a curved head and shoulders above a different pair of outlines near the ground. The detector records small edge clues and gives the whole window a score for how much it looks like a person. Slide the window and try more than one size so the same method can look for distant and nearby people.",
      figure:{
        h:242,label:'Window center along pavement',min:1,max:5,step:1,value:3,
        alt:'A detection window scans across a stylized street from a lamppost to a pedestrian.',
        note:"Move the rectangle along the street. The checker repeats exactly the same steps inside each rectangle.",
        draw(v,g){
          const {text,rect,circle,path,line}=g, x=100+90*v;
          let out=rect(25,33,589,153,'#edf3fa',12)+rect(276,51,243,91,'#faf3d8',5)+line(31,186,607,186,'#656880',3)+
            path('M166 186 V65 Q165 43 185 45 h33','#596785',8)+circle(222,46,8,'#f3c45d')+
            circle(420,70,18,'#235cb4')+path('M420 96 L420 143 M417 105 L385 122 M424 103 L452 122 M419 142 L399 184 M421 142 L443 184','#235cb4',13);
          return out+rect(x-54,38,108,148,'none',6,'#6141c8',4)+text(x,220,'Scanned window',21,'#6141c8');
        },
        readout(v){return ['The window mostly sees the lamppost.','The window moves from the pole toward the pedestrian.','The window now covers part of the pedestrian.','The window reaches the pedestrian’s right side.','The window has moved past the pedestrian.'][v-1];}
      }
    },
    {
      heading:"Why does a vertical edge point sideways?",
      text:"At a sleeve edge, set the brightness at the left to 20 and the right to 60. Right minus left gives a change of 40. If the brightness above and below is equal, the up-down change is zero. These two numbers make a **gradient**, an arrow pointing toward brighter pixels. The arrow points across the sleeve edge, even while the edge itself runs up and down. Flip dark and light and the arrow points the other way.",
      figure:{
        h:239,label:'Brightness just right of sleeve',min:20,max:92,step:2,value:74,
        alt:'Three pixels show a left value of 20 and an adjustable right value. The gradient arrow grows as their difference increases.',
        note:"Invented pixel values for the centered difference in §6.2. Vertical difference is fixed to zero.",
        draw(v,g){
          const {text,rect,arrow,line}=g;const vals=[20,48,v],delta=v-20;
          let out=text(320,30,'A row through the sleeve edge',24);
          vals.forEach((n,i)=>{
            const p=Math.round(n*2.55),x=176+i*99;
            out+=rect(x,54,91,65,'rgb('+p+','+p+','+p+')',6)+text(x+45,95,String(n),22,n>55?'#202238':'#fff');
          });
          out+=line(173,159,460,159,'#cdc5df',2);
          if(delta>0)out+=arrow(173,159,173+delta*3.85,159,'#6141c8',5);
          return out+text(320,208,'Horizontal change = '+v+' − 20 = '+delta,24,'#6141c8');
        },
        readout(v){return v===20?'Both sides are equal. This horizontal gradient is zero.':'The gradient points to the right with magnitude '+(v-20)+'.';}
      },
      after:"The paper counts arrows that point in opposite directions as the same outline. That way a dark coat against a bright street gives the same kind of clue as a bright coat against a dark street."
    },
    {
      heading:"How does one gradient enter a histogram?",
      text:"Divide the window into 8 × 8-pixel **cells**. Give each cell nine buckets for edge directions across a half turn, or 180°. A strong change in brightness adds more to its bucket. The size of that change is the magnitude of each gradient. A vote at 10° gets split between toy bin centers 0° and 20°, half in each. This soft assignment means a small rotation shifts the balance instead of abruptly switching bins.\nThe histogram keeps how often certain orientations occur in a cell. It leaves out the exact per-pixel positions, while the cell still belongs to a known part of the window.",
      figure:{
        h:228,label:'Gradient angle (degrees)',min:0,max:20,step:1,value:10,
        alt:'A six-unit vote moves between two neighboring illustrative bins as a gradient angle changes.',
        note:"Invented orientation interpolation. The full method also spreads votes across cells according to pixel position.",
        draw(v,g){
          const {text,line,rect,arrow}=g,a=v*Math.PI/180,b=6*v/20;
          let out=text(131,32,'Pixel’s gradient',23)+arrow(85,130,85+104*Math.cos(a),130-104*Math.sin(a),'#235cb4',5)+
            text(131,179,v+'° · magnitude 6',22,'#235cb4')+line(309,166,591,166);
          [[374,6-b,'0°'],[526,b,'20°']].forEach(([x,n,s])=>{
            if(n>0)out+=rect(x-28,166-16*n,56,16*n,'#6141c8',5);
            out+=text(x,150-16*n,n.toFixed(1),22,'#6141c8')+text(x,197,s,22);
          });
          return out;
        },
        readout(v){return (6*(1-v/20)).toFixed(1)+' votes go to 0° and '+(6*v/20).toFixed(1)+' to 20°. Their sum stays 6.';}
      }
    },
    {
      heading:"What if the same sleeve is brighter?",
      text:"Take a block containing four cells and line up their direction tallies as one row of numbers. In the toy, only two entries are active, 3 and 4. Their L2 length is √(3² + 4²) = 5, so the normalized row begins [0.6, 0.8]. Double both magnitudes and [6, 8] has length 10, giving the same row. A shadow that only changes one entry could still change it.\nOverlapping blocks see the sleeve alongside different neighbors. One cell can contribute several times, normalized against different surrounding contrast.",
      figure:{
        h:215,label:'Contrast multiplier',min:1,max:5,step:1,value:2,
        alt:'Raw tallies grow together as overall contrast rises while their normalized values stay at 0.6 and 0.8.',
        note:"Invented L2 example before clipping. The remaining block entries are zero.",
        draw(v,g){
          const {text,rect,arrow}=g;
          let out=text(143,34,'Raw tallies',24)+text(499,34,'After L2 scaling',24)+arrow(283,109,361,109,'#6141c8',3);
          [[79,3*v,'0.60'],[137,4*v,'0.80']].forEach(([y,n,m],i)=>{
            const c=i?'#6141c8':'#235cb4';
            out+=rect(35,y,n*10,26,c,6)+text(45+n*10,y+22,String(n),21,c,700,'start')+
              rect(400,y,150*Number(m),26,c,6)+text(412+150*Number(m),y+22,m,21,c,700,'start');
          });
          return out+text(320,204,'Divide both tallies by '+5*v,22);
        },
        readout(v){return (3*v)+' and '+(4*v)+' have length '+(5*v)+'. After division the pair stays 0.60 and 0.80.';}
      },
      after:"Normalizing by block helps reduce contrast changes that act together across the block.",
      aside:{title:'Why normalize twice?',formula:'L2-Hys = L2 scale → clip at 0.2 → L2 scale again',body:"L2-Hys normalizes, clips large coordinates, then normalizes again. A small constant handles near-empty blocks.",ref:'§6.4 · PDF p. 6'}
    },
    {
      heading:"What does the classifier receive?",
      text:"A 64 × 128 window gives 8 × 16 cells. Each block covers two by two and steps one cell at a time, giving 7 × 15 = 105 blocks. There are 4 × 9 = 36 entries per block and 105 × 36 = 3,780 in the descriptor. Arrange them in fixed spatial order so a shoulder clue has different coordinates from the same edge near the pavement.\nA linear SVM learns weights and a bias from people and background. Apply them to each window to score it, then suppress strongly overlapping duplicates.",
      figure:{
        h:222,label:'Contour evidence (tenths)',min:0,max:10,step:1,value:7,
        alt:'A toy person classifier combines contour evidence, a fixed interior-edge penalty and a bias.',
        note:"Invented two-coordinate score showing the role of a learned classifier. The paper’s standard descriptor has 3,780 entries.",
        draw(v,g){
          const {text,rect,line}=g;const n=v/10-.40,c=n>=-1e-8?'#00796e':'#ba3863';
          return text(320,31,'Person-window score',24)+rect(45,62,550,46,'#f2eff8',8)+
            text(319,92,(v/10).toFixed(1)+' − 0.3 interior − 0.1 bias',23)+line(89,147,560,147,'#d8cde9',3)+
            line(277,135,277,159,'#61667a',2)+g.circle(277+n*435,147,9,c)+text(320,199,n.toFixed(2)+' · '+(n>=-1e-8?'keep window':'drop window'),24,c);
        },
        readout(v){const n=(v-4)/10;return 'Score '+n.toFixed(2)+'. '+(v>=4?'At or above zero in the toy detector.':'Below zero in the toy detector.');}
      },
      after:"The threshold controls which candidates reach suppression. Nearby windows on one person can be merged to avoid duplicate reports."
    },
    {
      heading:"How should we compare false alarms and misses?",
      text:"The MIT test had 200 pedestrian images, mostly front and back views. HOG nearly separated the people from background there. INRIA was more varied. On its test in Figure 3, HOG reduces false positives per scanned window by at least an order of magnitude versus the alternatives at comparable miss rates.\nAt exactly 10⁻⁴ false positives per window in a derivative experiment, blurring reduces recall from 89% to 80%. That is nine more misses per hundred labeled people at the measured rates. The same false-alarm rate makes those two recall results comparable in this test.",
      figure:{
        h:244,label:'Derivative setting',min:1,max:2,step:1,value:1,
        alt:'Changing the derivative setting selects a measured pedestrian miss rate and changes the size of the missed share.',
        note:"Reported INRIA derivative experiment from §6.2 and Figure 4a. The false-positive rate is 10⁻⁴ per window in each state.",
        draw(v,g){
          const {text,rect,line}=g,n=v===1?11:20,x=55,y=84,w=530,b=w*n/100;
          return text(320,33,v===1?'No smoothing':'Gaussian derivative · σ = 2',24)+
            rect(x,y,w,47,'#c8f2e6',7)+rect(x+w-b,y,b,47,'#ba3863',5)+
            text(186,170,(100-n)+'% found',25,'#00796e')+text(482,170,n+'% missed',25,'#ba3863')+
            line(57,194,583,194,'#d4cbdf',2)+text(320,228,'Same false-positive rate per window',22);
        },
        readout(v){return (v===1?'No smoothing: 89% found and 11% missed.':'At smoothing σ = 2: 80% found and 20% missed.')+' The false-positive rate stays at 10⁻⁴ per window.';}
      },
      after:"The benchmark mainly covers upright people. The test results give limited evidence for heavily occluded crowds or different orientations."
    }
  ],
  takeaway:"Count the directions of edges in parts of a picture and make the counts less sensitive to brightness. The pattern of those tallies helps score whether the window contains a person.",
  check:{question:"An ideal L2-normalized block starts at [3, 4]. One lighting change doubles both entries, while another doubles only the second. Which preserves the descriptor?",answer:"Doubling both gives [6, 8] with length 10, preserving [0.6, 0.8]. Doubling only the second gives [3, 8] with length √73 and a normalized row near [0.35, 0.94]. The invariance depends on common scaling."}
};
