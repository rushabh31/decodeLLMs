export default {
  id:'resnet',
  title:'Deep Residual Learning for Image Recognition',
  authors:'Kaiming He et al.',
  source:'https://arxiv.org/abs/1512.03385v1',
  year:2015,
  intro:'A deeper image network should be able to keep everything its shallower cousin learned. Yet adding layers can make training worse. How can a shortcut help a network keep what already works?',
  sections:[
    {
      heading:'Keep the outline and refine it',
      text:"Imagine a network recognizing a bicycle. Early layers turn its pixels into **feature maps**, grids of numbers that respond to patterns such as edges. Suppose one map already responds strongly around a wheel. The next part of the network could keep that outline and add evidence for the spokes.\n\nA **residual block** starts by sending the same map down two paths. One path simply carries it forward. The other passes it through layers that look at nearby patterns and learn a change. Where the paths meet, the block adds matching cells of the two maps.\nFollow one wheel position through the split. Both paths begin with the same response to the rim. The copy path keeps that number, and the learned path can look at features near the hub to decide how much to change the response. They meet at the matching position in the output grid.",
      figure:{
        alt:'A bicycle wheel feature map branches into an unchanged rim and a learned spoke map, then the two combine.',
        h:287,label:'Stage of the residual block',min:1,max:3,step:1,value:3,
        draw:(v,g)=>{
          const {text,circle,path,arrow,line}=g;
          const wheel=(x,y,rim,spokes)=>{
            let out=circle(x,y,39,'#fff',rim,5);
            if(spokes){
              for(let i=0;i<8;i++){
                const a=i*Math.PI/4;
                out+=line(x,y,x+35*Math.cos(a),y+35*Math.sin(a),'#6746ce',2.5);
              }
              out+=circle(x,y,6,'#6746ce');
            }
            return out;
          };
          return text(74,28,'Input map')+text(316,28,'Shortcut',23,'#00796e')+text(544,28,'Sum')+
            wheel(74,96,'#00796e',false)+g.flow(122,96,263,96,'#00796e')+wheel(316,96,'#00796e',false)+
            arrow(365,96,438,96,'#00796e')+path('M172 96 V205 H266','#6746ce',3)+
            arrow(240,205,269,205,'#6746ce')+wheel(316,205,'#e6ddff',v>=2)+
            (v>=2?path('M364 205 H462 V128','#6746ce',3)+arrow(462,136,462,120,'#6746ce'):'')+
            circle(462,96,19,'#e6ddff')+text(462,104,'+',26,'#6746ce')+
            (v===3?arrow(485,96,499,96)+wheel(544,96,'#00796e',true):wheel(544,96,'#d2cce5',false))+text(309,272,'Learned change',22,'#6746ce');
        },
        readout:v=>['The shortcut carries the wheel rim directly forward.','The learned branch produces a correction that highlights spokes.','Adding the two maps gives a rim with spokes.'][v-1],
        note:'Teaching illustration based on Figure 2. Follow the teal outline through the shortcut and the purple spokes through the learned branch.'
      }
    },
    {
      heading:'Change one feature value',
      text:"Zoom in on a position near a spoke. Say the input is 4 and the learned branch adds 2. The sum is 6. A change of −2 weakens the feature to 2, while zero lets the 4 through. The **residual** is the amount this branch must add or subtract to get the output we want. In a real block, it predicts one correction for every location and channel.\nTry adding zero at several positions rather than only one. Every positive value with a zero correction survives the sum there. Other positions can get different positive or negative corrections, so the same branch can sharpen the spokes at the center and damp a misleading stripe near the edge.",
      figure:{
        alt:'Three number lines show an input of four, a signed change and the resulting sum.',
        label:'Learned change',min:-4,max:4,step:1,value:2,h:248,
        draw:(v,g)=>{
          const {text,rect,circle,arrow,line}=g;
          const x=n=>210+n*47;
          let out='';
          [[48,4,'Input','#00796e'],[118,v,'Change','#6746ce'],[188,4+v,'Sum','#285db5']].forEach(([y,n,label,color],i)=>{
            const start=i===1?x(-4)+162:x(0);
            const shift=i===1?162:0;
            out+=text(112,y+7,label,23,color,650,'end')+line(start,y,i===1?x(4)+shift:x(8),y,'#d8d5e6',3);
            for(let j=i===1?-4:0;j<=(i===1?4:8);j+=2){
              out+=line(x(j)+shift,y-5,x(j)+shift,y+5,'#8f8ba4',2);
            }
            const px=x(n)+shift;
            out+=circle(px,y,9,color)+text(px,y+30,String(n),21,color,700);
            if(i===2&&v!==0)out+=arrow(x(4),y-19,px,y-19,color,2.5);
          });
          return out;
        },
        note:'Toy numbers for one position in one feature channel. Set the change to zero to preserve the input.',
        readout:v=>`4 + (${v}) = ${4+v}`
      },
      aside:{
        title:'What is the shortcut adding?',
        formula:'y = F(x) + x',
        body:'Here x is the input map, F is the learned branch and y is the sum before the activation, which clips negative values in this block. Addition pairs elements at the same position and channel. When shapes differ, a projection can reshape the shortcut to match.',
        ref:'Section 3.2, Equations 1–2'
      }
    },
    {
      heading:'How the branch learns to change the map',
      text:"After the addition, the original block clips negative values to zero and keeps positive values. This rule is called **ReLU**. A value of 4 plus a correction of −6 gives −2 before clipping and 0 afterward. A correction of +2 gives 6, which passes on to the next block.\n\nThe real network never receives the instruction “make this spoke value 6.” Training shows it images with labels, such as bicycle, and adjusts the learned weights according to how wrong its eventual classification is. That feedback reaches the learned branch through the blocks after it.\nAn eventual error can be attributed in part to the weights that changed the spoke response. Updating the network repeats this calculation over many photos. A feature correction that helps distinguish a wheel from a striped background tends to receive different training feedback from an equally large correction that makes the two easier to confuse.",
      figure:{
        alt:'A wheel feature of four plus a draggable correction passes through a sum and ReLU to produce a nonnegative output.',
        label:'Correction to the spoke feature',min:-7,max:4,step:1,value:-6,h:208,
        draw:(v,g)=>{
          const {text,rect,circle,arrow,line}=g;
          const sum=4+v,out=Math.max(0,sum);
          let art=text(101,33,'At the merge',24)+text(317,33,'Before ReLU',24)+text(542,33,'After ReLU',24);
          art+=rect(27,65,151,59,'#e6ddff',12)+text(102,102,'4 + ('+v+')',26,'#6746ce');
          art+=arrow(185,94,267,94)+circle(317,94,39,sum<0?'#ffdeeb':'#e6ddff')+text(317,105,String(sum),30,sum<0?'#b52e62':'#6746ce');
          art+=arrow(366,94,488,94)+circle(542,94,39,'#c8f2e6')+text(542,105,String(out),30,'#00796e');
          art+=text(320,183,sum<0?'A negative total becomes zero.':'The total passes through.',24);
          return art;
        },
        readout:v=>'Sum '+(4+v)+' → output '+Math.max(0,4+v),
        note:'Toy feature values. The clipping applies after the two paths are added, as in Figure 2.'
      },
      after:'When someone gives a trained ResNet a new photograph, the same blocks run forward. The learned corrections are calculated from that photograph’s features, and the weights stay fixed.'
    },
    {
      heading:'Give extra layers a way to keep the signal',
      text:"A deeper plain network could in principle copy the shallower network and make its extra layers pass inputs unchanged. In practice, fitting that copying operation through several layers proved difficult. An identity shortcut copies its input directly. If a positive feature already works, a residual block can leave it alone by learning a change near zero. Stack several blocks and each can make its own correction.\nAn identity function returns the input unchanged. In the original block, a positive input plus zero passes through the final ReLU unchanged. The correction branch can therefore start from an existing useful feature, while the model can still spend its extra layers improving it when training finds a helpful change.",
      figure:{
        alt:'A positive wheel feature crosses three residual blocks. Later blocks temporarily add one and then subtract one.',
        label:'Blocks applied',min:0,max:3,step:1,value:2,h:222,
        draw:(v,g)=>{
          const {text,rect,circle,path,arrow,line}=g;
          const values=[4,4,5,4], changes=['+0','+1','−1'];
          let out=text(66,37,'Input',23,'#00796e')+text(319,37,'Each block adds its change',25);
          for(let i=0;i<4;i++){
            const x=66+i*167, active=i<=v, color=active?'#00796e':'#b6b1c7';
            if(i<3){
              out+=arrow(x+25,114,x+140,114,active&&i<v?'#00796e':'#c9c5d6');
              out+=path(`M${x+30} 108 Q${x+84} 54 ${x+137} 108`,active&&i<v?'#6746ce':'#d8d5e6',2.5);
              out+=text(x+84,76,changes[i],22,i<v?'#6746ce':'#6d6880');
            }
            out+=circle(x,114,24,active?'#c8f2e6':'#f3f1f8',color,2)+text(x,122,String(values[i]),25,active?'#00796e':'#6d6880',700);
            if(i>0)out+=text(x,174,`Block ${i}`,22,active?'#202238':'#6d6880');
            if(i===v)out+=circle(x,199,4,'#6746ce');
          }
          return out;
        },
        note:'Toy feature values. Each block reads the previous block’s output.',
        readout:v=>`Current feature value: ${[4,4,5,4][v]}`
      }
    },
    {
      heading:'Match the shapes before adding',
      text:"A **channel** is one grid of feature values. Imagine one channel tracks curved edges and another tracks thin lines. A later stage might use a third channel to distinguish spokes from the frame. Now the learned path has three numbers at each location while the shortcut has only two. The numbers have to line up before we can add them.\nA one-by-one projection mixes channel values without gathering a larger spatial neighborhood. At a chosen position it can compute three output values from the two input values. Padding with a zero, another shortcut option, preserves the two original channels and leaves the new one to the learned path.",
      figure:{
        alt:'A two-channel shortcut adds a zero or projects to a third value before elementwise addition with the learned correction.',
        h:239,label:'How the shortcut reaches three channels',min:0,max:1,step:1,value:0,
        draw:(v,g)=>{
          const {text,rect}=g;
          const shortcut=v?1:0;
          let art=text(124,31,'Shortcut',24,'#00796e')+text(320,31,'Learned change',24,'#6746ce')+text(533,31,'Sum',24,'#285db5');
          const cols=[[124,[4,2,shortcut],'#c8f2e6','#00796e'],[320,[2,0,1],'#e6ddff','#6746ce'],[533,[6,2,1+shortcut],'#dceaff','#285db5']];
          cols.forEach(([x,values,fill,ink])=>{
            values.forEach((value,i)=>{
              const y=53+i*52;
              art+=rect(x-38,y,76,42,fill,8)+text(x,y+29,String(value),25,ink);
              if(x===124&&i===2)art+=rect(x-38,y,76,42,'none',8,'#00796e',v?5:2);
            });
          });
          return art+text(224,124,'+',30)+text(431,124,'=',29)+text(123,226,v?'Projected':'Zero padded',22,'#00796e')+text(534,226,'3 channels',22,'#285db5');
        },
        readout:v=>v?'A toy projection makes channel three 0.5 × 4 − 0.5 × 2 = 1. The sum is 6, 2, 2.':'Zero padding makes channel three 0. The sum is 6, 2, 1.',
        note:'Toy single-location example. The first two projection outputs copy the inputs. Real projection weights are learned.'
      },
      after:'Table 2 used this zero-padding approach when the number of channels grew. The paper also tried learned **projection** shortcuts. A projection makes a new list of the right length from the old values, so those values can contribute to new channels. At stages with smaller maps, the shortcut also samples at matching locations.'
    },
    {
      heading:'What happened when the authors added layers?',
      text:"The authors trained models to choose an image label on ImageNet. In **Table 2**, top-1 error is the share of validation images whose most likely label was wrong. Going from 18 to 34 layers raised plain-network error from 27.94% to 28.54%, but lowered residual-network error from 27.88% to 25.03%. These shortcuts added no learned parameters.\nCompare both pairs at 18 layers before comparing the change to 34. The similar starting values and opposite directions at greater depth make the training design relevant. Training error is measured on the pictures used for learning, while these table entries describe performance on separate validation images.",
      after:'Figure 4 also shows worse training error in the deeper plain network. That matters because a model that merely overfits would tend to do better on its training images. The experiment shows that shortcuts helped optimization here. The result applies to the tested training setup. Table 3 also compares ways to handle shape changes. At 34 layers, the option that uses projections only when dimensions increase reaches 24.52% top-1 error, compared with 25.03% for the parameter-free option.',
      figure:{
        alt:'A dot plot of top-one ImageNet error shows the plain model worsening with depth and the residual model improving.',
        h:257,label:'Number of layers to inspect',min:18,max:34,step:16,value:34,
        draw:(v,g)=>{
          const {text,line,circle,arrow}=g;
          const x=e=>179+(e-24)*77;
          let out=text(352,31,'ImageNet validation error',25);
          [24,25,26,27,28,29].forEach(e=>{
            out+=line(x(e),63,x(e),202,'#e0dcec',2)+text(x(e),232,`${e}%`,21,'#554f68');
          });
          [[105,'Plain',27.94,28.54,'#b52e62'],[172,'ResNet',27.88,25.03,'#00796e']].forEach(([y,label,a,b,c])=>{
            out+=text(29,y+7,label,23,c,700,'start')+line(x(a),y,x(b),y,c,3)+
              circle(x(a),y,8,'#fff',c,3)+circle(x(b),y,8,c)+circle(x(v===18?a:b),y,15,'none',c,2)+text(x(v===18?a:b),y-21,(v===18?a:b).toFixed(2),21,c);
          });
          return out;
        },
        readout:v=>v===18?'At 18 layers: plain 27.94% top-one error, residual 27.88%.':'At 34 layers: plain 28.54% top-one error, residual 25.03%.',
        note:'Table 2, 10-crop testing. Open dots show 18 layers and filled dots show 34 layers. Lower error is better.'
      }
    }
  ],
  takeaway:'A residual block carries a feature forward and learns how much to change it.',
  check:{
    question:'A block receives a spoke feature of 5. What comes out after ReLU if the learned branch returns −2? What if it returns −7?',
    answer:"With −2, the sum is 3 and ReLU passes it through. With −7, the sum is −2 and ReLU turns it into 0.\nThe first sum is 5 − 2 = 3, so ReLU leaves 3. The second sum is 5 − 7 = −2, so ReLU gives 0. Copying the five down the shortcut preserves one term in the arithmetic, and a strong enough negative correction can still turn the feature off."
  }
}
