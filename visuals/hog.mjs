export default [
  {
    section:1,refs:[['1',2]],h:244,label:'Descriptor stage',min:1,max:5,step:1,value:2,
    alt:'The same window progresses from a sleeve edge to gradients, a histogram, contrast scaling, and a person score.',
    note:"Figure 1 traced from contrast to window score. A gradient casts magnitude into orientation and spatial bins. After normalization, the classifier still retains each block’s position.",
    draw(v,g){
      const {text,rect,arrow,path,line}=g;
      let out=text(320,33,['Read the window','Compute gradients','Vote into cells','Normalize each block','Apply the learned SVM'][v-1],25);
      if(v<=2){
        out+=rect(128,65,182,103,'#235cb4',8)+rect(311,65,182,103,'#dceaff',8)+line(311,68,311,166,'#202238',3);
        if(v===2)[89,118,146].forEach(y=>{out+=arrow(269,y,354,y,'#6141c8',4);});
      }else if(v===3){
        [19,84,53,27].forEach((n,i)=>{out+=rect(154+i*95,173-n,47,n,'#6141c8',5);});
        out+=line(123,173,520,173);
      }else if(v===4){
        for(let r=0;r<2;r++)for(let c=0;c<2;c++)out+=rect(214+c*107,63+r*58,102,54,'#e6ddff',6);
        out+=text(320,137,'Scale all four cells',23,'#6141c8');
      }else out+=rect(148,83,344,70,'#c8f2e6',10)+text(320,128,'Weight features → score',24,'#00796e');
      return out+text(320,217,['Image pixels','Brightness differences','Local edge-angle totals','One consistent local scale','Candidate person window'][v-1],23);
    },
    readout(v){return ['Select a tall region from the photograph.','Compute the strongest color-channel gradient at each pixel.','Let each pixel vote by magnitude, orientation and position.','Scale overlapping blocks so local brightness changes matter less.','Apply the fitted linear classifier to the assembled descriptor.'][v-1];}
  },
  {
    section:2,refs:[['4',5]],h:229,label:'Parameter comparison',min:1,max:6,step:1,value:1,
    alt:'Select a Figure 4 panel to compare changes in derivatives, orientation bins, normalization, overlap, margins or classifier.',
    note:'Figure 4a–f. Only the derivative view displays exact miss rates, reported at 10⁻⁴ FPPW. Other panels illustrate the named qualitative comparisons.',
    draw(v,g){
      const {text,rect,line,path}=g;
      const titles=['Derivative scale','Orientation resolution','Normalization','Block overlap','Window context','Classifier'];
      const l=['No smoothing','Few angle bins','No block scaling','Separate blocks','Tighter crop','Linear SVM'][v-1];
      const r=['Gaussian σ = 2','Around 9 bins','Normalize blocks','Overlap blocks','Keep context','Gaussian kernel'][v-1];
      let out=text(320,31,titles[v-1],25)+text(163,72,l,22,'#235cb4')+text(477,72,r,22,'#6141c8');
      if(v===1)out+=rect(102,172-55,122,55,'#235cb4',6)+rect(416,172-100,122,100,'#6141c8',6)+text(163,204,'11% miss',22)+text(477,204,'20% miss',22);
      if(v===2){for(let i=0;i<3;i++)out+=rect(112+35*i,132-11*i,24,43+11*i,'#235cb4',4);for(let i=0;i<9;i++)out+=rect(393+20*i,116+((i*7)%4)*10,13,60-((i*7)%4)*10,'#6141c8',3);}
      if(v===3)out+=rect(100,111,126,18,'#235cb4',4)+rect(100,140,76,18,'#235cb4',4)+rect(416,111,88,18,'#6141c8',4)+rect(416,140,55,18,'#6141c8',4);
      if(v===4)out+=rect(77,105,77,76,'none',5,'#235cb4',3)+rect(172,105,77,76,'none',5,'#235cb4',3)+rect(403,105,96,76,'#e6ddff',5,'#6141c8',3)+rect(455,105,96,76,'none',5,'#6141c8',3);
      if(v===5){
        [163,477].forEach((x,i)=>{const a=i?72:40;out+=rect(x-a/2,88,a,104,'none',3,i?'#6141c8':'#235cb4',3)+g.circle(x,111,8,'#61667a')+path('M'+x+' 122 v29 m0 0 l-10 23 m10 -23 l10 23','#61667a',5);});
      }
      if(v===6)out+=line(96,173,222,102,'#235cb4',4)+path('M392 173 Q441 132 464 155 T549 100','#6141c8',4);
      return out;
    },
    readout(v){return ['At equal false positives, smoothing raised misses from 11% to 20% in this comparison.','Finer unsigned orientation bins helped up to about nine.','Local block normalization mattered. L2, L2-Hys and L1-sqrt gave similar results.','Denser overlapping blocks lowered the miss rate in this experiment.','Retaining some background margin around the person improved performance.','A Gaussian kernel improved the measured result with higher runtime.'][v-1];}
  },
  {
    section:3,refs:[['5',5]],h:225,label:'Cell width (pixels)',min:4,max:12,step:2,value:6,
    alt:'A three-by-three block grows with its cells, while an annotation identifies the best setting in the sweep.',
    note:'Figure 5. Fix the number of cells per block at three per side and vary cell width. Only the reported best point has a numeric miss rate here.',
    draw(v,g){
      const {text,rect,line}=g;const step=v*4,w=3*step,x=167-w/2,y=117-w/2;
      let out=text(164,30,'3 × 3 cells',24)+rect(x,y,w,w,v===6?'#c8f2e6':'#e6ddff',4,'#6141c8',3);
      for(let i=1;i<3;i++)out+=line(x+i*step,y,x+i*step,y+w,'#6141c8',2)+line(x,y+i*step,x+w,y+i*step,'#6141c8',2);
      out+=text(484,80,v+' × '+v+' px per cell',24)+text(484,127,3*v+' px per block',23)+text(484,179,v===6?'10.4% miss rate':'Compare with 6 px',22,v===6?'#00796e':'#61667a');
      return out;
    },
    readout(v){return v===6?'This sweep’s best point uses 6-pixel cells, three per side, and has a 10.4% miss rate.':'A '+v+'-pixel cell makes the three-cell block '+(v*3)+' pixels wide.';}
  },
  {
    section:4,refs:[['2',3]],h:230,label:'INRIA image variation',min:1,max:3,step:1,value:2,
    alt:'Original upright silhouettes illustrate changes in pose, clothing contrast, and partial occlusion.',
    note:'Figure 2, original silhouettes conveying tested variation. These are neither dataset photos nor detector outputs.',
    draw(v,g){
      const {text,rect,line,path,circle}=g;const t=['Pose','Contrast','Partial occlusion'][v-1];
      let out=text(320,32,t,25)+rect(91,57,458,134,v===2?'#cdc6de':'#edf3fa',11);
      [199,320,439].forEach((x,i)=>{
        const c=v===2?['#888098','#3d315d','#235cb4'][i]:'#235cb4';
        out+=circle(x,84,10,c)+path('M'+x+' 99 v37 m0 -31 l-18 '+(v===1?i*11-4:10)+' m18 -10 l20 11 m-20 19 l-14 33 m14 -33 l14 33',c,8);
        if(v===3&&i===1)out+=rect(x-33,135,66,56,'#b6c7d6',3);
      });
      return out+text(320,218,'The drawings stay mostly upright',22);
    },
    readout(v){return ['Limb position can change while the person stays upright.','Foreground and background can have different contrast.','A foreground object can hide part of an upright person.'][v-1];}
  },
  {
    section:5,refs:[['3',4]],h:242,label:'Detection benchmark',min:1,max:2,step:1,value:2,
    alt:'Schematic error curves place HOG below competing descriptors on MIT and INRIA.',
    note:'Figure 3, qualitative comparison only. The original has log-log axes and several baselines. Curves here mark relative behavior without numeric ticks.',
    draw(v,g){
      const {text,line,path}=g;
      let out=text(320,31,v===1?'MIT pedestrian test':'INRIA pedestrian test',25)+text(74,63,'Misses',20)+line(77,75,77,186)+line(77,186,577,186);
      out+=path(v===1?'M86 118 Q250 158 563 179':'M86 89 Q261 124 563 168','#00796e',4)+
        path(v===1?'M86 83 Q284 124 563 154':'M86 69 Q287 75 563 123','#ba3863',4);
      return out+text(197,218,'HOG',22,'#00796e')+text(391,218,'Other tested descriptors',21,'#ba3863');
    },
    readout(v){return v===1?'HOG nearly separates people from background on the MIT test.':'INRIA was harder, but the HOG detectors still reduced false positives substantially at similar miss rates.';}
  },
  {
    section:5,refs:[['6',8]],h:234,label:'Classifier evidence view',min:1,max:3,step:1,value:2,
    alt:'Switch from the silhouette to outer positive cues or inner negative cues on a toy pedestrian.',
    note:'Figure 6’s seven panels compare average gradients, weights, a test image and the weighted descriptor. This silhouette groups those views by the kind of clue.',
    draw(v,g){
      const {text,circle,path,rect}=g;const mode=['Silhouette','Positive cues','Negative cues'][v-1];
      let out=text(320,33,mode,25)+circle(320,75,19,'#dceaff','#235cb4',3)+
        path('M320 98 v54 m0 -48 l-34 20 m34 -20 l34 20 m-34 22 l-22 47 m22 -47 l22 47','#235cb4',12);
      const marks=v===2?[[292,63],[345,64],[287,108],[353,108],[291,195],[350,195]]:v===3?[[319,110],[320,126],[320,141],[308,164],[334,164]]:[];
      marks.forEach(([x,y])=>{out+=rect(x-8,y-8,16,16,'none',3,v===2?'#00796e':'#ba3863',3);});
      return out+text(320,219,['Average edge arrangement','Blocks just outside the outline','Several interior vertical responses'][v-1],22);
    },
    readout(v){return ['Inspect the pedestrian outline.','The paper reports strong positive cues near the head, shoulders and feet.','Some vertical gradients inside the person contribute negatively.'][v-1];}
  },
  {
    section:4,refs:[],h:254,label:'Hard-negative mining step',min:1,max:3,step:1,value:1,
    alt:'A lamppost that initially scores as a person is collected as a negative example and scores lower after a toy retraining step.',
    note:'Toy trace of §4. The paper finds false positives on negative training photos and retrains. The individual window scores here are invented.',
    draw(v,g){
      const {text,path,rect,line,circle,arrow}=g;
      let out=text(320,33,['Scan background photos','Keep the false alarm','Retrain the classifier'][v-1],25);
      out+=rect(47,58,201,132,'#edf3fa',10)+line(51,180,245,180,'#80758f',2)+path('M146 180 V86 Q146 73 163 76 h24','#596785',8)+circle(191,76,7,'#f3c45d');
      out+=rect(104,61,83,121,'none',5,v===1?'#ba3863':v===2?'#6141c8':'#00796e',3)+arrow(267,121,334,121);
      if(v===2)out+=rect(348,81,237,79,'#e6ddff',12)+text(466,131,'Labeled background',23,'#6141c8');
      else{
        out+=line(345,121,586,121,'#cabddc',3)+line(465,103,465,138,'#61667a',3);
        out+=circle(v===1?527:408,121,10,v===1?'#ba3863':'#00796e')+text(465,172,v===1?'False alarm':'Now below threshold',23);
      }
      return out+text(151,226,'Same background window',21);
    },
    readout(v){return ['The first classifier gives this background window a positive toy score.','Add the false alarm to training as a labeled background window.','After retraining, the same toy window falls below the threshold.'][v-1];}
  }
];
