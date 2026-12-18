export default {
  id:'hog',
  title:'Histograms of Oriented Gradients for Human Detection',
  authors:'Navneet Dalal and Bill Triggs',
  source:'https://lear.inrialpes.fr/people/triggs/pubs/Dalal-cvpr05.pdf',
  year:2005,
  intro:'A pedestrian passes a bright shop window while a lamppost throws a long shadow. Can a detector recognize the person by the shape of their edges?',
  sections:[
    {
      heading:'Search small windows for a person',
      text:"The detector tries the same tall rectangle across a street photo and at several image scales. At each position it describes the arrangement of edges inside the rectangle and gives the whole window a person score. Slide the window from the lamppost to the pedestrian and watch which edges the descriptor would receive.\nImagine placing a person-sized stencil over the picture. Its inside can contain a head and shoulder outline, or only a straight lamppost. Once the box moves, the feature calculation repeats for the new pixels. Trying different image scales lets the same window dimensions cover a nearby pedestrian or a smaller figure in the distance.",
      figure:{
        h:242,label:'Window center along pavement',min:1,max:5,step:1,value:3,
        alt:'A detection window scans across a stylized street from a lamppost to a pedestrian.',
        note:'Constructed street scene. The paper’s classifier evaluates every scanned window using the same feature recipe.',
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
      heading:'Let neighboring pixels vote',
      text:"Zoom in where the sleeve meets the background. A **gradient** tells us how quickly brightness rises and in which direction. Subtract the left value from the right to get the horizontal part, and the top from the bottom to get the vertical part. The gradient arrow points across the sleeve edge. A vertical edge can therefore produce a horizontal gradient.\nTry a left pixel of 30 and a right pixel of 70. The horizontal component is 40, so the arrow points right if the vertical difference is zero. The intensity changes left to right across the vertical boundary. Reversing dark and light flips the arrow but preserves the boundary’s orientation.",
      figure:{
        h:239,label:'Brightness just right of sleeve',min:20,max:92,step:2,value:74,
        alt:'Three pixels show a left value of 20 and an adjustable right value. The gradient arrow grows as their difference increases.',
        note:'Toy gray pixels. Hold the vertical difference at zero to isolate the horizontal derivative from §6.2.',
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
      after:'Brightness can rise to either side of the same outline. The default descriptor treats arrows 180 degrees apart as the same orientation.'
    },
    {
      heading:'Keep a tally for each small square',
      text:"Group pixels into 8 × 8 **cells**. Each cell has a nine-column tally, or histogram, spanning a half-turn of gradient directions. A strong gradient casts a larger vote than a weak one. A direction halfway between two bin centers shares its vote equally. This preserves a clue when an edge tilts a few degrees.\nA histogram groups values into bins. Here the values are gradient directions and the votes carry their magnitudes. A sleeve edge tilted slightly toward another direction contributes a little to the next bin. The individual pixels are summarized, while the cell’s position still says where that direction occurred in the window.",
      figure:{
        h:228,label:'Gradient angle (degrees)',min:0,max:20,step:1,value:10,
        alt:'A six-unit vote moves between two neighboring illustrative bins as a gradient angle changes.',
        note:'Toy voting between bin centers at 0° and 20°. The full descriptor also distributes each vote across neighboring cells according to pixel position.',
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
      heading:'Compare the sleeve with nearby edges',
      text:"The same outline may look stronger in sun than shade. The detector groups four cells into a **block** and divides their histogram entries by a common measure of block strength. Two tallies of 3 and 4 have length 5 and become 0.6 and 0.8. Doubling both becomes 6 and 8, with length 10 and the same normalized pair.\nThe normalization divides by the length of the full block vector, calculated by squaring all entries, summing, and taking the square root. For two example entries, 3² + 4² = 25 and √25 = 5. Comparing the ratios preserves the pattern of directions without letting brightness contrast alone double the descriptor.",
      figure:{
        h:215,label:'Contrast multiplier',min:1,max:5,step:1,value:2,
        alt:'Raw tallies grow together as overall contrast rises while their normalized values stay at 0.6 and 0.8.',
        note:'Toy L2 normalization before the paper’s clipping stage. All other block entries are set to zero here.',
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
      after:'Neighboring blocks overlap. The same sleeve cell contributes several times, each time scaled relative to a slightly different neighborhood.',
      aside:{title:'Why normalize twice?',formula:'L2-Hys = L2 scale → clip at 0.2 → L2 scale again',body:'Clipping limits how much one strong entry can control the block. Scaling again gives the clipped vector a consistent length. A small constant keeps near-empty blocks numerically well behaved.',ref:'§6.4 · PDF p. 6'}
    },
    {
      heading:'Score the arrangement, then merge duplicate windows',
      text:"A 64 × 128 window contains 8 × 16 cells. Four-cell blocks advance one cell at a time, giving 7 × 15 blocks. Each block contributes 4 × 9 numbers, for 3,780 in all. A linear **support vector machine**, or SVM, learns one weight per input number and a bias from person and background windows. At test time it multiplies each feature by its weight and adds the results.\nConcatenating the features means listing them in a fixed order from the top of the window to its bottom. That allows the classifier to treat an edge near the shoulders differently from the same edge near the pavement. After scoring overlapping windows, suppression can prevent several nearby positions from being reported as separate people.",
      figure:{
        h:222,label:'Contour evidence (tenths)',min:0,max:10,step:1,value:7,
        alt:'A toy person classifier combines contour evidence, a fixed interior-edge penalty and a bias.',
        note:'Constructed score using only two entries. The real detector learns thousands of weights and can trade false alarms against misses by changing its threshold.',
        draw(v,g){
          const {text,rect,line}=g;const n=v/10-.40,c=n>=-1e-8?'#00796e':'#ba3863';
          return text(320,31,'Person-window score',24)+rect(45,62,550,46,'#f2eff8',8)+
            text(319,92,(v/10).toFixed(1)+' − 0.3 interior − 0.1 bias',23)+line(89,147,560,147,'#d8cde9',3)+
            line(277,135,277,159,'#61667a',2)+g.circle(277+n*435,147,9,c)+text(320,199,n.toFixed(2)+' · '+(n>=-1e-8?'keep window':'drop window'),24,c);
        },
        readout(v){const n=(v-4)/10;return 'Score '+n.toFixed(2)+'. '+(v>=4?'At or above zero in the toy detector.':'Below zero in the toy detector.');}
      },
      after:'A high score keeps a candidate window. When several high-scoring rectangles cover the same pedestrian, suppression keeps the stronger one and removes nearby duplicates.'
    },
    {
      heading:'Measure mistakes at the same false-alarm rate',
      text:"The authors used misses and **false positives per window** to compare detectors. Their MIT test set contained 200 pedestrian images, mostly front or back. HOG nearly separated those pedestrians from background. INRIA’s harder set included more varied street photos. Figure 3 reports at least an order-of-magnitude reduction in false positives per window for HOG on INRIA against the compared alternatives at comparable miss rates. Switch the derivative setting below and notice what happens to misses when the false-alarm rate stays fixed.\nA miss is a labeled pedestrian the detector does not return. A false positive is a scanned background window that crosses the detector’s threshold. Compare detectors at the same false-alarm rate because simply raising the threshold can reduce background alerts and increase misses. The curve lets you see what one method gains at a fixed cost in the other error.",
      figure:{
        h:244,label:'Derivative setting',min:1,max:2,step:1,value:1,
        alt:'Changing the derivative setting selects a measured pedestrian miss rate and changes the size of the missed share.',
        note:'INRIA derivative-scale experiment, §6.2 and Figure 4a. These are measured percentages, not a count from a 100-person study. False positives remain fixed at 10⁻⁴ per window.',
        draw(v,g){
          const {text,rect,line}=g,n=v===1?11:20,x=55,y=84,w=530,b=w*n/100;
          return text(320,33,v===1?'No smoothing':'Gaussian derivative · σ = 2',24)+
            rect(x,y,w,47,'#c8f2e6',7)+rect(x+w-b,y,b,47,'#ba3863',5)+
            text(186,170,(100-n)+'% found',25,'#00796e')+text(482,170,n+'% missed',25,'#ba3863')+
            line(57,194,583,194,'#d4cbdf',2)+text(320,228,'Same false-positive rate per window',22);
        },
        readout(v){return (v===1?'No smoothing: 89% found and 11% missed.':'At smoothing σ = 2: 80% found and 20% missed.')+' The false-positive rate stays at 10⁻⁴ per window.';}
      },
      after:'In a focused derivative experiment, blurring dropped recall from 89% to 80% at the same false-positive rate. The blur result applies to the tested filters and mostly upright people. The paper did not establish the detector’s performance on arbitrary poses or heavily occluded crowds.'
    }
  ],
  takeaway:'HOG turns the layout of locally normalized edge directions into a score for each scanned pedestrian window.',
  check:{question:'A sunlight change doubles both tallies in a block, from 3 and 4 to 6 and 8. How much does it change their ideal L2-normalized values?',answer:"It leaves them at 0.60 and 0.80. Both the raw values and the length of the vector double, so division cancels the multiplier.\nDividing 6 and 8 by their new length of 10 gives 0.6 and 0.8, the same as dividing 3 and 4 by 5. This relies on one common multiplier across the block. A shadow affecting only one cell can change the normalized pattern."}
};
