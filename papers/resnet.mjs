export default {
  id:'resnet',
  title:'Deep Residual Learning for Image Recognition',
  authors:'Kaiming He et al.',
  source:'https://arxiv.org/abs/1512.03385v1',
  year:2015,
  intro:"A model processes a picture in several stages. One stage has already found part of a bicycle wheel. The next part of the network can keep that clue and add what it has found nearby. The two paths meet by adding corresponding numbers.",
  sections:[
    {
      heading:"What do the two paths carry?",
      text:"Think of a small grid that lights up where the model found a wheel rim. Each grid location can carry several kinds of clue, such as an edge or a spoke. The shortcut takes the whole grid directly to the output. A second path reads the grid and learns a correction for each clue. Both paths return grids of the same size and layout.\nAdd the two grids one entry at a time. This combination of an old description and learned changes is a **residual block**.",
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
        note:"Toy bicycle drawing for Figure 2. Trace the teal shortcut and the purple learned path to the same output location."
      }
    },
    {
      heading:"Can an extra block leave a feature alone?",
      text:"Inspect the spoke clue at one location. It starts at 4. A change of +2 gives 6, while a change of −2 gives 2. If the learned path returns zero, the sum before the next operation still holds 4. The correction is the **residual**. The same block can return a zero at one point and a large change at another.",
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
        note:"Invented feature value for one location. Vary one correction while the shortcut contributes 4 throughout.",
        readout:v=>`4 + (${v}) = ${4+v}`
      },
      aside:{
        title:'What is the shortcut adding?',
        formula:'y = F(x) + x',
        body:"For a same-shape block, add the corresponding entries of x and F(x). The sum then goes through ReLU in Figure 2. When shapes change, the shortcut needs padding or a projection to become compatible.",
        ref:'Section 3.2, Equations 1–2'
      }
    },
    {
      heading:"Which values pass through the activation?",
      text:"Vary the correction to −6. The shortcut still brings 4, but 4 − 6 = −2 before activation. The block’s final rule, called **ReLU**, replaces negative numbers with zero and passes positive ones through. Here −2 becomes zero. At +2 the sum is 6, which passes through.\nIn training, the final label “bicycle” lets us measure how far the model’s guess missed. A slope called a gradient tells us how small changes inside the network affect that miss. Those slopes are calculated backward through the later blocks to the weights in this correction branch. Those weights learn to make whatever changes help image classification, without an individual target for our spoke response.",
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
        note:"Toy corrections around a fixed input of 4. Add the two numbers first. Then the rule in Figure 2 turns any negative result into zero."
      },
      after:"For a new image, the weights are fixed. The branch still produces a different correction if the image has different features."
    },
    {
      heading:"Why can deeper models be harder to fit?",
      text:"A deeper plain network should have enough layers to reproduce a shallower one, provided its extra layers can learn to copy their inputs. In the paper’s comparison, getting those layers to preserve useful features was difficult. In a residual block the shortcut already provides the input. A near-zero correction is enough to pass a positive feature through the block’s final ReLU.\nAdvance through a stack of such blocks. Each block sees the revised grid from the block before it. A useful feature can change a little in one block, stay fixed in the next and get turned off later.",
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
        note:"Toy stack. The output of each block becomes the next input.",
        readout:v=>`Current feature value: ${[4,4,5,4][v]}`
      }
    },
    {
      heading:"What if the two grids have different shapes?",
      text:"A channel is a grid for one kind of feature. Suppose a stage expects values for three channels and the earlier grid has two. A one-by-one **projection** can use the two old values at each location to compute three new ones. Zero padding leaves two old values available and puts 0 in the third channel of the shortcut. The learned branch then supplies any change needed in that extra channel.",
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
        note:"Invented channel values. The sample projection leaves the first two coordinates intact. Learned projections can mix them instead."
      },
      after:"When the next grid had room for extra kinds of clues, the authors tried filling the extra spaces with zeros, with nothing to learn for that shortcut. When the next grid had fewer locations, the shortcut also had to use fewer locations. The authors separately tested shortcuts whose new numbers were learned (Table 3)."
    },
    {
      heading:"What happened as the models went from 18 to 34 layers?",
      text:"On ImageNet validation, the top-1 error of the plain models rises from 27.94% at 18 layers to 28.54% at 34. The models with shortcuts fall from 27.88% to 25.03% at the same change in depth. Top-1 error counts an image whenever the model’s leading class misses its label. Table 2 uses 10-crop testing and shortcuts with no learned weights.\nIn Figure 4 the deeper plain model also does worse on the training set. That poorer fit matters when interpreting why the plain network’s validation error rose. With a changed shortcut design in Table 3, learned projections only where dimensions increase give 24.52% top-1 error at 34 layers.",
      after:"The added layers were harder to optimize in the tested plain network. The residual version’s result shows how much the shortcut mattered in that training setup.",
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
        note:"Reported ImageNet validation top-1 error in Table 2. Open marks are 18 layers; filled marks are 34. Lower error is better."
      }
    }
  ],
  takeaway:"The shortcut brings an earlier clue straight to the sum. The other path adds a correction, and a final rule decides which resulting numbers can pass.",
  check:{
    question:"The spoke response is 5. Which residual corrections let the next block keep a positive value? Compare −2, −5 and −7.",
    answer:"With −2, the sum is 3 and ReLU passes it on. At −5 the sum is zero. At −7 the sum is −2 and ReLU again returns zero. Any correction strictly greater than −5 lets this position remain positive."
  }
}
